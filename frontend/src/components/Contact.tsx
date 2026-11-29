import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, FileImage } from 'lucide-react'
import { company } from '../data/company'
import { submitNetlifyForm } from '../lib/netlifyForm'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget

    try {
      await submitNetlifyForm('kontakt', form)
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="kontakt" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">Kontakt</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
          Få en offert på ditt projekt.
        </h2>
        <p className="mt-4 text-slate-600">
          Beskriv vad du behöver hjälp med. Vi återkommer med förslag på upplägg och offert.
        </p>
        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-amber-600">
          EV Byggkonsult
        </p>
        <h3 className="mt-2 font-semibold text-slate-900">
          Vi hjälper dig att hitta rätt nästa steg.
        </h3>
        <p className="mt-2 text-slate-600">
          Du behöver inte veta exakt vilken tjänst du ska välja. Berätta vad du vill förändra,
          bygga eller utreda.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <a
            href={company.phoneHref}
            className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-amber-300"
          >
            <Phone className="mt-0.5 shrink-0 text-amber-600" size={20} />
            <div>
              <div className="font-semibold text-slate-900">Telefon</div>
              <div className="text-sm text-slate-600">{company.phone}</div>
            </div>
          </a>

          <a
            href={company.emailHref}
            className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 transition hover:border-amber-300"
          >
            <Mail className="mt-0.5 shrink-0 text-amber-600" size={20} />
            <div>
              <div className="font-semibold text-slate-900">E-post</div>
              <div className="text-sm text-slate-600">{company.email}</div>
            </div>
          </a>

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
            <MapPin className="mt-0.5 shrink-0 text-amber-600" size={20} />
            <div>
              <div className="font-semibold text-slate-900">Adress</div>
              <div className="text-sm text-slate-600">{company.address}</div>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
            <FileImage className="mt-0.5 shrink-0 text-amber-600" size={20} />
            <div>
              <div className="font-semibold text-slate-900">Har du ritningar eller foton?</div>
              <div className="text-sm text-slate-600">
                Skicka dem gärna direkt med e-post och beskriv vad förfrågan gäller.
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-3 grid gap-5 sm:grid-cols-2">
          <p hidden>
            <label>
              Fyll inte i detta fält: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="text-sm font-medium text-slate-700">
              Namn
            </label>
            <input
              id="contact-name"
              name="name"
              required
              className="rounded-md border border-slate-300 px-4 py-2.5 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium text-slate-700">
              E-post
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="rounded-md border border-slate-300 px-4 py-2.5 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="contact-phone" className="text-sm font-medium text-slate-700">
              Telefon <span className="font-normal text-slate-400">(valfritt)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              className="rounded-md border border-slate-300 px-4 py-2.5 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="contact-message" className="text-sm font-medium text-slate-700">
              Meddelande
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Vad vill du bygga, ändra eller utreda?"
              className="rounded-md border border-slate-300 px-4 py-2.5 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-slate-600 sm:col-span-2">
            <input
              type="checkbox"
              name="consent"
              value="ja"
              required
              className="mt-1 accent-amber-600"
            />
            <span>
              Jag godkänner att {company.name} sparar och behandlar mina uppgifter för att kunna
              besvara min förfrågan. Läs mer i vår{' '}
              <a href="/integritetspolicy/" target="_blank" className="text-amber-700 underline">
                integritetspolicy
              </a>
              .
            </span>
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? 'Skickar...' : 'Skicka en förfrågan'}
            </button>
            {status === 'success' && (
              <p className="mt-3 text-sm text-emerald-600">
                Tack för din förfrågan! Vi återkommer med förslag på upplägg och offert.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-3 text-sm text-red-600">
                Något gick fel. Ring oss gärna direkt på {company.phone}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
