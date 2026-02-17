import Link from "next/link";

export function ProjectsFooterNavList() {
  return (
    <nav className="flex flex-col items-center text-center md:items-start md:text-left">
      <h3 className="font-headline text-white">Navegacao</h3>
      <ul className="mt-3 flex flex-col items-center gap-2 text-sm md:items-start">
        <li>
          <Link href="/" className="text-gray-400 transition hover:text-[color:var(--color-primary)]">
            Inicio
          </Link>
        </li>
        <li>
          <Link href="/#about" className="text-gray-400 transition hover:text-[color:var(--color-primary)]">
            Sobre
          </Link>
        </li>
        <li>
          <Link href="/#projects" className="text-gray-400 transition hover:text-[color:var(--color-primary)]">
            Projetos
          </Link>
        </li>
        <li>
          <Link href="/#contact" className="text-gray-400 transition hover:text-[color:var(--color-primary)]">
            Contato
          </Link>
        </li>
      </ul>
    </nav>
  );
}
