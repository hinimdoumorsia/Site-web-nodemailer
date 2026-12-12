"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/competences", label: "Compétences" },
  { href: "/service", label: "Service" },
  { href: "/contact", label: "Contact" },
];

// Bouton de navigation : toujours visible (fond + bordure), pour qu'on voie tout de suite que c'est cliquable
const baseLink =
  "inline-flex items-center justify-center rounded-full border-2 font-semibold cursor-pointer select-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050a1f]";

// Page où l'on se trouve : bouton plein, bien contrasté
const activeLink =
  "border-sky-300 bg-sky-300 text-slate-950 shadow-[0_0_22px_rgba(56,189,248,.55)]";

// Autres pages : bouton sombre à bordure bleue, qui se remplit au survol
const idleLink =
  "border-sky-300/60 bg-[#0a1238] text-white hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-gradient-to-r hover:from-sky-300 hover:to-emerald-300 hover:text-slate-950 hover:shadow-[0_0_22px_rgba(52,211,153,.45)] active:translate-y-0 active:scale-95";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // "/" exact, les autres dès que l'adresse commence par le lien
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full animate-in fade-in slide-in-from-top-full duration-700 border-b border-sky-300/20 bg-[#050a1f]/90 text-white backdrop-blur-xl">
      {/* Trait lumineux animé sous la barre */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px animate-pulse bg-gradient-to-r from-transparent via-emerald-400 to-transparent [animation-delay:1s]" />

      <div className="container mx-auto flex h-14 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="group flex shrink-0 items-center gap-2"
          aria-label="Accueil"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-300 to-emerald-400 text-lg font-extrabold text-slate-950 shadow-[0_0_18px_rgba(56,189,248,.5)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            M
          </span>
          <span className="text-lg font-bold">
            Mon{" "}
            <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
              Portfolio
            </span>
          </span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-3 text-sm lg:flex" aria-label="Navigation principale">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${baseLink} px-5 py-2 ${active ? activeLink : idleLink}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Me contacter (desktop) : le bouton d'action principal */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-flex cursor-pointer items-center rounded-full border-2 border-transparent bg-gradient-to-r from-emerald-400 to-green-500 px-6 py-2 text-sm font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(52,211,153,.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 active:scale-95"
          >
            Me contacter
          </Link>
        </div>

        {/* Bouton hamburger (mobile) */}
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-sky-300/60 bg-[#0a1238] text-white transition hover:bg-sky-300 hover:text-slate-950 lg:hidden"
        >
          {isOpen ? (
            <X size={22} className="animate-in spin-in-90 zoom-in-50 duration-300" />
          ) : (
            <Menu size={22} className="animate-in zoom-in-50 duration-300" />
          )}
        </button>
      </div>

      {/* Menu mobile déroulant */}
      {isOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300 border-t border-sky-300/20 bg-[#050a1f]/95 backdrop-blur-xl lg:hidden">
          <nav className="container mx-auto flex flex-col gap-3 p-4 text-base" aria-label="Navigation mobile">
            {links.map(({ href, label }, i) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${baseLink} w-full animate-in fade-in slide-in-from-left-6 fill-mode-both px-5 py-3 ${
                    active ? activeLink : idleLink
                  }`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex w-full animate-in fade-in slide-in-from-left-6 fill-mode-both cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-green-500 px-5 py-3 font-bold text-slate-950 active:scale-95"
              style={{ animationDelay: `${links.length * 60}ms` }}
            >
              Me contacter
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}