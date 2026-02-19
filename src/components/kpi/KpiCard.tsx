import { GOLD } from "../../data/mockData";

interface Props {
  label: string;
  value: string;
  sub: string;
  icon?: string;
}

export default function KpiCard({ label, value, sub, icon }: Props) {
  return (
    // <div className="bg-white border border-stone-200 rounded-xl hover:shadow-md transition">
    //   <div className="text-xs text-stone-400 uppercase tracking-wider mb-2">
    //     {label}
    //   </div>
    //   <div className="text-xl font-semibold text-stone-900 mb-1">{value}</div>
    //   <div className="text-sm text-stone-400">{sub}</div>
    // </div>
    <div
      className="group bg-white border border-stone-200 rounded-xl cursor-default"
      style={{ padding: "1.25rem" }}
    >
      <div
        className="flex items-start justify-between"
        style={{ marginBottom: "0.75rem" }}
      >
        <span className="text-xs text-stone-400 tracking-widest uppercase leading-tight">
          {label}
        </span>
        <span
          className="text-sm transition-opacity duration-200 opacity-50 group-hover:opacity-80"
          style={{ color: GOLD }}
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <div
        className="text-2xl font-semibold text-stone-900 leading-tight"
        style={{
          // fontFamily: FONT_SERIF,
          marginBottom: "0.375rem",
        }}
      >
        {value}
      </div>
      <div className="text-xs text-stone-400">{sub}</div>
    </div>
  );
}
