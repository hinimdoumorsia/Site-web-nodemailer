import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import profilPic from "/public/imk1.png"

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden bg-[#050a1f] px-6 py-16 text-white"
    >
      {/* ================= ARRIÈRE-PLAN (mêmes couleurs que Contact et Services) ================= */}

      {/* Grille de points */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(96,165,250,.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        }}
      />

      {/* Lueurs qui pulsent */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/15 blur-3xl [animation-delay:1.5s]" />

      {/* Grand halo conique qui tourne lentement derrière la photo */}
      <div className="pointer-events-none absolute -right-40 top-1/2 -z-10 hidden h-[44rem] w-[44rem] -translate-y-1/2 lg:block">
        <div className="h-full w-full animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,.22),transparent_35%,rgba(52,211,153,.18),transparent_75%)] blur-3xl" />
      </div>

      {/* Étoiles qui scintillent */}
      <span className="pointer-events-none absolute left-[8%] top-[16%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
      <span className="pointer-events-none absolute left-[32%] top-[9%] -z-10 h-1 w-1 animate-pulse rounded-full bg-emerald-300 [animation-delay:0.8s]" />
      <span className="pointer-events-none absolute right-[14%] top-[18%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300 [animation-delay:1.6s]" />
      <span className="pointer-events-none absolute bottom-[26%] left-[18%] -z-10 h-1 w-1 animate-pulse rounded-full bg-sky-200 [animation-delay:2.2s]" />
      <span className="pointer-events-none absolute bottom-[20%] right-[30%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300 [animation-delay:0.4s]" />

      {/* Vagues en bas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 overflow-hidden">
        <svg className="absolute bottom-0 h-full w-full" viewBox="0 0 1200 160" preserveAspectRatio="none">
          <path
            d="M0 90 C200 20 400 160 600 90 S1000 20 1200 90 V160 H0Z"
            fill="rgba(56,189,248,.18)"
          />
        </svg>
        <svg className="absolute bottom-0 h-3/4 w-full animate-pulse" viewBox="0 0 1200 160" preserveAspectRatio="none">
          <path
            d="M0 110 C300 50 500 150 800 90 S1100 60 1200 100 V160 H0Z"
            fill="rgba(16,185,129,.16)"
          />
        </svg>
      </div>

      {/* ================= CONTENU ================= */}
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        {/* ---------- Texte ---------- */}
        <div className="text-left">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700 fill-mode-both">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Élève ingénieur en Intelligence Artificielle et Data Technologie
            </span>
          </div>

          <h1
            className="mt-5 text-4xl font-extrabold tracking-tight text-white animate-in fade-in slide-in-from-left-8 duration-700 fill-mode-both md:text-6xl"
            style={{ animationDelay: "150ms" }}
          >
            Salut 👋 Je suis
          </h1>

          <h2
            className="mb-3 mt-2 bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text pb-1 text-3xl font-bold leading-tight text-transparent animate-in fade-in slide-in-from-left-8 duration-700 fill-mode-both sm:text-4xl xl:text-5xl"
            style={{ animationDelay: "300ms" }}
          >
            Hinimdou Morsia Guitam
          </h2>

          <span
            className="mb-6 block h-1 w-28 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 animate-in zoom-in-0 duration-1000 fill-mode-both"
            style={{ animationDelay: "600ms" }}
          />

          <p
            className="text-base leading-relaxed text-white animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both md:text-lg"
            style={{ animationDelay: "450ms" }}
          >
            Étudiant en cinquième année en Intelligence Artificielle et Technologie des Données, passionné par ces technologies innovantes.
            Je maîtrise plusieurs langages de programmation me permettant d&apos;intégrer des solutions d&apos;IA pour résoudre des problèmes concrets.
          </p>
          <p
            className="mt-4 text-base leading-relaxed text-slate-100 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both md:text-lg"
            style={{ animationDelay: "600ms" }}
          >
            Grâce à un parcours riche, combinant compréhension approfondie et rigueur méthodologique, je suis capable de résoudre des problèmes complexes,
            de répondre aux besoins des clients et de fournir des produits de qualité.
          </p>
          <p
            className="mt-4 text-base leading-relaxed text-slate-100 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both md:text-lg"
            style={{ animationDelay: "750ms" }}
          >
            Apte et prêt à m&apos;intégrer rapidement à toute nouvelle technologie, je garde une approche simple et efficace :
            <strong className="text-sky-200"> identifier les problèmes de l&apos;entreprise, chercher une approximation optimale, modéliser puis résoudre selon les exigences.</strong>
          </p>

          {/* Boutons */}
          <div
            className="mt-8 flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both"
            style={{ animationDelay: "900ms" }}
          >
            <Link
              href="/projets"
              className="group/btn inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400 px-7 py-3 text-base font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,.6)]"
            >
              Voir mes projets
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-sky-300/50 bg-sky-300/10 px-7 py-3 text-base font-bold text-white transition-all duration-300 hover:border-sky-300 hover:bg-sky-300/20"
            >
              Me contacter
            </Link>
          </div>
        </div>

        {/* ---------- Photo avec cercles animés ---------- */}
        <div className="group relative mx-auto my-4 h-72 w-72 animate-in fade-in zoom-in-90 slide-in-from-right-10 duration-1000 delay-300 fill-mode-both md:h-96 md:w-96">
          {/* Halo pulsant */}
          <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-tr from-sky-400 to-emerald-400 opacity-40 blur-2xl" />

          {/* Anneau dégradé qui tourne */}
          <div
            className="absolute inset-0 animate-spin-slow rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, #38bdf8 90deg, #34d399 180deg, transparent 270deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
            }}
          />

          {/* Cercle pointillé en sens inverse + point vert */}
          <div className="absolute -inset-4 animate-spin-reverse rounded-full border-2 border-dashed border-sky-300/40">
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_15px_4px_rgba(52,211,153,0.7)]" />
          </div>

          {/* Point orbital bleu */}
          <div className="absolute inset-0 animate-spin-slow">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_15px_4px_rgba(56,189,248,0.8)]" />
          </div>

          {/* Photo */}
          <div className="absolute inset-3 overflow-hidden rounded-full border-4 border-[#050a1f] shadow-2xl">
            <Image
              src={profilPic}
              alt="Photo de profil"
              fill
              sizes="(min-width: 768px) 384px, 288px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
            />
          </div>

          {/* Pastilles flottantes */}
          <div className="absolute -left-4 top-10 animate-bounce [animation-duration:3.5s] sm:-left-8">
            <div className="rounded-2xl border border-sky-300/40 bg-[#0a1238]/90 px-4 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur">
               Intelligence Artificielle
            </div>
          </div>
          <div className="absolute -right-2 bottom-12 animate-bounce [animation-delay:1.2s] [animation-duration:3.5s] sm:-right-6">
            <div className="rounded-2xl border border-emerald-300/40 bg-[#0a1238]/90 px-4 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur">
               Data Science
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}