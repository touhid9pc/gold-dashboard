import { useRef, useState } from "react";
import KpiCard from "./components/kpi/KpiCard";
import SectionTitle from "./components/layout/SectionTitle";
import { LogRow } from "./components/logs/MintBurnLog";
import CameraSelector from "./components/video/CameraSelector";
import VaultVideo from "./components/video/VaultVideo";
import {
  FONT_SERIF,
  GOLD,
  GOLD_DARK,
  mintBurnLog,
  mockData,
} from "./data/mockData";

interface KpiCard {
  label: string;
  value: string;
  sub: string;
  icon: string;
}

const kpiCards: KpiCard[] = [
  {
    label: "Total Gold Reserves",
    value: `${mockData.total_gold_grams.toLocaleString()} g`,
    sub: "Physical grams held in vault",
    icon: "⬡",
  },
  {
    label: "Token Supply",
    value: mockData.total_tokens_supply.toLocaleString(),
    sub: "Circulating tokens",
    icon: "◈",
  },
  {
    label: "Gold per Token",
    value: `${mockData.gold_per_token} g`,
    sub: "Backing ratio per token",
    icon: "⊛",
  },
  {
    label: "Reserve Ratio",
    value: `${(mockData.reserve_ratio * 100).toFixed(2)}%`,
    sub: "Fully collateralized",
    icon: "◎",
  },
  {
    label: "Vault Location",
    value: mockData.vault_location,
    sub: "Secured custodian",
    icon: "⊕",
  },
  {
    label: "Sync Status",
    value: mockData.status,
    sub: `As of ${new Date(mockData.timestamp).toLocaleTimeString()}`,
    icon: "◉",
  },
];

export default function App() {
  const [activeCamera, setActiveCamera] = useState<number>(1);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleCameraSwitch = (n: number) => {
    if (n === activeCamera) return;
    setActiveCamera(n);
    requestAnimationFrame(() => videoRef.current?.load());
  };

  return (
    <div className="mx-auto" style={{ padding: "2rem 2.5rem" }}>
      <div
        className="flex flex-col xl:flex-row items-start"
        style={{ gap: "2rem" }}
      >
        <div className="flex-1 min-w-0 flex flex-col" style={{ gap: "2rem" }}>
          <section aria-labelledby="kpi-heading">
            <h2 id="kpi-heading" className="sr-only">
              Key Performance Indicators
            </h2>
            <SectionTitle>Key Performance Indicators</SectionTitle>
            <div
              className="grid grid-cols-2 sm:grid-cols-3"
              style={{ gap: "0.75rem" }}
            >
              {kpiCards.map((card, i) => (
                <KpiCard
                  key={i}
                  label={card.label}
                  value={card.value}
                  sub={card.sub}
                  icon={card.icon}
                />
              ))}
            </div>
          </section>

          {/* Trustee Attestation */}
          <section aria-labelledby="attest-heading">
            <h2 id="attest-heading" className="sr-only">
              Trustee Attestation
            </h2>
            <SectionTitle>Trustee Attestation</SectionTitle>
            <div
              className="bg-white border border-stone-200 rounded-xl flex flex-col sm:flex-row sm:items-center"
              style={{ padding: "1.5rem", gap: "1.5rem" }}
            >
              <div className="flex-1 min-w-0">
                <div
                  className="text-xl font-semibold text-stone-900"
                  style={{ fontFamily: FONT_SERIF, marginBottom: "0.5rem" }}
                >
                  Independent Audit Report
                </div>
                <div
                  className="text-xs text-stone-500"
                  style={{ marginBottom: "0.75rem" }}
                >
                  Last verified:{" "}
                  <strong className="text-stone-700">
                    {mockData.last_trustee_attestation}
                  </strong>{" "}
                  &nbsp;·&nbsp; BRVault Custodian Services
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Architecto quas facere expedita animi accusamus aperiam sequi
                  cumque quis id, voluptate fuga, aliquid harum distinctio
                  sapiente molestiae omnis quibusdam atque aliquam sunt, fugit
                  minima aspernatur!
                </p>
              </div>
              <a
                href="/samplePdf.pdf"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center justify-center text-white text-xs font-medium tracking-widest uppercase rounded-lg no-underline transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:opacity-90"
                style={{
                  background: GOLD,
                  padding: "0.625rem 1.25rem",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = GOLD_DARK)
                }
                onMouseLeave={(e) => (e.currentTarget.style.background = GOLD)}
              >
                View Report
              </a>
            </div>
          </section>

          {/* Mint & Burn Log */}
          <section aria-labelledby="log-heading">
            <h2 id="log-heading" className="sr-only">
              Mint and Burn Log
            </h2>
            <SectionTitle>Mint &amp; Burn Log</SectionTitle>
            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              {/* Desktop header */}
              <div
                className="grid bg-stone-50 border-b border-stone-100 text-xs text-stone-400 tracking-widest uppercase"
                style={{
                  gridTemplateColumns: "6rem 1fr 1fr 1fr",
                  gap: "0.75rem",
                  padding: "0.75rem 1.25rem",
                }}
                aria-hidden="true"
              >
                <span>Type</span>
                <span>Tokens</span>
                <span>Timestamp</span>
                <span>Tx Hash</span>
              </div>

              {/* Rows */}
              {mintBurnLog.map((entry, i) => (
                <div key={i}>
                  <LogRow entry={entry} isLast={i === mintBurnLog.length - 1} />
                  {/* <LogRowMobile
                    entry={entry}
                    isLast={i === mintBurnLog.length - 1}
                  /> */}
                </div>
              ))}
            </div>
          </section>

          {/* Download */}
          <div>
            <a
              href="/samplePdf.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center bg-white border border-stone-200 rounded-xl text-stone-600 text-xs font-medium tracking-widest uppercase no-underline transition-all duration-200 hover:border-amber-600 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              style={{ gap: "0.75rem", padding: "0.875rem 1.5rem" }}
            >
              <svg
                className="shrink-0"
                style={{ width: "1rem", height: "1rem", color: GOLD }}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
              Download Full Reserve Report (PDF)
            </a>
          </div>
        </div>

        <aside
          className="w-full xl:w-96 flex flex-col xl:sticky xl:self-start shrink-0"
          style={{ gap: "1rem", top: "5rem" }}
          aria-label="Vault live feed"
        >
          {/* Video */}
          <VaultVideo activeCamera={activeCamera} />

          {/* Camera buttons */}
          <div
            className="flex"
            style={{ gap: "0.5rem" }}
            role="group"
            aria-label="Select camera"
          >
            {([1, 2, 3] as const).map((n) => (
              <CameraSelector
                key={n}
                n={n}
                active={activeCamera === n}
                onClick={() => handleCameraSwitch(n)}
              />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
