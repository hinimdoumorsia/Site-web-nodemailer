import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Nodemailer a besoin de Node.js (pas du runtime "edge")
export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Supprime les retours à la ligne (évite l'injection d'en-têtes dans le sujet de l'email)
const oneLine = (str: string) => str.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const { name, email, message } = (body ?? {}) as Record<string, unknown>;

    // ---------- Validation ----------
    if (
      typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof message !== "string" || !message.trim()
    ) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const cleanName = oneLine(name);
    const cleanEmail = oneLine(email);
    const cleanMessage = message.trim();

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
    }
    if (cleanName.length > 100 || cleanEmail.length > 200 || cleanMessage.length > 5000) {
      return NextResponse.json({ error: "Un des champs est trop long." }, { status: 400 });
    }

    // ---------- Configuration ----------
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS?.replace(/\s+/g, ""); // enlève les espaces du mot de passe d'application

    if (!user || !pass) {
      console.error("[contact] SMTP_USER / SMTP_PASS manquants dans .env.local");
      return NextResponse.json(
        { error: "Le service d'envoi n'est pas configuré." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    // ---------- 1) Message reçu par toi (obligatoire) ----------
    await transporter.sendMail({
      from: user,
      replyTo: cleanEmail,
      to: user,
      subject: `Message de ${cleanName}`,
      text: `Nom : ${cleanName}\nEmail : ${cleanEmail}\n\n${cleanMessage}`,
    });

    // ---------- 2) Confirmation au visiteur (facultative) ----------
    // Si elle échoue (adresse inexistante...), ton message a quand même été reçu :
    // on ne renvoie donc pas d'erreur au visiteur.
    try {
      await transporter.sendMail({
        from: user,
        to: cleanEmail,
        subject: "Confirmation de réception",
        text: `Bonjour ${cleanName},\n\nMerci pour votre message ! Je vous répondrai dès que possible.\n\nVotre message :\n"${cleanMessage}"\n\nBien à vous,\nMorsia`,
      });
    } catch (confirmErr) {
      console.warn("[contact] Confirmation non envoyée :", confirmErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Erreur d'envoi email :", err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}