import { Link } from 'react-router-dom'

export function LandingPage() {
  return (
    <div className="w-full max-w-5xl">
      <div className="mb-10">
        <img
          src="/stefdev-logo.png"
          alt="stefdev"
          className="h-14 w-auto mb-6 object-contain object-left"
        />
        <h1 className="text-4xl font-bold text-stef-900 mb-4">
          Dobrodošli u onboarding
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-4">
          Interna akademija <strong className="text-stef-800">stefdev</strong> — ovde naučiš
          kako radimo: od ideje i research-a do specifikacije, implementacije sa AI,
          PR review-a i analytics-a.
        </p>
        <p className="text-slate-500">
          Prođi zajedničke osnove, zatim svoj track. Na kraju svake lekcije ima
          opcionu proveru znanja — nije obavezna.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <Link
          to="/marketing/role-overview"
          className="group block p-6 rounded-xl border border-stef-200 bg-white hover:border-stef-400 hover:shadow-md transition-all shadow-sm"
        >
          <span className="text-2xl mb-3 block">🎯</span>
          <h2 className="text-xl font-bold text-stef-800 group-hover:text-stef-600 mb-2">
            Marketing & Product
          </h2>
          <p className="text-slate-500 text-sm">
            Research, konkurencija, product spec, outreach, analytics, AI za
            istraživanje tržišta.
          </p>
        </Link>

        <Link
          to="/developer/role-overview"
          className="group block p-6 rounded-xl border border-stef-200 bg-white hover:border-stef-400 hover:shadow-md transition-all shadow-sm"
        >
          <span className="text-2xl mb-3 block">💻</span>
          <h2 className="text-xl font-bold text-stef-800 group-hover:text-stef-600 mb-2">
            Developer
          </h2>
          <p className="text-slate-500 text-sm">
            Web, Node/Express, Symfony, React, baze, Git, security, MVC
            arhitektura, Cursor AI workflow.
          </p>
        </Link>
      </div>

      <div className="rounded-xl border border-stef-200 p-6 bg-white shadow-sm">
        <h3 className="font-semibold text-stef-800 mb-3">Preporučen redosled</h3>
        <ol className="text-slate-600 text-sm space-y-2 list-decimal list-inside">
          <li>
            <Link to="/how-we-work" className="text-stef-600 hover:text-stef-500 font-medium">
              Kako radimo
            </Link>
            — ceo workflow kompanije
          </li>
          <li>
            <Link to="/shared/welcome" className="text-stef-600 hover:text-stef-500 font-medium">
              Zajedničke osnove
            </Link>
            — Mac, Slack, Linear, Git, Cursor, AI
          </li>
          <li>Izaberi svoj track i prati lekcije redom</li>
        </ol>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <a
          href="https://cursor.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stef-600 hover:text-stef-500"
        >
          Cursor ↗
        </a>
        <a
          href="https://linear.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stef-600 hover:text-stef-500"
        >
          Linear ↗
        </a>
        <a
          href="https://slack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stef-600 hover:text-stef-500"
        >
          Slack ↗
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stef-600 hover:text-stef-500"
        >
          GitHub ↗
        </a>
      </div>
    </div>
  )
}
