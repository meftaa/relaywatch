// The only RelayWatch file that sends or reads messages. Used by the retention
// test alone; the collector never writes to TapeRelay. Adapted from DeWEB Inbox.
import { newSelfIdentity, selfAuth, nodeOf, makeSelfNotice, signSelfNotice, submitSelfNotice, openSelfNotice, publishSelfKey, fetchSelfKey } from '@taperelay/client/src/selfmsg.mjs';
import { generateKeyPair } from '@taperelay/client/src/encrypted.mjs';
import { createClient } from '@taperelay/client/src/client.mjs';
import { hex, fromHex } from '@taperelay/client/src/core.mjs';

const now = () => Math.floor(Date.now() / 1000);
const http = (...a) => globalThis.fetch(...a);
const authOf = (id) => selfAuth(fromHex(id.privateKey), id.host);
const keyPairOf = (id) => ({ secretKey: fromHex(id.enc.secretKey), publicKey: fromHex(id.enc.publicKey) });

export function createIdentity(host) {
  const { privateKey, account } = newSelfIdentity({ host });
  const kp = generateKeyPair();
  return { account, host, privateKey: hex(privateKey), enc: { secretKey: hex(kp.secretKey), publicKey: hex(kp.publicKey) } };
}
export const publishKey = (id) => publishSelfKey(http, authOf(id), keyPairOf(id).publicKey, { now: now() });

/** Send one message from a fresh identity on the recipient's own node. */
export async function sendOnce(to, text) {
  const recipient = await fetchSelfKey(http, to);
  const id = createIdentity(nodeOf(to));
  const auth = authOf(id);
  const notice = makeSelfNotice({ from: auth.account, to, message: text, recipientKey: recipient.key, ownKey: keyPairOf(id), createdAt: now() });
  const res = await submitSelfNotice(http, auth, await signSelfNotice(auth, notice), { now: now() });
  return { id: res.id, from: auth.account, server: res.server };
}

/** List the inbox WITHOUT marking anything read (mark-read deletes on official nodes). */
export async function listInbox(id, { maxPages = 10 } = {}) {
  const client = createClient({ fetch: http });
  const auth = authOf(id), kp = keyPairOf(id);
  const items = [];
  let cursor;
  for (let p = 0; p < maxPages; p++) {
    const res = await client.inbox(nodeOf(id.account), auth, { cursor, limit: 100 });
    for (const item of res.items || []) {
      const o = openSelfNotice(item, kp, { me: id.account });
      items.push({ id: item.id, read: !!item.read, ok: o.ok, text: o.ok ? o.text : null });
    }
    if (!res.next) break;
    cursor = res.next;
  }
  return items;
}
