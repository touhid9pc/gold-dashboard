import { mockData } from "../../data/mockData";

export default function Header() {
  return (
    <header className="bg-white border-b border-stone-200 px-6 sm:px-10 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-4">
        <span className="text-2xl text-amber-700">⬡</span>
        <div>
          <h1 className="text-base font-semibold text-stone-900">
            XGLD Protocol
          </h1>
          <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">
            Gold-Backed Digital Asset Reserve
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs text-stone-400">
          Live · {new Date(mockData.timestamp).toUTCString()}
        </span>
      </div>
    </header>
  );
}
