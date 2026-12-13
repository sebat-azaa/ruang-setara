"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { DiagramType } from "@/types/cms";

interface PortfolioDiagramProps {
  type: DiagramType;
  imageUrl?: string | null;
  alt?: string;
}

export function PortfolioDiagram({
  type,
  imageUrl,
  alt = "Dokumentasi proyek Ruang Setara",
}: PortfolioDiagramProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const trimmedUrl = imageUrl?.trim() ?? "";

  if (trimmedUrl && !imgFailed) {
    return (
      <div className="relative w-full h-36 bg-[#0A0A0A] border-b border-[#262626] overflow-hidden">
        <Image
          src={trimmedUrl}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized={trimmedUrl.startsWith("http")}
          onError={() => setImgFailed(true)}
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 320 140"
      className="w-full h-36 bg-[#0A0A0A] border-b border-[#262626]"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`grid-${type}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="320" height="140" fill={`url(#grid-${type})`} />

      {type === "canopy" && (
        <g stroke="#E5E5E5" strokeWidth="1.2" fill="none">
          <line x1="36" y1="36" x2="284" y2="54" strokeWidth="2" />
          <line x1="36" y1="44" x2="284" y2="62" />
          <line x1="56" y1="45" x2="56" y2="118" strokeWidth="2" />
          <line x1="56" y1="88" x2="148" y2="49" stroke="#B45309" strokeWidth="1.5" />
          <line x1="120" y1="44" x2="120" y2="52" />
          <line x1="184" y1="48" x2="184" y2="56" />
          <line x1="248" y1="53" x2="248" y2="61" />
          <line x1="26" y1="118" x2="294" y2="118" stroke="#525252" />
        </g>
      )}

      {type === "railing" && (
        <g stroke="#E5E5E5" strokeWidth="1.2" fill="none">
          <polyline points="36,112 110,112 220,42 284,42" stroke="#525252" />
          <polyline points="42,74 110,74 220,24 284,24" stroke="#B45309" strokeWidth="1.8" />
          <line x1="54" y1="74" x2="54" y2="112" />
          <line x1="82" y1="74" x2="82" y2="112" />
          <line x1="110" y1="74" x2="110" y2="112" />
          <line x1="138" y1="61" x2="138" y2="94" />
          <line x1="166" y1="49" x2="166" y2="76" />
          <line x1="194" y1="36" x2="194" y2="58" />
          <line x1="220" y1="24" x2="220" y2="42" />
          <line x1="252" y1="24" x2="252" y2="42" />
          <line x1="278" y1="24" x2="278" y2="42" />
        </g>
      )}

      {type === "gate" && (
        <g stroke="#E5E5E5" strokeWidth="1.2" fill="none">
          <rect x="44" y="34" width="232" height="78" strokeWidth="1.6" />
          <line x1="30" y1="114" x2="290" y2="114" stroke="#B45309" strokeWidth="1.6" />
          {[62, 78, 94, 110, 126, 142, 158, 174, 190, 206, 222, 238, 254].map(
            (x) => (
              <line key={x} x1={x} y1="34" x2={x} y2="112" stroke="#A3A3A3" />
            )
          )}
          <line x1="160" y1="34" x2="160" y2="112" strokeWidth="1.6" />
        </g>
      )}

      {type === "stair" && (
        <g stroke="#E5E5E5" strokeWidth="1.2" fill="none">
          <line x1="40" y1="42" x2="280" y2="42" strokeWidth="2.2" />
          <line x1="48" y1="42" x2="48" y2="118" strokeWidth="2" />
          <line x1="272" y1="42" x2="272" y2="118" strokeWidth="2" />
          <polyline
            points="72,118 96,118 96,102 120,102 120,86 144,86 144,70 168,70 168,54 192,54 192,42"
            stroke="#B45309"
            strokeWidth="1.5"
          />
          <line x1="30" y1="118" x2="290" y2="118" stroke="#525252" />
        </g>
      )}

      {type === "facade" && (
        <g stroke="#E5E5E5" strokeWidth="1.1" fill="none">
          <rect x="52" y="24" width="216" height="92" stroke="#525252" />
          {[68, 84, 100, 116, 132, 148, 164, 180, 196, 212, 228, 244].map(
            (x, idx) => (
              <line
                key={x}
                x1={x}
                y1="24"
                x2={x}
                y2="116"
                stroke={idx % 4 === 0 ? "#B45309" : "#D4D4D4"}
                strokeWidth={idx % 4 === 0 ? "1.6" : "1"}
              />
            )
          )}
          <line x1="52" y1="68" x2="268" y2="68" strokeWidth="1.4" />
        </g>
      )}

      {type === "furniture" && (
        <g stroke="#E5E5E5" strokeWidth="1.3" fill="none">
          <rect x="54" y="42" width="212" height="10" fill="#141414" />
          <line x1="62" y1="52" x2="62" y2="114" />
          <line x1="258" y1="52" x2="258" y2="114" />
          <line x1="62" y1="92" x2="258" y2="92" stroke="#B45309" />
          <line x1="160" y1="52" x2="160" y2="92" stroke="#525252" />
        </g>
      )}
    </svg>
  );
}
