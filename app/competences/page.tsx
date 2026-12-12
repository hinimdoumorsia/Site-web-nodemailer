"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"

/* =====================================================================
   Petits composants communs (même style que le reste du site)
   ===================================================================== */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-2xl font-extrabold text-white sm:text-3xl">{children}</h3>
      <span className="mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />
    </div>
  )
}

function Chip({ children, tone = "sky" }: { children: React.ReactNode; tone?: "sky" | "green" }) {
  const styles =
    tone === "green"
      ? "border-emerald-300/50 bg-emerald-400/10 text-emerald-200"
      : "border-sky-300/40 bg-sky-300/10 text-sky-100"
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${styles}`}>
      {children}
    </span>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-sky-300/40 bg-[#0a1238] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_0_25px_rgba(52,211,153,.25)]">
      <p className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-100">{label}</p>
    </div>
  )
}

// Image avec bordure dégradée qui tourne + halo qui pulse
function ImageFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-3 animate-pulse rounded-[2rem] bg-gradient-to-tr from-sky-400/25 to-emerald-400/25 blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl p-[3px]">
        <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,#38bdf8,#34d399,transparent_55%,#38bdf8)]" />
        {/* Image affichée en entier : la hauteur s’adapte, rien n’est coupé */}
        <div className="relative w-full overflow-hidden rounded-[22px] bg-[#0a1238]">
          <Image
            src={src}
            alt={alt}
            width={0}
            height={0}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  )
}

// Score avec barre animée (la meilleure valeur de la ligne est en vert)
function Score({ value, best, delay }: { value: string; best: boolean; delay: number }) {
  const n = parseFloat(value.replace(",", "."))
  return (
    <div className="min-w-[90px]">
      <span className={`text-base font-bold ${best ? "text-emerald-300" : "text-white"}`}>{value}</span>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-sky-300/15">
        <motion.div
          className={`h-full rounded-full ${
            best ? "bg-gradient-to-r from-sky-300 to-emerald-400" : "bg-sky-400/60"
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${n}%` }}
          transition={{ duration: 1, delay }}
        />
      </div>
    </div>
  )
}

// Tableau générique (même style que le tableau chrF++)
function DataTable({
  caption,
  headers,
  rows,
  highlightLast = false,
}: {
  caption: string
  headers: string[]
  rows: string[][]
  highlightLast?: boolean
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-sky-300/30">
      <table className="w-full min-w-[340px] text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-sky-300/10 text-sm uppercase tracking-wider text-sky-200">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={`${row[0]}-${i}`}
              className={`border-t border-sky-300/15 transition-colors hover:bg-sky-300/10 ${
                highlightLast && i === rows.length - 1 ? "bg-emerald-400/10" : ""
              }`}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 text-base ${j === 0 ? "font-bold text-white" : "text-slate-100"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Barre animée : répartition non-fraude / fraude
function ClassBar() {
  return (
    <div>
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-sky-300/15">
        <motion.div
          className="h-full bg-sky-400"
          initial={{ width: 0 }}
          animate={{ width: "89.96%" }}
          transition={{ duration: 1, delay: 0.4 }}
        />
        <motion.div
          className="h-full bg-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: "10.04%" }}
          transition={{ duration: 1, delay: 0.4 }}
        />
      </div>
      <div className="mt-2 flex justify-between text-sm font-semibold">
        <span className="text-sky-200">Non-fraude 89,96 %</span>
        <span className="text-emerald-300">Fraude 10,04 %</span>
      </div>
    </div>
  )
}

type ExperienceProps = {
  index: number
  label?: string // ex. « Projet de compétition » (sinon : Expérience en entreprise + numéro)
  role: string
  company: string
  country: string
  meta: string[]
  image: string
  imageAlt: string
  reverse?: boolean
  children: React.ReactNode // texte de la mission
  results: React.ReactNode // bloc "Résultats"
}

function ExperienceCard({
  index,
  label,
  role,
  company,
  country,
  meta,
  image,
  imageAlt,
  reverse,
  children,
  results,
}: ExperienceProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 + index * 0.2 }}
      className="rounded-3xl border border-sky-300/30 bg-[#060b24]/70 p-5 sm:p-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className={reverse ? "lg:order-2" : ""}>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
            {label ?? `Expérience en entreprise · ${String(index + 1).padStart(2, "0")}`}
          </p>
          <h4 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{role}</h4>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-xl font-extrabold text-transparent">
              {company}
            </span>
            <Chip tone="green">{country}</Chip>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {meta.map((m) => (
              <Chip key={m}>{m}</Chip>
            ))}
          </div>

          <div className="mt-5 space-y-3 text-base leading-relaxed text-slate-100">{children}</div>
        </div>

        <div className={reverse ? "lg:order-1" : ""}>
          <ImageFrame src={image} alt={imageAlt} />
        </div>
      </div>

      <div className="mt-8 border-t border-sky-300/20 pt-6">
        <h5 className="mb-4 text-lg font-bold text-emerald-300">Résultats</h5>
        {results}
      </div>
    </motion.article>
  )
}

/* =====================================================================
   Données
   ===================================================================== */

// Scores chrF++ (sur 100) : checkpoint 11500 puis checkpoint 11910
const chrfScores = [
  { dir: "gourm. → fr", a: "64,93", b: "65,13" },
  { dir: "fr → gourm.", a: "49,89", b: "49,52" },
  { dir: "gourm. → en", a: "56,32", b: "55,91" },
  { dir: "en → gourm.", a: "45,76", b: "45,17" },
  { dir: "fr → en", a: "70,00", b: "70,29" },
  { dir: "en → fr", a: "80,08", b: "79,88" },
]
const toNum = (v: string) => parseFloat(v.replace(",", "."))

// ----- Projet : détection de fraude (compétition Data Tour) -----
const fraudDimensions = [
  ["Lignes d’entraînement", "1\u00a0290\u00a0081"],
  ["Lignes de test", "430\u00a0100"],
  ["Colonnes brutes (train)", "11 (10 features + cible)"],
  ["Colonnes brutes (test)", "10"],
  ["Valeurs manquantes", "Aucune, ni en train ni en test"],
  ["Mémoire train", "394,93 Mo"],
  ["Mémoire test", "128,39 Mo"],
]

const fraudClasses = [
  ["Non-fraude (0)", "1\u00a0160\u00a0539", "89,96 %"],
  ["Fraude (1)", "129\u00a0542", "10,04 %"],
]

const pipelineA = [
  ["LightGBM", "0,4477", "0,6735", "0,4914"],
  ["XGBoost-A", "0,4473", "0,1962", "0,4913"],
  ["CatBoost final (cascade complète)", "0,4480", "0,0081", "0,4897"],
]

const pipelineB = [
  ["CatBoost — Fold 1", "PR-AUC = 0,4487"],
  ["CatBoost — Fold 2", "PR-AUC = 0,4479"],
  ["CatBoost — Fold 3", "PR-AUC = 0,4487"],
  ["CatBoost — Fold 4", "PR-AUC = 0,4502"],
  ["CatBoost — Fold 5", "PR-AUC = 0,4451"],
  ["CatBoost OOF global", "0,4481"],
  ["XGBoost final", "PR-AUC = 0,7398, Seuil F1 = 0,7852, F1 = 0,6660"],
]

const fraudSummary = [
  ["CatBoost seul (Optuna, cost-sensitive)", "0,4529", "Split unique 90/10"],
  [
    "XGBoost seul (Optuna, cost-sensitive)",
    "0,4545",
    "Split unique 90/10, écart train/val important (0,87 vs 0,45)",
  ],
  ["Pipeline A (cascade complète)", "0,4480", "Validation finale sur 15 % non vus par aucun étage"],
  [
    "Pipeline B — CatBoost OOF",
    "0,4481",
    "Moyenne robuste sur 5 folds, faible variance inter-fold (0,4451–0,4502)",
  ],
  ["Pipeline B — XGBoost final", "0,7398", "À interpréter avec prudence"],
]

const diplomas = [
  {
    title: "Baccalauréat scientifique – Série D",
    period: "Octobre 2020 – Juillet 2021",
    place: "Lycée Franco-Anglais du Millénaire, Bongor, Tchad",
    card: "border-sky-300/40 hover:border-sky-300",
    text: "text-sky-300",
  },
  {
    title: "Licence 1 – Mathématiques Appliquées",
    period: "Octobre 2021 – Juillet 2022",
    place: "Université de Maroua, Cameroun",
    card: "border-emerald-300/40 hover:border-emerald-300",
    text: "text-emerald-300",
  },
  {
    title: "Classe Préparatoire",
    period: "2022 – 2024",
    place: "ENSAM Meknès, Maroc",
    card: "border-sky-300/40 hover:border-sky-300",
    text: "text-sky-300",
  },
  {
    title: "Cycle Ingénieur – Intelligence Artificielle & Technologie de Données",
    period: "2024 – Présent",
    place: "ENSAM Meknès, Maroc",
    card: "border-emerald-300/40 hover:border-emerald-300",
    text: "text-emerald-300",
  },
]

const skills = [
  "Machine Learning", "Deep Learning", "Pandas & NumPy", "Matplotlib & Seaborn", "PyTorch",
  "TensorFlow", "Scikit-learn", "Optimisation", "Weka", "Java", "Python", "HTML", "CSS",
  "JavaScript", "React", "Next.js", "Résolution de problèmes",
]

const skillIcons = [
  { src: "/icons/uml.svg", name: "UML" },
  { src: "/icons/tensorflow.svg", name: "TensorFlow" },
  { src: "/icons/scikitlearn.svg", name: "Scikit-learn" },
  { src: "/icons/pytorch.svg", name: "PyTorch" },
  { src: "/icons/python.svg", name: "Python" },
  { src: "/icons/pandas.svg", name: "Pandas" },
  { src: "/icons/numpy.svg", name: "NumPy" },
  { src: "/icons/mysql.svg", name: "MySQL" },
  { src: "/icons/html5.svg", name: "HTML5" },
  { src: "/icons/github.svg", name: "GitHub" },
  { src: "/icons/css.svg", name: "CSS" },
  { src: "/icons/cplusplus.svg", name: "C++" },
  { src: "/icons/nodedotjs.svg", name: "Node.js" },
  { src: "/icons/weka.png", name: "Weka" },
  { src: "/icons/java.png", name: "Java" },
  { src: "/icons/javascript.svg", name: "JavaScript" },
]

const infos: [string, string][] = [
  ["Nom", "Hinimdou"],
  ["Prénom", "Morsia Guitdam"],
  ["Langues", "Français (C1), Anglais (B1), Arabe (A1)"],
  ["Pays d’origine", "Tchad"],
  ["Pays de résidence", "Maroc"],
  ["Adresse", "Maroc / Meknès / Cité Universitaire"],
]

/* =====================================================================
   Onglets
   ===================================================================== */

function ExperienceSection() {
  return (
    <div className="space-y-8">
      <SectionTitle>Expérience professionnelle</SectionTitle>

      {/* ---------- DIGSCIA ---------- */}
      <ExperienceCard
        index={0}
        role="Team Lead & NLP Engineer"
        company="DIGSCIA"
        country="Burkina Faso"
        meta={["Stage", "Juillet à septembre 2026", "Projet GulMuLLM", "Projet confidentiel"]}
        image="/ExperienceProfessionel/gourmentche.jpeg"
        imageAlt="Projet GulMuLLM : traduction automatique du gourmantché"
        results={
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="76000" label="entrées propres" />
              <Stat value="7 h 36" label="de calcul sur GPU" />
              <Stat value="3 langues" label="gourmantché, français, anglais" />
            </div>

            <p className="text-base leading-relaxed text-slate-100">
              Premier modèle de traduction gourmantché, français et anglais, livré. Qualité de traduction mesurée par le
              score chrF++ (sur 100, plus haut = mieux) :
            </p>

            <div className="overflow-x-auto rounded-2xl border border-sky-300/30">
              <table className="w-full min-w-[420px] text-left">
                <caption className="sr-only">Scores chrF++ par direction de traduction et par checkpoint</caption>
                <thead>
                  <tr className="bg-sky-300/10 text-sm uppercase tracking-wider text-sky-200">
                    <th className="px-4 py-3 font-bold">Direction</th>
                    <th className="px-4 py-3 font-bold">Checkpoint 11500</th>
                    <th className="px-4 py-3 font-bold">Checkpoint 11910</th>
                  </tr>
                </thead>
                <tbody>
                  {chrfScores.map((row, i) => {
                    const aBest = toNum(row.a) >= toNum(row.b)
                    return (
                      <tr
                        key={row.dir}
                        className="border-t border-sky-300/15 transition-colors hover:bg-sky-300/10"
                      >
                        <td className="px-4 py-3 font-bold text-white">{row.dir}</td>
                        <td className="px-4 py-3">
                          <Score value={row.a} best={aBest} delay={0.4 + i * 0.1} />
                        </td>
                        <td className="px-4 py-3">
                          <Score value={row.b} best={!aBest} delay={0.5 + i * 0.1} />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-sky-200">En vert : le meilleur score de chaque direction.</p>
          </div>
        }
      >
        <p>Le gourmantché est une langue quasiment absente des ressources numériques.</p>
        <p>
          J’ai conçu une chaîne de traitement qui extrait et organise le texte de deux PDF de formats différents (un
          dictionnaire et le Nouveau Testament), puis entraîné un premier modèle de traduction, intégré à une chaîne
          parole vers parole.
        </p>
      </ExperienceCard>

      {/* ---------- Technocolabs ---------- */}
      <ExperienceCard
        index={1}
        reverse
        role="Stagiaire Data Scientist"
        company="Technocolabs Softwares"
        country="Inde"
        meta={["Stage à distance de 80 jours", "Équipe internationale", "Méthode Agile"]}
        image="/ExperienceProfessionel/startuppredict.jpeg"
        imageAlt="Projet de prédiction du devenir d’une startup"
        results={
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="91,5 %" label="d’exactitude" />
              <Stat value="0,90" label="de F1 pondéré" />
              <Stat value="196553" label="observations" />
            </div>
            <p className="text-base leading-relaxed text-slate-100">
              Modèle final à 91,5 % d’exactitude et 0,90 de F1 pondéré, déployé sous forme d’API et d’application web.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-sky-200">Devenirs prédits :</span>
              <Chip>En activité</Chip>
              <Chip>Introduction en bourse</Chip>
              <Chip>Rachat</Chip>
              <Chip>Fermeture</Chip>
            </div>
          </div>
        }
      >
        <p>
          <strong className="text-sky-200">Objectif :</strong> prédire le devenir d’une startup (en activité,
          introduction en bourse, rachat ou fermeture) à partir de 196553 observations très déséquilibrées.
        </p>
        <p>
          J’ai exploré les données, traité les valeurs manquantes et le déséquilibre des classes, puis comparé plusieurs
          modèles.
        </p>
      </ExperienceCard>

      {/* ---------- Projet de compétition : détection de fraude ---------- */}
      <ExperienceCard
        index={2}
        label="Projet de compétition"
        role="Détection de Fraude Transactionnelle"
        company="Pipeline de Stacking Multi-Niveaux"
        country="2e place · Data Tour · Tchad"
        meta={["Stacking multi-niveaux", "Optuna", "Drop Column Importance", "1,29 M de lignes"]}
        image="/ExperienceProfessionel/frauedetection.jpeg"
        imageAlt="Architecture du pipeline de stacking pour la détection de fraude"
        results={
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="2e place" label="Compétition Data Tour, pour le Tchad" />
              <Stat value={"1\u00a0290\u00a0081"} label="lignes d’entraînement" />
              <Stat value="10,04 %" label="de transactions frauduleuses" />
            </div>

            <ClassBar />

            <div>
              <h6 className="mb-3 text-base font-bold text-white">Résultats clés</h6>
              <DataTable
                caption="Synthèse comparative des approches"
                headers={["Approche", "PR-AUC (validation)", "Remarque"]}
                rows={fraudSummary}
              />
            </div>

            {/* Détail replié par défaut : seul l’essentiel est visible */}
            <details className="group rounded-2xl border border-sky-300/30 bg-[#0a1238] p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-base font-bold text-sky-200 [&::-webkit-details-marker]:hidden">
                Voir le détail complet (dimensions, pipelines A et B)
                <span className="ml-3 inline-block text-2xl leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>

              <div className="mt-6 space-y-8">
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h6 className="mb-3 text-base font-bold text-white">Dimensions du problème</h6>
                    <DataTable caption="Dimensions du problème" headers={["Élément", "Valeur"]} rows={fraudDimensions} />
                  </div>
                  <div>
                    <h6 className="mb-3 text-base font-bold text-white">Répartition des classes</h6>
                    <DataTable
                      caption="Répartition des classes"
                      headers={["Classe", "Effectif", "Proportion"]}
                      rows={fraudClasses}
                    />
                  </div>
                </div>

                <div>
                  <h6 className="mb-3 text-base font-bold text-white">Résultats — Pipeline A</h6>
                  <DataTable
                    caption="Résultats du pipeline A"
                    headers={["Étage", "PR-AUC", "Seuil F1", "F1"]}
                    rows={pipelineA}
                  />
                </div>

                <div>
                  <h6 className="mb-3 text-base font-bold text-white">Résultats — Pipeline B</h6>
                  <DataTable
                    caption="Résultats du pipeline B"
                    headers={["Étape", "Score"]}
                    rows={pipelineB}
                    highlightLast
                  />
                </div>
              </div>
            </details>
          </div>
        }
      >
        <p>
          Solution de Machine Learning pour la détection de transactions frauduleuses sur un dataset transactionnel à
          grande échelle (1,29M lignes), combinant une ingénierie de variables comportementales approfondie, une
          sélection rigoureuse des features par Drop Column Importance, une optimisation d’hyperparamètres via Optuna, et
          deux architectures de stacking complémentaires (cascade séquentielle et stacking Out-of-Fold) fusionnées par
          ensembling.
        </p>
        <p>
          <strong className="text-sky-200">Compétition Data Tour :</strong> deuxième place pour le compte du Tchad.
        </p>
      </ExperienceCard>
    </div>
  )
}

function FormationSection() {
  return (
    <div className="space-y-8">
      <SectionTitle>Parcours académique</SectionTitle>

      <p className="text-base leading-relaxed text-slate-100 md:text-lg">
        Ayant obtenu un baccalauréat scientifique (série D) et passionné par les sciences et leurs applications, je me
        suis d’abord inscrit à l’université de Maroua au Cameroun en Mathématiques Appliquées, où j’ai brillamment
        terminé ma première année. À la fin de cette année, j’ai reçu une bourse d’étude et j’ai quitté les
        mathématiques pour poursuivre les sciences de l’ingénieur à l’École Nationale Supérieure d’Arts et Métiers de
        Meknès (ENSAM) au Maroc.
        <br />
        <br />
        Actuellement, je poursuis mes études d’ingénierie au Maroc grâce à une bourse d’excellence dans le cadre d’une
        coopération entre le Tchad et le Maroc.
        <br />
        <br />
        Ainsi, voici mes diplômes et formations :
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {diplomas.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
            className={`rounded-2xl border bg-[#0a1238] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(56,189,248,.2)] ${d.card}`}
          >
            <h4 className={`text-lg font-bold ${d.text}`}>{d.title}</h4>
            <p className="mt-2 text-base font-semibold text-white">{d.period}</p>
            <p className="mt-1 text-base text-slate-100">{d.place}</p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border border-sky-300/30 bg-[#0a1238] p-5">
        <p className="mb-4 text-base text-white">
          Vous pouvez également consulter mes certificats de formation obtenus au fil de mon parcours :
        </p>
        <Link
          href="/certificat"
          className="inline-flex items-center rounded-xl bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400 px-6 py-3 font-bold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,.6)]"
        >
          Voir mes certificats
        </Link>
      </div>
    </div>
  )
}

function SkillsSection() {
  return (
    <div className="space-y-8">
      <SectionTitle>Mes compétences techniques</SectionTitle>

      <div className="space-y-6 text-base leading-relaxed text-slate-100 md:text-lg">

  <p>
    Élève ingénieur en 5ème année à l’ENSAM Meknès, spécialité
    Intelligence Artificielle et Technologies des Données – Systèmes Industriels,
    je développe des compétences à l’intersection de l’intelligence artificielle,
    de la science des données, du développement logiciel et de l’ingénierie industrielle.
  </p>

  <section>
    <h3 className="mb-2 text-xl font-bold text-cyan-400">1. Intelligence Artificielle (IA)</h3>
    <p>
      Développement de modèles de Machine Learning et Deep Learning avec
      PyTorch, TensorFlow et Scikit-learn. Expérimentation avec les algorithmes
      d’optimisation évolutionnaire (algorithmes génétiques, recuit simulé,
      évolution différentielle), le Reinforcement Learning et les systèmes multi-agents.
      Je travaille également sur les modèles de vision par ordinateur pour la
      détection, la classification et l’identification des défauts, ainsi que sur
      les LLM, le RAG et le fine-tuning avec des approches comme QLoRA et PEFT.
    </p>
  </section>

  <section>
    <h3 className="mb-2 text-xl font-bold text-cyan-400">2. Data Science & Data Engineering</h3>
    <p>
      Prétraitement, exploration, analyse et visualisation des données avec
      Pandas, NumPy, Matplotlib, Seaborn et WEKA. Préparation des données,
      construction de pipelines de Machine Learning et évaluation des modèles
      avec Cross-Validation, Grid Search et Optuna. Familiarité avec les
      environnements GPU et Microsoft Azure.
    </p>
  </section>

  <section>
    <h3 className="mb-2 text-xl font-bold text-cyan-400">3. Développement logiciel & Full-Stack</h3>
    <p>
      Développement d'applications avec Python et Java, création d'API avec
      FastAPI et intégration de modèles d'IA dans des applications réelles.
      Développement web avec HTML, CSS, JavaScript, React et Next.js.
    </p>
  </section>

  <section>
    <h3 className="mb-2 text-xl font-bold text-cyan-400">4. Industrie 4.0 & Génie industriel</h3>
    <p>
      Compréhension des processus industriels, de la fabrication, de la gestion
      des stocks, de la maintenance et du contrôle qualité. Connaissances en Lean
      Manufacturing et Six Sigma, notamment DMAIC et l'identification des
      gaspillages Muda, Muri et Mura. Utilisation de Node-RED pour simuler des
      données de capteurs, construire des flux de données et expérimenter des
      systèmes de supervision industrielle et de maintenance prédictive.
    </p>
  </section>

  <section>
    <h3 className="mb-2 text-xl font-bold text-cyan-400">5. Recherche opérationnelle & Optimisation</h3>
    <p>
      Modélisation mathématique, programmation linéaire, méthode du simplexe,
      problèmes de flot maximal et optimisation combinatoire. Application de
      ces méthodes aux problématiques de logistique, de gestion des ressources,
      de planification et d'ordonnancement.
    </p>
  </section>

</div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
        {/* Liste sous forme de pastilles */}
        <ul className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.04 }}
              className="cursor-default rounded-full border-2 border-sky-300/50 bg-[#0a1238] px-4 py-2 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-gradient-to-r hover:from-sky-300 hover:to-emerald-300 hover:text-slate-950"
            >
              {s}
            </motion.li>
          ))}
        </ul>

        {/* Logos */}
        <div className="mx-auto grid grid-cols-4 gap-4 rounded-2xl border border-sky-300/30 bg-[#0a1238] p-5 shadow-[0_0_40px_rgba(56,189,248,.12)]">
          {skillIcons.map(({ src, name }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.04 }}
              className="group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-xl bg-slate-100 shadow transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_0_25px_rgba(56,189,248,.6)] sm:h-20 sm:w-20"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={name} loading="lazy" className="max-h-10 max-w-10 object-contain sm:max-h-14 sm:max-w-14" />
              <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md border border-sky-300/40 bg-[#050a1f] px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <div className="space-y-8">
      <SectionTitle>Profil</SectionTitle>

      <div className="space-y-4 text-base leading-relaxed text-white md:text-lg">
        <p>
          Étudiant en 5<sup>e</sup> année du cycle Ingénieur d’État en Intelligence Artificielle et Data Technologie,
          avec une solide formation en sciences de l’ingénieur. Je suis passionné par l’intégration de l’IA dans
          l’industrie et d’autres secteurs connexes, où je conçois des solutions intelligentes pour optimiser les
          processus et automatiser les décisions.
        </p>
        <p>
          J’interviens notamment dans la résolution de problèmes logistiques à travers des techniques de recherche
          opérationnelle (comme le flot maximum) et la modélisation mathématique de systèmes complexes. Grâce à mes
          compétences avancées en mathématiques appliquées, je maîtrise les méthodes numériques permettant de résoudre
          des problèmes nécessitant une approximation ou une optimisation poussée.
        </p>
        <p>
          Par ailleurs, tout bon étudiant de l’ENSAM est aussi un ingénieur industriel complet : je possède des
          connaissances approfondies en mécanique, électronique, fabrication additive, et bien d’autres disciplines de
          l’ingénierie que l’on ne saurait toutes citer ici. Je m’implique également dans le développement informatique,
          notamment web, afin de proposer des solutions techniques robustes et polyvalentes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {infos.map(([label, value], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
            className="rounded-2xl border border-sky-300/30 bg-[#0a1238] p-4 transition-colors hover:border-sky-300"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">{label}</p>
            <p className="mt-1 text-base font-semibold text-white">{value}</p>
          </motion.div>
        ))}

        <div className="rounded-2xl border border-sky-300/30 bg-[#0a1238] p-4 transition-colors hover:border-sky-300">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Email</p>
          <a
            href="mailto:hinimdoumorsia@gmail.com"
            className="mt-1 block break-all text-base font-semibold text-white underline decoration-sky-300/60 underline-offset-4 hover:text-sky-200"
          >
            hinimdoumorsia@gmail.com
          </a>
        </div>

        <div className="rounded-2xl border border-emerald-300/50 bg-emerald-400/10 p-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
            Collaboration / Stage / Travail en ligne
          </p>
          <p className="mt-1 flex items-center gap-2 text-base font-bold text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Disponible
          </p>
        </div>
      </div>
    </div>
  )
}

const sections = [
  { id: "experience", label: "Expérience", Component: ExperienceSection },
  { id: "formation", label: "Formation", Component: FormationSection },
  { id: "competences", label: "Compétences", Component: SkillsSection },
  { id: "apropos", label: "À propos", Component: AboutSection },
]

/* =====================================================================
   Page
   ===================================================================== */

export default function PageCompetences() {
  const [activeSection, setActiveSection] = useState("experience")
  const Active = sections.find((s) => s.id === activeSection)?.Component ?? ExperienceSection

  return (
    <>
      <Header />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#050a1f] px-4 py-14 text-white">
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
        <span className="pointer-events-none absolute left-[8%] top-[10%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
        <span className="pointer-events-none absolute right-[12%] top-[16%] -z-10 h-1 w-1 animate-pulse rounded-full bg-emerald-300 [animation-delay:1s]" />
        <span className="pointer-events-none absolute bottom-[24%] left-[16%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-200 [animation-delay:2s]" />

        <div className="container mx-auto">
          {/* ====== Titre ====== */}
          <div className="mb-10 text-center animate-in fade-in slide-in-from-top-6 duration-700 fill-mode-both">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Mon parcours
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Parcours &{" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                compétences
              </span>
            </h1>
            <span className="mx-auto mt-4 block h-1 w-28 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 animate-in zoom-in-0 duration-1000 delay-500 fill-mode-both" />
          </div>

          <div className="flex flex-col items-start gap-8 md:flex-row">
            {/* ====== Menu des onglets ====== */}
            <nav className="w-full md:sticky md:top-24 md:w-52 md:shrink-0" aria-label="Sections">
              <ul className="flex gap-3 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
                {sections.map(({ id, label }) => {
                  const active = activeSection === id
                  return (
                    <li key={id} className="md:w-full">
                      <button
                        type="button"
                        onClick={() => setActiveSection(id)}
                        aria-current={active ? "true" : undefined}
                        className={`w-full cursor-pointer whitespace-nowrap rounded-xl border-2 px-5 py-3 text-left text-base font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                          active
                            ? "border-sky-300 bg-sky-300 text-slate-950 shadow-[0_0_22px_rgba(56,189,248,.55)] md:translate-x-2"
                            : "border-sky-300/60 bg-[#0a1238] text-white hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-gradient-to-r hover:from-sky-300 hover:to-emerald-300 hover:text-slate-950 md:hover:translate-x-1 md:hover:translate-y-0"
                        }`}
                      >
                        {label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* ====== Contenu animé ====== */}
            <AnimatePresence mode="wait">
              <motion.section
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="min-w-0 flex-1 rounded-3xl border border-sky-300/40 bg-gradient-to-br from-[#0a1238] to-[#060b24] p-5 shadow-[0_0_50px_rgba(56,189,248,.15)] sm:p-8"
              >
                <Active />
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}