import { serviceIcons } from './serviceIcons'
import { services } from '../data/services'

const featuredSlugs = ['byggkonstruktion', 'kontrollansvarig']

export default function Services() {
  const featured = services.filter((service) => featuredSlugs.includes(service.slug))
  const others = services.filter((service) => !featuredSlugs.includes(service.slug))

  return (
    <section id="tjanster" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
          Våra tjänster
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
          Rätt kompetens för ditt projekt.
        </h2>
        <p className="mt-4 text-slate-600">
          Välj tjänst och läs om vad vi hjälper till med, vilka underlag som behövs och vad
          uppdraget kan omfatta.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {featured.map((service, index) => (
          <a
            key={service.slug}
            href={`/tjanster/${service.slug}/`}
            className="flex flex-col rounded-xl border border-slate-200 p-8 transition hover:border-amber-300 hover:shadow-md"
          >
            <div className="text-3xl font-bold text-amber-600">0{index + 1}</div>
            <h3 className="mt-4 text-2xl font-semibold text-slate-900">{service.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>
            <span className="mt-6 text-sm font-semibold text-amber-700">Läs om tjänsten ↗</span>
          </a>
        ))}
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((service) => {
          const Icon = serviceIcons[service.icon]
          return (
            <li key={service.slug}>
              <a
                href={`/tjanster/${service.slug}/`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-amber-300 hover:shadow-md"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Icon size={20} />
                </span>
                <span className="flex-1 font-semibold text-slate-900">{service.title}</span>
                <span className="text-amber-700">↗</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
