import { Check } from 'lucide-react'
import { company } from '../data/company'
import { services, type Service } from '../data/services'
import { serviceIcons } from './serviceIcons'

const offerLinkClass =
  'rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700'

export default function ServicePage({ service }: { service: Service }) {
  const related = services.filter((candidate) => service.related.includes(candidate.slug))

  return (
    <>
      <section className="bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <nav aria-label="Brödsmulor" className="text-sm text-slate-400">
            <a href="/" className="hover:text-amber-500">
              Hem
            </a>
            {' / '}
            <a href="/#tjanster" className="hover:text-amber-500">
              Tjänster
            </a>
            {' / '}
            <span className="text-slate-200">{service.title}</span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">{service.lead}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Så hjälper vi dig.</h2>
          {service.body.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-slate-600">
              {paragraph}
            </p>
          ))}
          {service.externalLink && (
            <a
              href={service.externalLink.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-sm font-semibold text-amber-700 hover:text-amber-800"
            >
              {service.externalLink.label} ↗
            </a>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Uppdraget kan omfatta</h2>
            <ul className="mt-4 space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <Check className="mt-0.5 shrink-0 text-amber-600" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              Leverans
            </p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">Vad får du?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.delivery}</p>
          </div>

          {service.extra && (
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900">{service.extra.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.extra.text}</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">
            Kom igång
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">Skicka ditt underlag.</h2>
          <p className="mt-4 text-slate-300">{service.getStarted}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="/#boka" className={offerLinkClass}>
              Få en offert
            </a>
            <a href={company.emailHref} className="text-sm font-medium text-slate-200 hover:text-white">
              {company.email}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
          Utforska vidare
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Relaterade tjänster.</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => {
            const Icon = serviceIcons[item.icon]
            return (
              <a
                key={item.slug}
                href={`/tjanster/${item.slug}/`}
                className="rounded-xl border border-slate-200 p-6 transition hover:border-amber-300 hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}
