const steps = [
  {
    title: 'Beskriv ditt projekt',
    text: 'Berätta vad du vill göra och skicka det underlag som finns.',
  },
  {
    title: 'Vi föreslår ett upplägg',
    text: 'Vi stämmer av förutsättningar, omfattning, leveranser och pris i en offert.',
  },
  {
    title: 'Uppdraget genomförs',
    text: 'Efter godkänd offert tar vi fram överenskomna underlag och följer upp frågor under arbetet.',
  },
]

export default function About() {
  return (
    <section id="om-oss" className="bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Om EV Byggkonsult
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Konsulttjänster inom byggkonstruktion och byggteknik.
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            Vi hjälper beställare att komma vidare med projektering, utredningar och konstruktiva
            frågor.
          </p>
          <h3 className="mt-8 text-xl font-bold text-slate-900">
            Från förutsättningar till färdigt underlag.
          </h3>
          <p className="mt-4 text-slate-600">
            EV Byggkonsult erbjuder tjänster inom byggkonstruktion och kontrollansvar. Vi arbetar
            med nybyggnad, ombyggnad och tillbyggnad, från tidiga bedömningar och stomval till
            konstruktionshandlingar och uppföljning i byggskedet.
          </p>
          <p className="mt-4 text-slate-600">
            Vi hjälper byggherrar, fastighetsbolag, entreprenörer, projektledare, arkitekter,
            bostadsrättsföreningar och privatpersoner. Uppdraget kan vara en avgränsad fråga eller
            en större del av projekteringen.
          </p>
          <h3 className="mt-8 text-xl font-bold text-slate-900">
            Konstruktion med projektets förutsättningar i fokus.
          </h3>
          <p className="mt-4 text-slate-600">
            Vi erbjuder konsulttjänster inom byggkonstruktion, byggteknik och kontrollansvar.
            Uppdragen anpassas till projektets skede och den fråga som behöver lösas.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">Så kommer vi igång.</h3>
          <div className="mt-6 grid gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="text-3xl font-bold text-amber-600">{index + 1}</div>
                <div className="mt-1 font-semibold text-slate-900">{step.title}</div>
                <div className="mt-1 text-sm text-slate-600">{step.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
