import { company } from '../data/company'

const quickLinks = [
  { label: 'Konstruktionshandlingar', href: '/tjanster/byggkonstruktion/' },
  { label: 'Bedömning inför ombyggnad', href: '/tjanster/konstruktionsutlatande/' },
  { label: 'Kontrollansvarig', href: '/tjanster/kontrollansvarig/' },
  { label: 'Bygglovsritningar', href: '/tjanster/bygglovsritningar/' },
]

export default function Hero() {
  return (
    <section id="hem" className="bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col items-start px-6 py-28 md:py-36">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-500">
          Konsulterande byggkonstruktör · Stockholm
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
          {company.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-300">{company.description}</p>
        <p className="mt-4 text-sm font-medium text-slate-400">
          Nybyggnad · Ombyggnad · Tillbyggnad
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#boka"
            className="rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
          >
            Få en offert ↗
          </a>
          <a
            href="#tjanster"
            className="rounded-md border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
          >
            Utforska våra tjänster →
          </a>
        </div>

        <div className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">
            Vad behöver du hjälp med?
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-amber-500 hover:text-white"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">{company.audience}</p>
        </div>
      </div>
    </section>
  )
}
