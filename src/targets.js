// What RelayWatch observes. Official nodes are listed here, independent of the
// monitored network, so a node that disappears from the network's own
// directory is still checked (and noticed).
export const NODES = [1, 2, 3, 4, 5].map((n) => ({ id: `relay${n}`, host: `relay${n}.taperelay.com` }));
export const PORTS = [4246, 443];
export const NETWORK_URL = 'https://www.taperelay.com/api/network';
export const OPERATORS_URL = 'https://www.taperelay.com/api/operators';
// Fields that legitimately differ per node; everything else is expected to match
// (TapeRelay docs: the five official nodes are "configured identically").
export const PER_NODE_FIELDS = [/^operator\./, /^servers$/, /^pricing\.payments$/, /^mirrors$/];
