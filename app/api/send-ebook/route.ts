import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { ebookContent } from "@/lib/ebook-content"

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json()

    // Validation
    if (!email || !name) {
      return NextResponse.json(
        { error: "Email et nom requis" },
        { status: 400 }
      )
    }

    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Format d'email invalide" },
        { status: 400 }
      )
    }

    // Vérifier que les variables d'environnement sont configurées
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error("Variables d'environnement SMTP manquantes")
      return NextResponse.json(
        { error: "Configuration du serveur incomplète. Veuillez configurer les variables d'environnement SMTP." },
        { status: 500 }
      )
    }

    // Configuration du transporteur SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465", // true pour le port 465, false pour les autres
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Vérifier la connexion SMTP
    try {
      await transporter.verify()
    } catch (verifyError) {
      console.error("Erreur de vérification SMTP:", verifyError)
      return NextResponse.json(
        { error: "Impossible de se connecter au serveur SMTP. Vérifiez vos identifiants." },
        { status: 500 }
      )
    }

    // Préparer l'email
    const mailOptions = {
      from: {
        name: process.env.SMTP_FROM_NAME || "Formation IA Développeur",
        address: process.env.SMTP_FROM || process.env.SMTP_USER,
      },
      to: email,
      subject: "Votre Ebook Gratuit : Les 10 Concepts IA pour Développeurs",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0;">Bienvenue ${name} !</h1>
            <p style="font-size: 1.1em; margin-top: 10px;">Voici votre ebook gratuit</p>
          </div>

          <div style="background: white; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
            <p style="font-size: 1.1em; color: #333;">
              Merci pour votre intérêt dans notre formation IA ! 🚀
            </p>

            <p style="color: #666; line-height: 1.6;">
              Vous trouverez ci-dessous votre guide complet <strong>"Les 10 Concepts IA que tout Développeur doit connaître"</strong>.
            </p>

            <p style="color: #666; line-height: 1.6;">
              Cet ebook vous donnera les fondations essentielles pour commencer à intégrer l'IA dans vos projets de développement.
            </p>

            <div style="margin: 30px 0; padding: 20px; background: #f8f9fa; border-left: 4px solid #667eea; border-radius: 5px;">
              <p style="margin: 0; color: #333;">
                <strong>📚 Ce que vous allez découvrir :</strong>
              </p>
              <ul style="color: #666; line-height: 1.8; margin-top: 10px;">
                <li>Machine Learning vs Deep Learning</li>
                <li>Natural Language Processing (NLP)</li>
                <li>Computer Vision</li>
                <li>Réseaux de Neurones</li>
                <li>Transfer Learning</li>
                <li>Et 5 autres concepts essentiels !</li>
              </ul>
            </div>

            ${ebookContent}

            <div style="margin-top: 30px; padding: 20px; background: #667eea; color: white; border-radius: 8px; text-align: center;">
              <h3 style="margin-top: 0;">Envie d'aller plus loin ?</h3>
              <p style="margin: 15px 0;">
                Découvrez notre formation complète avec des projets pratiques, du mentorat, et une communauté de développeurs passionnés par l'IA.
              </p>
              <a href="#" style="display: inline-block; margin-top: 15px; padding: 12px 30px; background: white; color: #667eea; text-decoration: none; border-radius: 5px; font-weight: bold;">
                En savoir plus sur la formation
              </a>
            </div>
          </div>

          <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; border: 1px solid #e0e0e0; border-top: none;">
            <p style="color: #999; font-size: 0.9em; margin: 0;">
              © 2025 Formation IA Développeur - Tous droits réservés
            </p>
            <p style="color: #999; font-size: 0.8em; margin-top: 10px;">
              Vous recevez cet email car vous avez demandé notre ebook gratuit.
            </p>
          </div>
        </div>
      `,
      text: `
Bienvenue ${name} !

Merci pour votre intérêt dans notre formation IA !

Vous trouverez ci-dessous votre guide complet "Les 10 Concepts IA que tout Développeur doit connaître".

Cet ebook vous donnera les fondations essentielles pour commencer à intégrer l'IA dans vos projets de développement.

Ce que vous allez découvrir :
- Machine Learning vs Deep Learning
- Natural Language Processing (NLP)
- Computer Vision
- Réseaux de Neurones
- Transfer Learning
- Et 5 autres concepts essentiels !

Pour lire l'ebook dans sa version complète avec mise en forme, veuillez consulter la version HTML de cet email.

---

Envie d'aller plus loin ?
Découvrez notre formation complète avec des projets pratiques, du mentorat, et une communauté de développeurs passionnés par l'IA.

© 2025 Formation IA Développeur - Tous droits réservés
      `,
    }

    // Envoyer l'email
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: "Email envoyé avec succès" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email:", error)
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de l'email. Veuillez réessayer plus tard." },
      { status: 500 }
    )
  }
}
