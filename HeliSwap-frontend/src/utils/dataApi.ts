// Lightweight Data API client used when GraphQL is unavailable
// Tries a few REST-like endpoints exposed by the HeliSwap API. If all fail, throws.

export interface DataApiToken {
  id: string;
  symbol: string;
  name: string;
  decimals: number;
  totalSupply?: string;
}

export interface DataApiPoolRaw {
  id: string;
  token0: DataApiToken;
  token1: DataApiToken;
  reserve0?: string;
  reserve1?: string;
  totalSupply?: string;
  volumeUSD?: string;
  txCount?: string;
  createdAtTimestamp?: string;
}

const DEFAULT_BASE = (process.env.REACT_APP_HELISWAP_API ?? 'https://api-testnet.heliswap.io').replace(/\/$/, '');

async function tryJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { method: 'GET', headers: { 'accept': 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

// Attempts a few known/probable endpoints
export async function fetchPoolsByTokensREST(tokens: string[], base = DEFAULT_BASE): Promise<DataApiPoolRaw[]> {
  if (!tokens || tokens.length === 0) return [];
  const addrs = tokens.map(t => encodeURIComponent(t)).join(',');

  const candidates = [
    `${base}/pools?addresses=${addrs}`,
    `${base}/api/pools?addresses=${addrs}`,
    `${base}/query/pools?addresses=${addrs}`
  ];

  const errors: string[] = [];
  for (const url of candidates) {
    try {
      const data = await tryJson<any>(url);
      // Accept common shapes
      if (Array.isArray(data)) return data as DataApiPoolRaw[];
      if (Array.isArray(data?.pools)) return data.pools as DataApiPoolRaw[];
      if (Array.isArray(data?.data)) return data.data as DataApiPoolRaw[];
    } catch (e: any) {
      errors.push(e?.message || String(e));
      continue;
    }
  }
  throw new Error(`Data API fetch failed: ${errors.join(' | ')}`);
}


