"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  User,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// ⚠️ Remplace par tes vrais liens
const LINKEDIN_URL = "https://www.linkedin.com/in/morsia-guitdam-hinimdou-266bb0269/";
const GITHUB_URL = "https://github.com/hinimdoumorsia";

const PHONE = "+212 777789055";
const PHONE_TEL = "+212777789055";   // format pour tel:
const WHATSAPP_NUMBER = "212777789055"; // format wa.me : chiffres uniquement, sans + ni 0 initial
const WHATSAPP_TEXT = "Bonjour, je vous contacte depuis votre portfolio.";
const EMAIL = "hinimdoumorsia@gmail.com";

type Status = "idle" | "sending" | "success" | "error";

type Row = {
  key: string;
  label: string;
  aria: string;
  icon: React.ReactNode;
  bg: string;
  href: string;
  copy?: string;
};

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 3500);
      } else {
        setErrorMsg(data.error || "Une erreur est survenue. Réessayez.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setStatus("error");
    }
  };

  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard indisponible */
    }
  };

  // Style commun des champs
  const fieldClass =
    "h-12 rounded-xl border border-sky-300/40 bg-[#0a1238] px-4 pr-11 text-white placeholder:text-slate-300 transition-all duration-300 focus-visible:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-400/40 focus-visible:shadow-[0_0_20px_rgba(56,189,248,0.25)]";

  const rows: Row[] = [
    {
      key: "phone",
      label: PHONE,
      aria: "Appeler directement",
      icon: <Phone className="h-5 w-5 text-white" />,
      bg: "bg-sky-600",
      href: `tel:${PHONE_TEL}`,
      copy: PHONE,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      aria: "Écrire sur WhatsApp",
      icon: <WhatsappIcon />,
      bg: "bg-[#25D366]",
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`,
    },
    {
      key: "email",
      label: EMAIL,
      aria: "Envoyer un email",
      icon: <Mail className="h-5 w-5 text-white" />,
      bg: "bg-emerald-600",
      href: `mailto:${EMAIL}`,
      copy: EMAIL,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      aria: "Ouvrir LinkedIn",
      icon: <span className="text-lg font-extrabold text-white">in</span>,
      bg: "bg-[#0a66c2]",
      href: LINKEDIN_URL,
    },
    {
      key: "github",
      label: "GitHub",
      aria: "Ouvrir GitHub",
      icon: <GithubIcon />,
      bg: "bg-black",
      href: GITHUB_URL,
    },
  ];

  return (
    <section
      id="contact"
      className="ct-root relative isolate min-h-screen w-full overflow-hidden bg-[#050a1f] px-4 py-16 text-white"
    >
      {/* ====== Keyframes (aucune config Tailwind nécessaire) ====== */}
      <style>{`
        @keyframes ct-fade-up { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:none } }
        @keyframes ct-slide-in { from { opacity:0; transform:translateX(-28px) } to { opacity:1; transform:none } }
        @keyframes ct-float { 0%,100% { transform:translateY(0) rotate(-4deg) } 50% { transform:translateY(-14px) rotate(3deg) } }
        @keyframes ct-spin { to { transform:rotate(360deg) } }
        @keyframes ct-underline { from { transform:scaleX(0) } to { transform:scaleX(1) } }
        @keyframes ct-glow { 0%,100% { box-shadow:0 0 25px rgba(59,130,246,.25) } 50% { box-shadow:0 0 45px rgba(59,130,246,.45) } }
        @keyframes ct-shimmer { from { transform:translateX(-120%) skewX(-20deg) } to { transform:translateX(320%) skewX(-20deg) } }
        @keyframes ct-blob { 0%,100% { transform:translate(0,0) scale(1) } 50% { transform:translate(30px,-20px) scale(1.15) } }
        @keyframes ct-wave { from { transform:translateX(0) } to { transform:translateX(-50%) } }
        @keyframes ct-pop { 0% { transform:scale(0) rotate(-30deg) } 70% { transform:scale(1.25) } 100% { transform:scale(1) } }
        @keyframes ct-fly { 0% { transform:translate(0,0) } 100% { transform:translate(8px,-8px) } }
        @keyframes ct-hand { 0%,60%,100% { transform:rotate(0) } 10%,30% { transform:rotate(16deg) } 20%,40% { transform:rotate(-10deg) } 50% { transform:rotate(8deg) } }
        @keyframes ct-twinkle { 0%,100% { opacity:.2 } 50% { opacity:1 } }

        .ct-fade-up { animation: ct-fade-up .8s cubic-bezier(.22,1,.36,1) both }
        .ct-slide-in { animation: ct-slide-in .7s cubic-bezier(.22,1,.36,1) both }
        .ct-float { animation: ct-float 6s ease-in-out infinite }
        .ct-orbit { animation: ct-spin 10s linear infinite }
        .ct-orbit-rev { animation: ct-spin 16s linear infinite reverse }
        .ct-underline { transform-origin:left; animation: ct-underline .9s .9s cubic-bezier(.22,1,.36,1) both }
        .ct-glow { animation: ct-glow 4s ease-in-out infinite }
        .ct-blob { animation: ct-blob 9s ease-in-out infinite }
        .ct-wave { animation: ct-wave 14s linear infinite }
        .ct-wave-slow { animation: ct-wave 24s linear infinite }
        .ct-pop { animation: ct-pop .5s cubic-bezier(.22,1,.36,1) both }
        .ct-hand { animation: ct-hand 2.5s ease-in-out infinite }
        .ct-twinkle { animation: ct-twinkle 3s ease-in-out infinite }
        .ct-shimmer::after {
          content:""; position:absolute; inset:0; width:35%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);
          animation: ct-shimmer 3.2s ease-in-out infinite;
        }
        .ct-root { background:#050a1f; color-scheme:dark }
        .ct-root input, .ct-root textarea { background-color:#0a1238 !important; color:#ffffff !important; caret-color:#7dd3fc }
        .ct-root input:-webkit-autofill, .ct-root textarea:-webkit-autofill {
          -webkit-box-shadow:0 0 0 1000px #0a1238 inset !important;
          -webkit-text-fill-color:#ffffff !important;
        }
        .ct-btn:hover .ct-plane { animation: ct-fly .35s ease-out forwards }

        @media (prefers-reduced-motion: reduce) {
          .ct-root *, .ct-root *::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; }
        }
      `}</style>

      {/* ====== Fond : grille de points, lueurs, vagues ====== */}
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
      <div className="ct-blob pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
      <div
        className="ct-blob pointer-events-none absolute -right-32 bottom-10 -z-10 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
        style={{ animationDelay: "-4s" }}
      />

      {/* Étoiles */}
      {[
        "left-[8%] top-[14%]",
        "left-[30%] top-[8%]",
        "right-[12%] top-[20%]",
        "right-[28%] bottom-[18%]",
        "left-[18%] bottom-[22%]",
      ].map((pos, i) => (
        <span
          key={i}
          className={`ct-twinkle pointer-events-none absolute -z-10 h-1.5 w-1.5 rounded-full bg-sky-300 ${pos}`}
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}

      {/* Vagues animées en bas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 overflow-hidden">
        <svg
          className="ct-wave absolute bottom-0 h-full w-[200%]"
          viewBox="0 0 2400 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0 90 C200 20 400 160 600 90 S1000 20 1200 90 S1600 160 1800 90 S2200 20 2400 90 V160 H0Z"
            fill="rgba(56,189,248,.30)"
          />
        </svg>
        <svg
          className="ct-wave-slow absolute bottom-0 h-3/4 w-[200%]"
          viewBox="0 0 2400 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100 C300 40 500 150 800 90 S1300 30 1600 100 S2100 150 2400 90 V160 H0Z"
            fill="rgba(16,185,129,.28)"
          />
        </svg>
      </div>

      {/* ====== Contenu ====== */}
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 xl:grid-cols-[13rem_1.1fr_1fr]">
        {/* Enveloppe + "Restons connectés" */}
        <div className="ct-fade-up hidden flex-col items-center gap-10 xl:flex">
          <div className="ct-float relative flex h-40 w-40 items-center justify-center">
            <div className="ct-orbit absolute inset-0 rounded-full border-2 border-sky-400/60 [border-top-color:transparent] shadow-[0_0_25px_rgba(56,189,248,.5)]" />
            <div className="ct-orbit-rev absolute inset-3 rounded-full border border-sky-400/50 [border-bottom-color:transparent]" />
            <div className="flex h-20 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-300 to-sky-500 shadow-[0_10px_40px_rgba(56,189,248,.6)]">
              <Mail className="h-10 w-10 text-[#0a1238]" />
            </div>
          </div>
          <p className="-rotate-6 text-center font-serif text-2xl italic text-sky-200">
            Restons connectés !
            <span className="ct-underline mt-1 block h-0.5 w-full rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />
          </p>
        </div>

        {/* ====== Carte gauche ====== */}
        <div
          className="ct-fade-up ct-glow rounded-3xl border border-sky-300/40 bg-gradient-to-br from-[#0a1238] to-[#060b24] p-8 backdrop-blur-xl"
          style={{ animationDelay: ".15s" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-1.5 text-sm font-semibold text-sky-200">
            <span className="ct-hand inline-block origin-[70%_70%]">
              👋
            </span>
            Salut !
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Bienvenue sur mon{" "}
            <span className="relative inline-block bg-gradient-to-r from-sky-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
              portfolio
              <span className="ct-underline absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />
            </span>{" "}
            <span className="text-emerald-400">!</span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-white">
            Je vous invite à consulter ci-dessous les différents moyens pour me
            contacter. Je reste disponible{" "}
            <strong className="text-white">et motivé</strong> pour collaborer sur
            vos projets. N&apos;hésitez pas à me joindre pour toute opportunité
            ou question. 🚀
          </p>

          <ul className="mt-8 grid max-w-md gap-3">
            {rows.map((r, i) => {
              const external = r.href.startsWith("http");
              const linkProps = external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};

              return (
                <li
                  key={r.key}
                  className="ct-slide-in"
                  style={{ animationDelay: `${0.45 + i * 0.12}s` }}
                >
                  <div className="group flex items-center gap-2 rounded-full border border-sky-300/40 bg-[#0a1238] p-1 pr-3 transition-all duration-300 hover:translate-x-2 hover:border-sky-400/50 hover:bg-[#10205f] hover:shadow-[0_0_25px_rgba(56,189,248,.2)]">
                    {/* Zone principale : lien cliquable */}
                    <a
                      href={r.href}
                      {...linkProps}
                      aria-label={r.aria}
                      className="flex min-w-0 flex-1 items-center gap-4 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${r.bg} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                      >
                        {r.icon}
                      </span>
                      <span className="flex-1 truncate text-base font-semibold text-white">
                        {r.label}
                      </span>
                    </a>

                    {/* Action de droite : copier, ou ouvrir */}
                    {r.copy ? (
                      <button
                        type="button"
                        onClick={() => copy(r.key, r.copy as string)}
                        aria-label={`Copier ${r.label}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-300/10 text-slate-100 transition hover:bg-sky-300/25 hover:text-white"
                      >
                        {copied === r.key ? (
                          <Check className="ct-pop h-4 w-4 text-emerald-300" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    ) : (
                      <a
                        href={r.href}
                        {...linkProps}
                        aria-hidden="true"
                        tabIndex={-1}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-300/10 text-slate-100 transition hover:bg-sky-300/25 hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {copied && (
            <p
              role="status"
              className="ct-fade-up mt-4 text-sm font-medium text-emerald-300"
            >
              Copié dans le presse-papiers ✓
            </p>
          )}
        </div>

        {/* ====== Carte droite : formulaire ====== */}
        <div
          className="ct-fade-up rounded-3xl border border-sky-400/30 bg-gradient-to-br from-[#0c1a52] to-[#070d2e] p-8 shadow-[0_0_50px_rgba(59,130,246,.25)] backdrop-blur-xl"
          style={{ animationDelay: ".3s" }}
        >
          <div className="flex items-center gap-5">
            <div className="ct-float relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-emerald-500 shadow-[0_0_35px_rgba(56,189,248,.55)]">
              <Send className="h-9 w-9 text-slate-950" />
              <span className="ct-orbit absolute -inset-1 rounded-full border border-sky-300/40 [border-top-color:transparent]" />
            </div>
            <div>
              <h3 className="text-3xl font-extrabold sm:text-4xl">
                Contactez-moi
              </h3>
              <p className="mt-2 text-base leading-snug text-slate-100">
                Une question ? Une opportunité ? Un projet ? Écrivez-moi, je vous
                répondrai avec plaisir !
              </p>
              <span className="ct-underline mt-3 block h-0.5 w-32 rounded-full bg-gradient-to-r from-sky-300 to-emerald-400" />
            </div>
          </div>

          <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
            {/* Nom */}
            <div
              className="ct-fade-up grid gap-2"
              style={{ animationDelay: ".55s" }}
            >
              <label
                htmlFor="name"
                className="flex items-center gap-2 text-base font-semibold text-white"
              >
                <User className="h-4 w-4" /> Nom
              </label>
              <div className="relative">
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className={fieldClass}
                />
                <User className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-100" />
              </div>
            </div>

            {/* Email */}
            <div
              className="ct-fade-up grid gap-2"
              style={{ animationDelay: ".7s" }}
            >
              <label
                htmlFor="email"
                className="flex items-center gap-2 text-base font-semibold text-white"
              >
                <Mail className="h-4 w-4" /> Email
              </label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Votre adresse email"
                  className={fieldClass}
                />
                <Mail className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-100" />
              </div>
            </div>

            {/* Message */}
            <div
              className="ct-fade-up grid gap-2"
              style={{ animationDelay: ".85s" }}
            >
              <label
                htmlFor="message"
                className="flex items-center gap-2 text-base font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" /> Message
              </label>
              <Textarea
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Votre message…"
                className="rounded-xl border border-sky-300/40 bg-[#0a1238] px-4 py-3 text-white placeholder:text-slate-300 transition-all duration-300 focus-visible:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-400/40 focus-visible:shadow-[0_0_20px_rgba(56,189,248,0.25)]"
              />
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={status === "sending"}
              className={`ct-btn ct-shimmer ct-fade-up relative flex h-14 items-center justify-center gap-3 overflow-hidden rounded-xl text-base font-bold text-slate-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(56,189,248,.6)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80 ${
                status === "success"
                  ? "bg-gradient-to-r from-emerald-400 to-green-500"
                  : "bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-400"
              }`}
              style={{ animationDelay: "1s" }}
            >
              {status === "sending" && (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Envoi en cours…
                </>
              )}
              {status === "success" && (
                <>
                  <Check className="ct-pop h-5 w-5" /> Message envoyé !
                </>
              )}
              {(status === "idle" || status === "error") && (
                <>
                  <Send className="ct-plane h-5 w-5" /> Envoyer maintenant
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>

            <div aria-live="polite" className="min-h-5">
              {status === "error" && (
                <p className="ct-fade-up text-sm font-medium text-red-300">
                  {errorMsg || "Une erreur est survenue. Réessayez."}
                </p>
              )}
              {status === "success" && (
                <p className="ct-fade-up text-sm font-medium text-emerald-300">
                  Merci ! Je vous répondrai très vite.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}