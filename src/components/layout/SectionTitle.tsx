import { GOLD } from "../../data/mockData";

interface Props {
  children: string;
}

export default function SectionTitle({ children }: Props) {
  return (
    <div
      className="tracking-widest uppercase font-medium border-b border-stone-200 select-none"
      style={{ color: GOLD, paddingBottom: "0.5rem", marginBottom: "1rem" }}
    >
      {children}
    </div>
  );
}
