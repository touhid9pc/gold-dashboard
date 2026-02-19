export const mockData = {
  timestamp: "2026-02-18T09:02:00Z",
  total_gold_grams: 1247832,
  total_tokens_supply: 1247830000,
  gold_per_token: 0.0001,
  reserve_ratio: 1.0,
  last_trustee_attestation: "2026-02-12",
  vault_location: "BRVault, Mumbai",
  status: "Synced",
};

export const mintBurnLog = [
  {
    type: "mint",
    tokens: 50000,
    timestamp: "2026-02-18T08:55:00Z",
    tx: "0xA3f...91c",
  },
  {
    type: "burn",
    tokens: 12000,
    timestamp: "2026-02-18T08:30:00Z",
    tx: "0xB7d...44a",
  },
  {
    type: "mint",
    tokens: 200000,
    timestamp: "2026-02-18T07:15:00Z",
    tx: "0xC2e...77f",
  },
  {
    type: "burn",
    tokens: 5000,
    timestamp: "2026-02-18T06:00:00Z",
    tx: "0xD9b...12e",
  },
  {
    type: "mint",
    tokens: 100000,
    timestamp: "2026-02-17T22:40:00Z",
    tx: "0xE1a...33d",
  },
  {
    type: "burn",
    tokens: 8500,
    timestamp: "2026-02-17T20:10:00Z",
    tx: "0xF4c...88b",
  },
];

export const GOLD = "#b45309";
export const GOLD_DARK = "#92400e";
export const FONT_SERIF = "'Cormorant Garamond', Georgia, serif";
export const FONT_MONO = "'DM Mono', 'Courier New', monospace";
