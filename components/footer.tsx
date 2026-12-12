import { Github, Linkedin, MessageCircle, Brain, Download } from "lucide-react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/hinimdoumorsia",
    icon: Github,
    style:
      "border border-sky-300/40 bg-[#0a1238] text-sky-200 hover:border-transparent hover:bg-gradient-to-br hover:from-sky-300 hover:to-sky-500 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(56,189,248,.6)]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/morsia-guitdam-hinimdou-266bb0269/",
    icon: Linkedin,
    style:
      "border border-sky-300/40 bg-[#0a1238] text-sky-200 hover:border-transparent hover:bg-gradient-to-br hover:from-sky-300 hover:to-sky-500 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(56,189,248,.6)]",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/212777789055",
    icon: MessageCircle,
    style:
      "border border-emerald-400/50 bg-emerald-600 text-white hover:bg-emerald-500 hover:shadow-[0_0_25px_rgba(52,211,153,.6)]",
  },
  {
    label: "Kaggle",
    href: "https://www.kaggle.com/morsiahinimdou",
    icon: Brain,
    style:
      "border border-sky-300/40 bg-[#0a1238] text-sky-200 hover:border-transparent hover:bg-gradient-to-br hover:from-sky-300 hover:to-emerald-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(56,189,248,.6)]",
  },
];

// Pastille commune (étiquette qui apparaît au survol)
const Tooltip = ({ children }: { children: React.ReactNode }) => (
  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-sky-300/40 bg-[#0a1238] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:-top-11 group-hover:opacity-100">
    {children}
  </span>
);

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#050a1f] text-white">
      {/* Trait lumineux en haut */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px animate-pulse bg-gradient-to-r from-transparent via-emerald-400 to-transparent [animation-delay:1s]" />

      {/* Lueurs d'arrière-plan */}
      <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-64 w-64 animate-pulse rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-64 w-64 animate-pulse rounded-full bg-emerald-500/15 blur-3xl [animation-delay:1.5s]" />

      <div className="container flex flex-col items-center justify-center gap-6 py-12">
        {/* Nom + signature */}
        <div className="text-center">
          <p className="bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-2xl font-extrabold text-transparent">
            Hinimdou Morsia
          </p>
          <p className="mt-1 text-sm font-medium text-slate-100">
            Élève ingénieur en Intelligence Artificielle et Data Technologie
          </p>
          <span className="mx-auto mt-3 block h-0.5 w-20 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />
        </div>

        {/* Icônes sociales centrées */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {socials.map(({ label, href, icon: Icon, style }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group relative"
            >
              <Tooltip>{label}</Tooltip>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 ${style}`}
              >
                <Icon size={20} className="transition-transform duration-300 group-hover:rotate-6" />
              </div>
            </a>
          ))}

          {/* Télécharger CV (mis en avant : halo qui pulse) */}
          <a
            href="/CV-PRO-2025.pdf"
            download="CV_Hinimdou_Morsia.pdf"
            aria-label="Télécharger CV"
            className="group relative"
          >
            <Tooltip>Télécharger CV</Tooltip>
            <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/40 [animation-duration:2.5s]" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 via-sky-400 to-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,.4)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(52,211,153,.7)]">
              <Download size={20} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </div>
          </a>
        </div>

        {/* Texte centré en bas */}
        <p className="text-center text-sm font-medium text-sky-200">
          © {new Date().getFullYear()} Hinimdou Morsia. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}