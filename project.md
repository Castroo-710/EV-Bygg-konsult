# EV-Bygg-konsult – vägen till en live-sajt

Plan för att ta sajten till produktion på **Strato Webhotell Basic**. Förebild för struktur och
flöde: [heko.se](https://heko.se/).

**Strategi:** börja enkelt. Sajten är statiska filer från Vite. Formulären skickas till ett litet
PHP-skript på Strato som mejlar förfrågan till `info@` (och en kvittens till kunden). Ingen databas
behövs för att gå live. Ärendehantering med Supabase läggs till först när volymen kräver det.

| Fas | Vad | Tjänster |
|-----|-----|----------|
| **1** | Sajten live på egen domän, formulär → mejl till `info@` + kvittens till kund, ring-knapp | Strato (webbhotell, domän, mejl, PHP) |
| **2** | Ärendehantering: status, historik, admin, svar kopplade till ärenden | + Supabase, Turnstile |
| **3** | Bilagor, mötesbokning, påminnelser, statistik | |

**Steg-för-steg inför lansering: se [§7 Checklista](#7-checklista-strato).**

---

## 0. Nuläge

| Del | Status |
|-----|--------|
| `frontend/` | Vite + React 19 + TypeScript + Tailwind 4. Flera HTML-ingångar: `/`, `/integritetspolicy/`, `/tjanster/<slug>/` (9 tjänster). |
| Formulär | `Contact.tsx` och `Booking.tsx` → `src/lib/submitForm.ts` → `POST /api/forfragan.php`. |
| PHP | `frontend/public/api/forfragan.php` (validering, honeypot, spärr för för många inskick, mejl via SMTP) och `_smtp.php` (SMTP-klient utan beroenden). |
| Apache | `frontend/public/.htaccess` (HTTPS, www, cache, säkerhetsheaders, 404), `public/api/.htaccess` (blockerar config och hjälpfiler), `public/404.html`. |
| Hemligheter | Mall: `deploy/strato/evbygg-config.example.php`. Den ifyllda filen läggs bara på servern, aldrig i git. |
| Innehåll | Org.nr (`556000-0000`) och sociala länkar i `company.ts` är **platshållare**. E-post är Gmail. |
| Git | GitHub: `Castroo-710/EV-Bygg-konsult`. |

---

## 1. Arkitektur på Strato

```
 Besökare ──► www.evbyggkonsulter.se (Strato, Apache, HTTPS via Let's Encrypt)
                │  statiska filer från frontend/dist/
                │
                │  formulär: POST /api/forfragan.php
                ▼
             PHP ──► honeypot + validering + max 5 inskick/IP/timme
                 ├──► SMTP smtp.strato.de:465 ──► info@evbyggkonsulter.se  (Reply-To = kunden)
                 └──► kvittens till kunden (fast text, Reply-To = info@)
 Besökare ──► ring-knapp (tel:) ──► företagets telefon
```

### Mappar på servern
```
/home/www/               (webbutrymmets rot i Strato)
├── Evbyggkonsult/       ← webbroten: domänen pekar hit. GitHub Action laddar upp frontend/dist/ hit.
│   ├── .htaccess
│   ├── index.html, 404.html, assets/, tjanster/, integritetspolicy/ …
│   └── api/  forfragan.php, _smtp.php, .htaccess
└── _privat/
    └── evbygg-config.php   ← SMTP-lösenord m.m. Utanför webbroten, nås inte från webben.
```
Skriptet letar först efter `../../_privat/evbygg-config.php` (sett från `api/`), sedan efter
`api/config.php`. Använd det andra bara om Strato inte låter PHP läsa utanför webbroten.

### Begränsningar
- PHP körs inte i `npm run dev` – formulären visar fel lokalt. Testa på servern (testmapp/subdomän).
- Deploy sker automatiskt med GitHub Actions vid push till `main` (se §2). Inga deploy previews.
- Strato tillåter bara inloggad brevlåda som avsändare → `mail_from` = `smtp.username`.

---

## 2. Deploy

### Bygga
```bash
cd frontend
npm ci
npm run lint
npm run build          # → frontend/dist/
```
Kontrollera att `dist/.htaccess`, `dist/404.html` och `dist/api/forfragan.php` finns.

### Automatiskt: GitHub Actions (`.github/workflows/deploy-strato.yml`)
Vid varje push till `main` (t.ex. när en gren slås ihop):
1. `npm ci` → `npm run lint` → `npm run build`. Misslyckas något laddas inget upp.
2. Kontroll att `.htaccess`, `404.html` och PHP-filerna finns i bygget.
3. Uppladdning via SFTP (lftp) med Strato-inloggningen `Github-Deploy`, som bara når `/Evbyggkonsult`:
   först nya `assets/`, sedan resten. Filer som inte längre finns i bygget tas bort.
   **Rörs aldrig:** `api/config.php` och `.well-known/`.

Resultatet syns under *Actions* på GitHub. Misslyckas en deploy skickar GitHub ett mejl.

**Secrets** (*Settings → Secrets and variables → Actions → New repository secret*):

| Secret | Värde |
|--------|-------|
| `STRATO_HOST` | servernamnet under *SFTP & SSH → Detaljer* (`…ssh…strato.hosting`) |
| `STRATO_USER` | användarnamnet under *SFTP & SSH → Detaljer* (`su…`) |
| `STRATO_PASSWORD` | lösenordet för SFTP-åtkomsten `Github-Deploy` |
| `STRATO_REMOTE_DIR` | `/` (inloggningens startkatalog är redan webbroten) |
| `STRATO_KNOWN_HOSTS` | valfritt: servernyckeln, se nedan |

Valfritt men säkrare: lås servernyckeln. Kör `ssh-keyscan <servernamnet>` och
klistra in hela utskriften som `STRATO_KNOWN_HOSTS`. Utan den hämtas nyckeln vid varje körning.

### Manuellt (reserv)
SFTP med t.ex. FileZilla och samma uppgifter. Ladda upp **innehållet** i `frontend/dist/`, och slå
på *Server → Tvinga visning av dolda filer* så att `.htaccess` kommer med.

### Konfigurationsfilen
`evbygg-config.php` laddas upp en gång, separat, till `/home/www/_privat/` via Stratos filhanterare
(*Databaser och webbutrymme → Webbhotellutrymme*) – deploy-inloggningen når inte dit, vilket är meningen.

---

## 3. Innehåll, struktur och SEO

### 3.1 Sidor
```
/                         Startsida               (klar)
/tjanster/:slug/          En sida per tjänst      (klar, 9 st)
/integritetspolicy/       (klar)
/projekt/                 Referensprojekt (före/efter-bilder, korta case) – när det finns material
/om-oss/, /kontakt/       Valfritt, finns nu som sektioner på startsidan
```
- Tjänstesidornas innehåll renderas med JavaScript. `<title>`, description och canonical finns i
  HTML. Förrendering (t.ex. `vite-react-ssg`) är en förbättring för SEO, inget krav för lansering.
- Ny tjänst: lägg till i `services.ts` + `tjanster/<slug>/index.html` + `public/sitemap.xml`.

### 3.2 Förtroende och konvertering
- Riktiga uppgifter i `company.ts`, riktiga projekt och bilder (WebP/AVIF).
- Certifieringar (t.ex. KA-certifiering), F-skatt, ansvarsförsäkring, Google-recensioner.
- Guider: "Behöver jag bygglov för …?", "Vad kostar en konstruktionsritning?".

### 3.3 SEO
Meta, canonical och OG finns · `sitemap.xml` + `robots.txt` finns · lägg till `LocalBusiness`
JSON-LD · Google Business Profile · Google Search Console.

---

## 4. GDPR och juridik (krävs i fas 1)

- Integritetspolicyn nämner STRATO GmbH (Tyskland, data inom EU) och Google (Gmail). Byter ni
  helt till Strato-mejl: ta bort Google-raden och stycket om USA i `PrivacyPolicy.tsx`.
- **Personuppgiftsbiträdesavtal (AV-Vertrag) med Strato** – i Strato-panelen.
- Gallring: radera förfrågningsmejl som inte blev uppdrag efter 12 månader (det som står i policyn).
- PHP-skriptet sparar inga förfrågningar, bara en hash av IP-adressen i högst en timme.
- Ingen spårning → ingen cookiebanner. Statistik i så fall cookiefri (Plausible, Umami).
- Sidfot: företagsnamn, **riktigt** org.nr, adress.

---

## 5. Fas 2 – ärendehantering med Supabase

Gör detta när inkorgen inte längre räcker. Strato kör inte Node, så serverdelen blir något av:
- **PHP på Strato** som anropar Supabase REST API med secret key (enklast, samma endpoint som nu), eller
- **Supabase Edge Functions** för formulär och webhooks; Strato serverar bara statiska filer.

```
 Besökare ──► /api/forfragan.php (eller Edge Function) ──► Turnstile
                   ├──► Supabase Postgres (kund, ärende, händelse)   [secret key, endast server]
                   └──► SMTP/Resend (notis + kvittens)
 Personal ──► /admin/ (React) ──► Supabase Auth + Postgres med RLS   [publishable key]
```
- Supabase-projekt i region **EU**, `ev-bygg-dev` + `ev-bygg-prod` (prod på **Pro** – gratisplanen
  pausar och saknar backuper). Migrationer i `supabase/migrations/`.
- Secret key bara på servern (PHP-config utanför webbroten eller Edge Function-secrets).
- Tabeller: `customers`, `cases` (referens `EVB-ÅÅÅÅ-NNNN`, status, tjänst, källa, samtycke),
  `case_events` (tidslinje), `staff`. RLS på alla tabeller, policies bara för `authenticated` + `is_staff()`,
  inga för `anon` – testa det uttryckligen.
- Auth: e-post, registrering avstängd, medarbetare bjuds in. `/admin/` med `noindex`.
- DPA med Supabase, gallring (`pg_cron`), export/radering per kund.

---

## 6. Drift och säkerhet

- Konton (Strato, domän, mejl, GitHub) i **företagets** namn, tvåstegsverifiering, minst två
  personer med åtkomst.
- SMTP-lösenordet finns bara i `evbygg-config.php` på servern. Byt det om det läckt.
- Upptidskoll (UptimeRobot/Better Stack) mot startsidan.
- Lighthouse ≥ 90; tillgänglighet (labels, kontrast, tangentbord).
- PHP-fel loggas med `error_log` (utan kunduppgifter) – se felloggen i Strato-panelen om formulär
  slutar fungera.

---

## 7. Checklista (Strato)

Bocka av i ordning. Varje steg ska vara klart innan nästa påbörjas.

### A. Strato-kontot
- [ ] Kontot står i företagets namn, tvåstegsverifiering på
- [ ] Domänen `evbyggkonsulter.se` registrerad/flyttad till Strato (eller DNS pekar dit)
- [ ] PHP-version satt till **8.2 eller nyare** (*Databaser och webbutrymme → PHP-version*)
- [x] SFTP-åtkomst `Github-Deploy` skapad, startkatalog `/Evbyggkonsult`
- [ ] Domänen **och** `www` pekar på mappen `/Evbyggkonsult` (*Domännamn → Domänadministration*)
- [ ] SSL (Let's Encrypt) aktiverat för `evbyggkonsulter.se` och `www.evbyggkonsulter.se`
- [ ] Personuppgiftsbiträdesavtal (AV-Vertrag) tecknat i panelen

### B. E-post
- [ ] Brevlådan `info@evbyggkonsulter.se` skapad, starkt lösenord i lösenordshanteraren
- [ ] Testat att skicka och ta emot från `info@` (webmail eller mejlprogram)
- [ ] SPF finns (Strato lägger normalt in det själv) – kontrollera med t.ex. mxtoolbox.com
- [ ] DKIM aktiverat om Strato erbjuder det för paketet
- [ ] DMARC: TXT `_dmarc` = `v=DMARC1; p=none; rua=mailto:info@evbyggkonsulter.se`
- [ ] Ska Gmail fortsätta användas? Annars: vidarebefordran eller flytt till `info@`

### C. Innehåll i koden
- [ ] `company.ts`: riktigt **org.nr** (nu `556000-0000`)
- [ ] `company.ts`: `email`/`emailHref` → `info@evbyggkonsulter.se` (om Gmail fasas ut)
- [ ] `company.ts`: riktiga länkar till Instagram/Facebook, eller ta bort ikonerna i `Footer.tsx`
- [ ] Telefon och adress stämmer
- [ ] `PrivacyPolicy.tsx`: leverantörslistan stämmer (ta bort Google om Gmail inte används)
- [x] Domänen i canonical/OG (`index.html`, `tjanster/*/index.html`), `robots.txt`, `sitemap.xml`
      och `.htaccess` är samma: `https://www.evbyggkonsulter.se`
- [ ] `npm run lint` och `npm run build` utan fel, ändringarna pushade till GitHub

### D. Formulärkonfiguration (en gång)
- [ ] Kopierat `deploy/strato/evbygg-config.example.php` → `evbygg-config.php` (utanför repot)
- [ ] Fyllt i SMTP-lösenord, `mail_to`, ändrat `rate_limit_salt` till slumpad text
- [ ] Laddat upp till `/home/www/_privat/evbygg-config.php` med Stratos filhanterare (inte i webbroten)
- [ ] Kontrollerat att den ifyllda filen **inte** finns i git (`git status`)

### E. Första uppladdningen (GitHub Actions)
- [ ] Secrets `STRATO_HOST`, `STRATO_USER`, `STRATO_PASSWORD`, `STRATO_REMOTE_DIR` inlagda (§2)
- [ ] (Valfritt) `STRATO_KNOWN_HOSTS` inlagd
- [ ] Push/merge till `main` → *Actions → Deploy till Strato* är grön
- [ ] Filerna syns i `/Evbyggkonsult` i Stratos filhanterare, inklusive `.htaccess` och `api/`

### F. Testa på servern
- [ ] `http://evbyggkonsulter.se` → hamnar på `https://www.evbyggkonsulter.se/` (en omdirigering)
- [ ] Hänglås i webbläsaren, inga varningar om blandat innehåll
- [ ] Alla sidor laddar: `/`, `/integritetspolicy/`, alla 9 `/tjanster/<slug>/`
- [ ] `/finns-inte` visar 404-sidan
- [ ] `/api/_smtp.php` och `/api/config.php` ger **403**; `/_privat/…` går inte att nå
- [ ] `/api/forfragan.php` öppnad i webbläsaren (GET) ger `{"ok":false,"error":"method"}`
      (ger den `config` → config-filen hittas inte)
- [ ] **Kontaktformuläret**: inskick → grönt tack-meddelande → mejl till `info@` → "Svara" går till kunden
- [ ] **Bokningsformuläret**: samma test, tjänst och datum syns i mejlet
- [ ] Kvittensmejlet kommer fram till kunden och hamnar inte i skräpposten (testa Gmail + Outlook)
- [ ] 6 inskick på en timme från samma nät → det sjätte visar felmeddelandet (spärren fungerar)
- [ ] Ring-knappen fungerar i mobilen
- [ ] Lighthouse på startsida + en tjänstesida (mobil) ≥ 90
- [ ] Response headers (DevTools → Network): `Cache-Control` immutable på `/assets/`, `no-cache` på HTML

### G. Efter lansering
- [ ] Google Search Console: verifiera domänen, skicka in `sitemap.xml`
- [ ] Google Business Profile skapad/uppdaterad med webbadressen
- [ ] Upptidskoll inlagd
- [ ] Efter 1–2 veckor utan problem: slå på HSTS i `.htaccess` (raden finns, utkommenterad)
- [ ] DMARC-rapporter granskade → skärp till `p=quarantine`
- [ ] Rutin för gallring av förfrågningsmejl (12 mån) inlagd i kalendern

### H. Varje ny deploy
- [ ] Arbeta i en gren, slå ihop med `main` när det är klart
- [ ] *Actions → Deploy till Strato* är grön (annars: läs loggen, rätta, pusha igen)
- [ ] Snabbtest: startsidan, en tjänstesida, ett formulärinskick
- [ ] Byts SFTP-lösenordet i Strato: uppdatera `STRATO_PASSWORD` i GitHub

### Fas 2 – ärendehantering (senare)
- [ ] Supabase dev/prod (EU) + migration med RLS
- [ ] `forfragan.php` (eller Edge Function) skriver även till Supabase + Turnstile
- [ ] Auth, `/admin/`, svara kund, inkommande svar
- [ ] Prod på Supabase Pro, gallring och export/radering

### Fas 3 – förbättringar
- [ ] Bilagor (foton/ritningar)
- [ ] Mötesbokning (t.ex. Cal.com-inbäddning)
- [ ] Referensprojekt, guider, prisexempel, recensioner
- [ ] Förrendering av sidorna för bättre SEO
