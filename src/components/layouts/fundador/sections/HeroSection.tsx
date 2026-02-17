"use client";
import { HeroBackground } from "@/components/fragments/fundador/hero/HeroBackground";
import { HeroHeading } from "@/components/fragments/fundador/hero/HeroHeading";
import { HeroActions } from "@/components/fragments/fundador/hero/HeroActions";
import { HeroPortrait } from "@/components/fragments/fundador/hero/HeroPortrait";

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[color:var(--color-bg,#0A0E17)]"
    >
      <HeroBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,_rgba(255,255,255,0.08)_0%,_rgba(22,34,56,0.46)_58%,_rgba(10,15,31,0.88)_100%)]"
      />
      <div className="relative z-20 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-start px-6 pb-12 pt-[clamp(88px,12vh,132px)] text-left text-white sm:pb-16 sm:pt-[clamp(96px,12vh,148px)]">
        <div className="relative z-[20] flex w-full flex-col gap-6 rounded-[28px] bg-[#050A16]/45 p-6 backdrop-blur-md sm:gap-8 sm:p-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-0">
          <HeroPortrait />
          <HeroHeading />
          <HeroActions />
        </div>
      </div>
    </section>
  );
}
