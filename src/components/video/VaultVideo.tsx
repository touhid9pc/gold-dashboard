import { useRef } from "react";

interface Props {
  activeCamera: number;
}

export default function VaultVideo({ activeCamera }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      className="relative bg-stone-900 rounded-2xl overflow-hidden border border-stone-200 shadow-md w-full"
      style={{ aspectRatio: "4 / 3" }}
    >
      <div
        className="absolute z-10 flex items-center"
        style={{
          top: "0.75rem",
          left: "0.75rem",
          right: "0.75rem",
          gap: "0.75rem",
        }}
      >
        <span
          className="bg-red-600 text-white text-xs font-bold tracking-widest rounded"
          style={{ padding: "0.2rem 0.5rem" }}
        >
          ● LIVE
        </span>
        <span
          className="text-xs tracking-wider truncate"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          Camera {activeCamera} — BRVault Mumbai
        </span>
      </div>

      <video
        ref={videoRef}
        key={activeCamera}
        className="w-full h-full object-cover block"
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        aria-label={`Live vault feed — Camera ${activeCamera}`}
      >
        <source src="/sample1.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
