import { ChevronDown } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Projects from "@/components/projects"

const topics = [
  "Machine Learning",
  "Deep Learning",
  "Traitement des données",
  "Applications IA en temps réel",
  "Sites web dynamiques",
]

export default function PageProjets() {
  return (
    <>
      <Header />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#050a1f] px-4 py-16 text-white">
        {/* ====== Arrière-plan ====== */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(96,165,250,.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
          }}
        />
        <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/15 blur-3xl [animation-delay:1.5s]" />
        <span className="pointer-events-none absolute left-[10%] top-[12%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
        <span className="pointer-events-none absolute right-[16%] top-[22%] -z-10 h-1 w-1 animate-pulse rounded-full bg-emerald-300 [animation-delay:1s]" />
        <span className="pointer-events-none absolute bottom-[30%] left-[20%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-200 [animation-delay:2s]" />

        <div className="mx-auto w-full max-w-7xl md:px-12 lg:px-16">
          {/* ====== Titre ====== */}
          <div className="mb-10 text-center animate-in fade-in slide-in-from-top-6 duration-700 fill-mode-both">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Mes réalisations
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                projets
              </span>
            </h1>

            <span className="mx-auto mt-4 block h-1 w-28 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 animate-in zoom-in-0 duration-1000 delay-500 fill-mode-both" />
          </div>

          {/* ====== Présentation ====== */}
          <section className="relative mx-auto mb-12 max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
            <div className="relative overflow-hidden rounded-3xl border border-sky-300/40 bg-gradient-to-br from-[#0a1238] to-[#060b24] p-6 shadow-[0_0_50px_rgba(56,189,248,.15)] sm:p-10">
              <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-300 to-emerald-400" />

              <p className="text-base leading-relaxed text-white md:text-lg">
                En pleine formation d&apos;ingénierie en Intelligence Artificielle et Technologies des Données, j&apos;ai eu l&apos;opportunité de réaliser plusieurs projets concrets dans ce domaine. Ces expériences vont de la mise en œuvre d’algorithmes de machine learning pour de petites quantités de données, jusqu’à des projets de deep learning sur des jeux de données massifs. Cela m’a permis de maîtriser le traitement des données, l&apos;entraînement de modèles, le développement de solutions IA from scratch, ainsi que l’identification de problèmes pertinents à résoudre par l’intelligence artificielle. Au-delà des modèles, j’ai également appris à évaluer la qualité de mes travaux et à comprendre les outils informatiques qui sous-tendent les systèmes intelligents. Ainsi, mes réalisations incluent des applications intégrant des modèles IA en temps réel, des sites web dynamiques, et bien d’autres projets que je vous invite à découvrir ci-dessous.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {topics.map((t, i) => (
                  <li
                    key={t}
                    className="animate-in fade-in zoom-in-90 duration-500 fill-mode-both rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-100 transition-colors hover:border-emerald-300/60 hover:bg-emerald-300/10"
                    style={{ animationDelay: `${600 + i * 120}ms` }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col items-center gap-1 text-sky-200">
              <span className="text-sm font-semibold">Découvrir mes projets</span>
              <ChevronDown className="h-6 w-6 animate-bounce" />
            </div>
          </section>

          {/* ====== Liste des projets ====== */}
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
            <Projects />
          </div>
        </div>
      </main>

      {/* ====== Footer ====== */}
      <Footer />
    </>
  )
}