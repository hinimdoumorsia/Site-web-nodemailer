"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Eye, EyeOff, Lock, LockOpen } from "lucide-react"

export default function PasswordProtect({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [checked, setChecked] = useState(false) // évite d'afficher le formulaire une fraction de seconde
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [shake, setShake] = useState(false)
  const [unlocking, setUnlocking] = useState(false)

  const VALID_PASSWORD = "hinimdoumorsiaguitdamensammeknes"

  // Session déjà ouverte ?
  useEffect(() => {
    try {
      if (sessionStorage.getItem("projectsAuth") === "true") {
        setIsAuthenticated(true)
      }
    } catch {
      /* sessionStorage indisponible */
    }
    setChecked(true)
  }, [])

  // Petite animation de déverrouillage avant d'afficher les projets
  useEffect(() => {
    if (!unlocking) return
    const t = setTimeout(() => setIsAuthenticated(true), 1100)
    return () => clearTimeout(t)
  }, [unlocking])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (unlocking) return

    if (password === VALID_PASSWORD) {
      try {
        sessionStorage.setItem("projectsAuth", "true")
      } catch {
        /* ignoré */
      }
      setError("")
      setUnlocking(true)
    } else {
      setError("Mot de passe incorrect")
      setPassword("")
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  // ----- Accès accordé : les projets apparaissent en fondu -----
  if (isAuthenticated) {
    return <div className="animate-in fade-in duration-700">{children}</div>
  }

  // ----- Avant la lecture de sessionStorage : fond uni (pas de clignotement) -----
  if (!checked) {
    return <div className="min-h-screen bg-[#050a1f]" />
  }

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#050a1f] px-4 py-10 text-white">
      {/* Animation de secousse (mot de passe faux) */}
      <style>{`
        @keyframes ps-shake {
          10%, 90% { transform: translateX(-2px) }
          20%, 80% { transform: translateX(4px) }
          30%, 50%, 70% { transform: translateX(-7px) }
          40%, 60% { transform: translateX(7px) }
        }
        .ps-shake { animation: ps-shake .5s ease-in-out }
      `}</style>

      {/* ====== Arrière-plan (mêmes couleurs que le reste du site) ====== */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(96,165,250,.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 animate-pulse rounded-full bg-emerald-500/15 blur-3xl [animation-delay:1.5s]" />
      <span className="pointer-events-none absolute left-[10%] top-[18%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
      <span className="pointer-events-none absolute right-[14%] top-[24%] -z-10 h-1 w-1 animate-pulse rounded-full bg-emerald-300 [animation-delay:1s]" />
      <span className="pointer-events-none absolute bottom-[22%] left-[22%] -z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-sky-200 [animation-delay:2s]" />
      <span className="pointer-events-none absolute bottom-[30%] right-[26%] -z-10 h-1 w-1 animate-pulse rounded-full bg-emerald-300 [animation-delay:0.5s]" />

      {/* ====== Carte avec bordure dégradée qui tourne ====== */}
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 slide-in-from-bottom-8 duration-700 fill-mode-both">
        <div className={shake ? "ps-shake" : ""}>
          <div className="relative overflow-hidden rounded-3xl p-[2px] shadow-[0_0_60px_rgba(56,189,248,.2)]">
            <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,#38bdf8,#34d399,transparent_55%,#38bdf8)]" />

            <div className="relative rounded-[22px] bg-gradient-to-br from-[#0a1238] to-[#060b24] p-8 sm:p-10">
              {/* Icône cadenas avec anneaux animés */}
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                <span
                  className={`absolute inset-0 animate-pulse rounded-full blur-xl ${
                    unlocking ? "bg-emerald-400/50" : "bg-sky-400/40"
                  }`}
                />
                <span
                  className={`absolute -inset-2 animate-spin-reverse rounded-full border-2 border-dashed ${
                    unlocking ? "border-emerald-300/60" : "border-sky-300/50"
                  }`}
                />
                <span
                  className={`relative flex h-20 w-20 items-center justify-center rounded-full shadow-lg transition-colors duration-500 ${
                    unlocking
                      ? "bg-gradient-to-br from-emerald-400 to-green-500 text-slate-950"
                      : "bg-gradient-to-br from-sky-400 to-emerald-400 text-slate-950"
                  }`}
                >
                  {unlocking ? (
                    <LockOpen key="open" className="h-9 w-9 animate-in zoom-in-50 spin-in-12 duration-500" />
                  ) : (
                    <Lock key="closed" className="h-9 w-9" />
                  )}
                </span>
              </div>

              <h1 className="text-center text-3xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                  Accès protégé
                </span>
              </h1>
              <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />

              <p className="mb-8 mt-4 text-center text-base text-slate-100">
                {unlocking
                  ? "Accès autorisé ✓ Chargement des projets…"
                  : "Veuillez entrer le mot de passe pour accéder aux projets"}
              </p>

              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de passe"
                    autoFocus
                    autoComplete="off"
                    disabled={unlocking}
                    aria-label="Mot de passe"
                    className="h-12 w-full rounded-xl border border-sky-300/40 bg-[#0a1238] px-4 pr-12 text-base text-white caret-sky-300 outline-none transition-all duration-300 placeholder:text-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40 focus:shadow-[0_0_20px_rgba(56,189,248,0.25)] disabled:opacity-60 [&:-webkit-autofill]:[-webkit-text-fill-color:#fff] [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#0a1238]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-100 transition hover:bg-sky-300/20 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="animate-in fade-in slide-in-from-top-2 duration-300 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-center text-sm font-semibold text-red-300"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={unlocking}
                  className="group/btn relative flex h-12 items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400 text-base font-bold text-slate-950 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(56,189,248,.6)] active:scale-[0.98] disabled:opacity-80"
                >
                  {unlocking ? "Accès autorisé" : "Accéder aux projets"}
                  {!unlocking && (
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm font-medium text-sky-200">
                Espace projet personnel
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}