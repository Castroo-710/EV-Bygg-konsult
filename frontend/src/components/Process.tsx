const stages = [
  { title: 'Förstudie', text: 'Inventering, förutsättningar och möjliga lösningar.' },
  { title: 'Programhandling', text: 'Krav, stomprinciper och inriktning för fortsatt projektering.' },
  { title: 'Systemhandling', text: 'Stomsystem, huvudmått och samordnade konstruktionslösningar.' },
  { title: 'Bygghandling', text: 'Dimensionering, ritningar och detaljer för utförandet.' },
]

export default function Process() {
  return (
    <section id="process" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Projektering genom byggprocessen
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Handlingar i alla skeden.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage, index) => (
            <div key={stage.title} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="text-3xl font-bold text-amber-600">0{index + 1}</div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{stage.text}</p>
            </div>
          ))}
        </div>

        <a
          href="/tjanster/byggkonstruktion/"
          className="mt-10 inline-block text-sm font-semibold text-amber-700 hover:text-amber-800"
        >
          Läs om vår K-projektering →
        </a>
      </div>
    </section>
  )
}
