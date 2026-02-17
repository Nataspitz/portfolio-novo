"use client";

import Image from "next/image";
import profileImage from "@/assets/nata_2.svg";

export function MobileFounderBadge() {
  return (
    <div className="relative z-[12] inline-flex w-fit max-w-full items-center gap-3 rounded-2xl border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.06))] px-4 py-3 shadow-[0_10px_30px_rgba(6,10,18,0.28)] backdrop-blur-md">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/25 bg-white shadow-md shadow-[#0a1424]/35">
        <Image
          src={profileImage}
          alt="Retrato do fundador"
          fill
          priority
          sizes="48px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-col text-left">
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">
          Meu nome e
        </span>
        <span className="truncate text-xl font-semibold leading-tight text-white">
          Nata Spitz Alves
        </span>
      </div>
    </div>
  );
}
