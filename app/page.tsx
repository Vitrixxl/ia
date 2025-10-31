import { EbookForm } from "@/components/ebook-form"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Maîtrisez l&apos;IA en tant que Développeur
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Transformez votre carrière avec notre formation complète sur l&apos;Intelligence Artificielle
            conçue spécialement pour les développeurs modernes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-zinc-700 dark:text-zinc-300">100% Pratique</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Certificat Inclus</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Support 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-zinc-900 dark:text-zinc-50">
          Ce que vous allez apprendre
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50">Machine Learning</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Maîtrisez les algorithmes de ML, de la régression linéaire aux réseaux de neurones profonds.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50">APIs IA</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Intégrez OpenAI, Anthropic Claude, et autres APIs d&apos;IA dans vos applications.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-lg">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50">Projets Réels</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Construisez des chatbots, systèmes de recommandation, et applications d&apos;IA production-ready.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16 bg-white dark:bg-zinc-800 my-16 rounded-lg shadow-lg max-w-5xl">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">5000+</div>
            <div className="text-zinc-600 dark:text-zinc-400">Développeurs formés</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">50h</div>
            <div className="text-zinc-600 dark:text-zinc-400">De contenu vidéo</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">4.9/5</div>
            <div className="text-zinc-600 dark:text-zinc-400">Note moyenne</div>
          </div>
        </div>
      </section>

      {/* CTA Section with Form */}
      <section className="container mx-auto px-4 py-16 mb-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
            Commencez Gratuitement Aujourd&apos;hui
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Téléchargez notre ebook gratuit &quot;Les 10 Concepts IA que tout Développeur doit connaître&quot;
            et découvrez comment l&apos;IA peut transformer votre code.
          </p>
          <EbookForm />
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            Pas de spam. Désinscription possible à tout moment.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="container mx-auto px-4 text-center text-zinc-600 dark:text-zinc-400">
          <p>© 2025 Formation IA Développeur. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
