import { GOLD } from "../../data/mockData";

// interface Props {
//   activeCamera: number;
//   onChange: (n: number) => void;
// }

export default function CameraSelector({
  n,
  active,
  onClick,
}: {
  n: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex-1 text-xs font-semibold tracking-widest uppercase rounded-lg border cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        active
          ? "text-white"
          : "bg-white border-stone-200 text-stone-500 hover:border-stone-300 hover:text-stone-700"
      }`}
      style={{
        padding: "0.625rem 0",
        ...(active ? { background: GOLD, borderColor: GOLD } : {}),
      }}
    >
      CAM {n}
    </button>
  );
}
