import Link from "next/link";
import { ProjectsFooterSection } from "@/components/layouts/projetos/sections/ProjectsFooterSection";
import { ProjectsHeroSection } from "@/components/layouts/projetos/sections/ProjectsHeroSection";
import { ProjectsHubSection } from "@/components/layouts/projetos/sections/ProjectsHubSection";

const NAV_ITEMS = [
  { label: "Inicio", href: "/" },
  { label: "Sobre", href: "/#about" },
  { label: "Contato", href: "/#contact" },
];

export default function ProjectsPage() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0A0E17]/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 sm:h-20">
          <Link href="/" className="text-sm font-semibold uppercase tracking-[0.25em] text-white sm:text-base">
            Nata Spitz
          </Link>
          <nav className="flex items-center gap-5 text-sm text-white/80 sm:gap-8">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex min-h-screen flex-col bg-[#03050b] pt-16 text-white sm:pt-20">
        <ProjectsHeroSection />
        <ProjectsHubSection />
      </main>
      <ProjectsFooterSection />
    </>
  );
}
