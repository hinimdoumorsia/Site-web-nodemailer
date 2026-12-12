import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Database,
  FileText,
  Layers,
  Plug,
  Search,
  Wrench,
  ShieldCheck,
  Sparkles,
  Brain,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string; // dans public/service_image/
};

const services: Service[] = [
  {
    title: "Développement de modèles IA",
    description:
      "Conception de modèles d’intelligence artificielle pour des tâches spécifiques : classification d’images, prédiction énergétique, segmentation de clients selon leur efficacité ou leur rôle dans l’entreprise, etc.",
    icon: Brain,
    image: "/service_image/AIArchitectureFlowchart.png",
  },
  {
    title: "Applications IA automatisées",
    description:
      "Construction d'applications Streamlit, Flask ou Spring Boot intégrant vos modèles IA pour automatiser vos tâches à partir de vos données (ventes, production, CA…).",
    icon: Bot,
    image: "/service_image/IAautomatis.jpg",
  },
  {
    title: "Préparation de jeux de données",
    description:
      "Nettoyage de données brutes, construction de jeux de données propres et livrables. Génération de rapports détaillés (LaTeX ou ReadTheDocs) incluant les étapes, courbes, et explications.",
    icon: Sparkles,
    image: "/service_image/Preparation_jeux_donne.png",
  },
  {
    title: "Intégration IA dans vos applications",
    description:
      "Intégration complète de vos modèles IA dans vos logiciels ou sites existants avec automatisation des prédictions et processus métier.",
    icon: Plug,
    image: "/service_image/integration_ia_app.jpeg",
  },
  {
    title: "Développement de modèles de maintenance prédictive",
    description:
      "Conception de modèles de maintenance prédictive pour anticiper les pannes de vos équipements à partir de vos données (capteurs, historiques d’interventions) : détection d’anomalies, estimation de la durée de vie restante et planification des interventions avant la panne.",
    icon: Wrench,
    image: "/service_image/maintennace_predictive.jpeg",
  },
  {
    title: "Déploiement et sécurité web",
    description:
      "Déploiement complet de vos sites avec nom de domaine, sous-domaine, certificat SSL/TLS et configuration sécurisée.",
    icon: ShieldCheck,
    image: "/service_image/Deploiement_securite_web.jpeg",
  },
  {
    title: "Modélisation logicielle",
    description:
      "À partir d’un cahier des charges, modélisation complète de votre logiciel avec rapports, diagrammes UML et planification claire.",
    icon: Layers,
    image: "/service_image/Modelisation_logicielle.jpeg",
  },
  {
    title: "Collecte de données pour l’IA",
    description:
      "Recherche, extraction et structuration de données pertinentes pour l’entraînement de vos modèles IA selon votre domaine d’activité.",
    icon: Search,
    image: "/service_image/Collecte_donnes_pour_IA.png",
  },
  {
    title: "Base de données (SQL & MongoDB)",
    description:
      "Conception, gestion et optimisation de bases de données relationnelles (SQL Server, PostgreSQL…) ou NoSQL (MongoDB). Structuration efficace pour vos besoins métier.",
    icon: Database,
    image: "/service_image/Base_de_donnes.png",
  },
];

// Premier service = mis en avant avec l'image animée
const [featured, ...others] = services;
const FeaturedIcon = featured.icon;

export default function ServicePage() {
  return (
    <>
      <Header />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#050a1f] px-4 py-16 text-white">
        {/* ====== Fond : grille de points + lueurs (mêmes couleurs que Contact) ====== */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(96,165,250,.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
          }}
        />
        <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/15 blur-3xl [animation-delay:1.5s]" />

        <div className="mx-auto w-full max-w-7xl">
          {/* ====== Titre ====== */}
          <div className="mb-14 text-center animate-in fade-in slide-in-from-top-6 duration-700 fill-mode-both">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Ce que je propose
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                services
              </span>
            </h1>

            <span className="mx-auto mt-4 block h-1 w-28 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 animate-in zoom-in-0 duration-1000 delay-500 fill-mode-both" />

            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-100">
              De l’idée au déploiement : intelligence artificielle, données,
              développement web et sécurité.
            </p>
          </div>

          {/* ====== Service mis en avant + image animée ====== */}
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
            <div className="grid items-center gap-10 rounded-3xl border border-sky-300/40 bg-gradient-to-br from-[#0a1238] to-[#060b24] p-6 shadow-[0_0_50px_rgba(56,189,248,.15)] sm:p-10 lg:grid-cols-2">
              {/* Texte */}
              <div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-emerald-300">
                  01 · Service phare
                </span>

                <div className="mt-4 flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 text-slate-950 shadow-[0_0_30px_rgba(56,189,248,.5)]">
                    <FeaturedIcon className="h-7 w-7" />
                  </span>
                  <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                    {featured.title}
                  </h2>
                </div>

                <p className="mt-6 text-lg leading-relaxed text-white">
                  {featured.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Classification d’images", "Prédiction énergétique", "Segmentation clients"].map(
                    (t, i) => (
                      <li
                        key={t}
                        className="animate-in fade-in zoom-in-90 duration-500 fill-mode-both rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-100"
                        style={{ animationDelay: `${700 + i * 150}ms` }}
                      >
                        {t}
                      </li>
                    )
                  )}
                </ul>

                <Link
                  href="/contact"
                  className="group/btn mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400 px-7 py-3 text-base font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,.6)]"
                >
                  Demander un devis
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>

              {/* Image avec bordure dégradée qui tourne + halo qui pulse */}
              <div className="group relative mx-auto w-full max-w-xl animate-in fade-in zoom-in-95 slide-in-from-right-10 duration-1000 delay-300 fill-mode-both">
                <div className="absolute -inset-4 animate-pulse rounded-[2rem] bg-gradient-to-tr from-sky-400/30 to-emerald-400/30 blur-2xl" />

                <div className="relative overflow-hidden rounded-3xl p-[3px]">
                  {/* dégradé conique qui tourne = bordure animée */}
                  <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,#38bdf8,#34d399,transparent_55%,#38bdf8)]" />

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#0a1238]">
                    <Image
                      src={featured.image as string}
                      alt="Schéma d’architecture d’un modèle d’intelligence artificielle"
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====== Les autres services ====== */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
                  style={{ animationDelay: `${400 + index * 110}ms` }}
                >
                  <Card className="group relative h-full overflow-hidden rounded-2xl border border-sky-300/30 bg-[#0a1238] text-white shadow-none transition-all duration-300 hover:-translate-y-2 hover:border-sky-400/70 hover:bg-[#0d1a4d] hover:shadow-[0_0_35px_rgba(56,189,248,.25)]">
                    {/* ===== Zone image ===== */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0d1a4d] to-[#0a1238]">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={`Illustration : ${service.title}`}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        /* Pas d'image : grande icône entourée d'un cercle qui tourne */
                        <div className="flex h-full w-full items-center justify-center">
                          <div className="relative flex h-28 w-28 items-center justify-center">
                            <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-sky-300/50" />
                            <span className="absolute inset-3 animate-pulse rounded-full bg-sky-400/10" />
                            <Icon className="relative h-12 w-12 text-sky-300 transition-transform duration-500 group-hover:scale-125 group-hover:text-emerald-300" />
                          </div>
                        </div>
                      )}

                      {/* Dégradé bas pour fondre l'image dans la carte */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1238] via-transparent to-transparent" />

                      {/* Reflet lumineux qui traverse l'image au survol */}
                      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -translate-x-full -skew-x-12 bg-sky-200/20 transition-transform duration-1000 group-hover:translate-x-[550%]" />

                      {/* Numéro */}
                      <span className="absolute right-4 top-3 rounded-full border border-sky-300/40 bg-[#050a1f]/70 px-3 py-1 text-sm font-bold text-sky-200 backdrop-blur">
                        {String(index + 2).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Trait lumineux qui se dessine au survol */}
                    <span className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-sky-300 to-emerald-400 transition-transform duration-500 group-hover:scale-x-100" />

                    {/* ===== Texte ===== */}
                    <CardContent className="relative px-6 pb-6 pt-0">
                      <span className="relative z-10 -mt-7 mb-4 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#0a1238] bg-gradient-to-br from-sky-400 to-emerald-400 text-slate-950 shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </span>

                      <CardTitle className="mb-3 text-xl font-bold leading-snug text-white">
                        {service.title}
                      </CardTitle>

                      <p className="text-base font-normal leading-relaxed text-slate-100">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* ====== Appel à l'action ====== */}
          <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-700 fill-mode-both">
            <p className="text-2xl font-bold">Un projet en tête ?</p>
            <p className="mt-2 text-slate-100">
              Parlons-en, je vous réponds avec plaisir.
            </p>
            <Link
              href="/contact"
              className="group/btn mt-6 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400 px-8 py-3 text-base font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,.6)]"
            >
              Me contacter
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}