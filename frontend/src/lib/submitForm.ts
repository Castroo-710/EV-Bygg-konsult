// Sends a form to the PHP endpoint on the web host (public/api/forfragan.php).
// It needs PHP, so it does not work in `npm run dev` – test on the Strato site.
const ENDPOINT = '/api/forfragan.php'

export type FormName = 'kontakt' | 'bokning'

export async function submitForm(formName: FormName, form: HTMLFormElement): Promise<void> {
  const data = new FormData(form)
  data.set('form-name', formName)
  data.set('source', window.location.pathname + window.location.search)

  const body = new URLSearchParams()
  data.forEach((value, key) => {
    if (typeof value === 'string') body.append(key, value)
  })

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  const result = (await res.json().catch(() => null)) as { ok?: boolean } | null
  if (!res.ok || !result?.ok) throw new Error(`Form submission failed: ${res.status}`)
}
