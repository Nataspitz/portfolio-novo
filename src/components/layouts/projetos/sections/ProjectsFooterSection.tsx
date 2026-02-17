import { Container } from "@/components/common/container";
import { ProjectsFooterNavList } from "@/components/fragments/projetos/footer/ProjectsFooterNavList";
import { ProjectsFooterContactList } from "@/components/fragments/projetos/footer/ProjectsFooterContactList";

export function ProjectsFooterSection() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-[#05080E] pt-6 text-white md:py-16">
      <Container variant="default" className="mx-auto flex flex-col gap-10">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h3 className="font-headline text-white">Portfolio pessoal</h3>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              Projetos autorais e comerciais desenvolvidos por Nata Spitz, com foco em produto digital, experiencia e performance.
            </p>
          </div>
          <ProjectsFooterNavList />
          <ProjectsFooterContactList />
        </div>
        <div className="border-t border-white/5 pt-5 text-center text-xs text-white/55">
          <p>&copy; 2026 Nata Spitz Alves. Todos os direitos reservados.</p>
          <p className="mt-2">Construido com Next.js e Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
