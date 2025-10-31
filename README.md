# Landing Page Formation IA pour Développeurs

Une application Next.js simple pour promouvoir une formation IA avec envoi automatique d'ebook par email.

## Fonctionnalités

- Landing page moderne et responsive avec shadcn/ui
- Formulaire de capture d'emails
- Envoi automatique d'ebook par email via SMTP
- Ebook HTML intégré "Les 10 Concepts IA que tout Développeur doit connaître"

## Technologies

- **Next.js 15** avec App Router
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** pour les composants UI
- **Nodemailer** pour l'envoi d'emails SMTP

## Installation

1. Installer les dépendances :

```bash
npm install
```

2. Configurer les variables d'environnement :

Éditez le fichier `.env.local` et remplissez vos identifiants SMTP :

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASSWORD=votre-mot-de-passe-application
SMTP_FROM=votre-email@gmail.com
SMTP_FROM_NAME=Formation IA Développeur
```

### Configuration SMTP avec Gmail

1. Activez la validation en 2 étapes sur votre compte Google
2. Générez un "Mot de passe d'application" : https://myaccount.google.com/apppasswords
3. Utilisez ce mot de passe d'application dans `SMTP_PASSWORD`

### Autres fournisseurs SMTP

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=votre-api-key-sendgrid
```

**Mailgun:**
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
```

## Lancement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Structure du Projet

```
landing-ia/
├── app/
│   ├── api/
│   │   └── send-ebook/
│   │       └── route.ts          # API route pour l'envoi d'email
│   ├── page.tsx                  # Landing page principale
│   └── globals.css               # Styles globaux
├── components/
│   ├── ui/                       # Composants shadcn/ui
│   └── ebook-form.tsx            # Formulaire d'inscription
├── lib/
│   ├── utils.ts                  # Utilitaires
│   └── ebook-content.ts          # Contenu HTML de l'ebook
├── .env.local                    # Variables d'environnement (à configurer)
└── .env.example                  # Exemple de configuration
```

## Utilisation

1. L'utilisateur remplit le formulaire avec son nom et email
2. Le formulaire envoie une requête POST à `/api/send-ebook`
3. L'API valide les données et se connecte au serveur SMTP
4. Un email contenant l'ebook HTML est envoyé à l'utilisateur
5. L'utilisateur reçoit un message de confirmation

## Personnalisation

### Modifier le contenu de l'ebook

Éditez le fichier `lib/ebook-content.ts` pour personnaliser le contenu de l'ebook.

### Modifier la landing page

Éditez `app/page.tsx` pour personnaliser le design et le contenu de la landing page.

### Ajouter des composants shadcn/ui

```bash
npx shadcn@latest add [nom-du-composant]
```

## Build Production

```bash
npm run build
npm start
```

## Déploiement

Cette application peut être déployée sur :

- **Vercel** (recommandé) : https://vercel.com
- **Netlify**
- **Railway**
- **Render**

N'oubliez pas de configurer les variables d'environnement SMTP dans votre plateforme de déploiement.

## Sécurité

- Les variables d'environnement sensibles (mots de passe SMTP) sont dans `.env.local` qui n'est pas commité
- Validation des emails côté serveur
- Protection contre les injections avec nodemailer
- Rate limiting recommandé en production (non inclus dans cette version simple)

## Améliorations Possibles

- Ajouter un système de rate limiting
- Intégrer un service d'email transactionnel (SendGrid, Mailgun, AWS SES)
- Ajouter Google Analytics / Plausible pour le tracking
- Créer un vrai PDF pour l'ebook (avec jsPDF ou Puppeteer)
- Ajouter un double opt-in pour confirmer l'email
- Intégrer un CRM (HubSpot, Mailchimp)

## Licence

MIT

---

Créé avec Next.js et shadcn/ui
