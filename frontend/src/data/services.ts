export type Service = {
  slug: string
  title: string
  description: string
  icon: string
  lead: string
  body: string[]
  includes: string[]
  delivery: string
  extra?: { title: string; text: string }
  externalLink?: { label: string; href: string }
  getStarted: string
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'byggkonstruktion',
    title: 'Byggkonstruktion',
    description: 'K-projektering i trä, stål och betong. Från tidig utredning till bygghandling.',
    icon: 'building',
    lead: 'Genomtänkta konstruktionslösningar för nybyggnad, ombyggnad och tillbyggnad.',
    body: [
      'Vi projekterar bärande konstruktioner i trä, stål och betong och tar fram underlag anpassade till projektets förutsättningar, omfattning och entreprenadform. Uppdraget kan avse ett helt stomsystem eller en avgränsad konstruktionsdel.',
      'Vid ombyggnad utreder vi hur den befintliga stommen påverkas av exempelvis nya öppningar, förändrade laster, verksamhetsanpassning, ändrad användning eller en till- och påbyggnad. Vi samordnar konstruktionslösningarna med arkitekt och övriga projektörer.',
    ],
    includes: [
      'Trä-, stål- och betongkonstruktioner',
      'Val och utformning av stomsystem',
      'Avväxlingar, förstärkningar och håltagningar',
      'K-ritningar, detaljer och konstruktionsbeskrivningar',
      'Förstudie, program-, system-, bygg- och relationshandlingar',
      '3D-modeller och samordning med övriga discipliner',
    ],
    delivery: 'Konstruktionshandlingar, beräkningsunderlag och modeller enligt överenskommen omfattning.',
    extra: {
      title: 'Olika byggnader. Olika förutsättningar.',
      text: 'Projekteringen kan omfatta enbostadshus, flerbostadshus, kontor, kommersiella lokaler och samhällsfastigheter som skolor, vårdbyggnader och LSS-boenden. Omfattningen bestäms för varje uppdrag.',
    },
    getStarted:
      'Skicka aktuella ritningar, en beskrivning av förändringen och uppgift om projektets skede. Befintliga K-handlingar, lastuppgifter och geotekniskt underlag är värdefulla när de finns.',
    related: ['berakningar-dimensionering', '3d-modeller', 'bygguppfoljning'],
  },
  {
    slug: 'kontrollansvarig',
    title: 'Kontrollansvarig enligt PBL',
    description: 'Stöd till byggherren med kontrollplan, samråd, platsbesök och utlåtande.',
    icon: 'clipboard',
    lead: 'Struktur och uppföljning genom byggprocessen – från kontrollplan till underlag för slutbesked.',
    body: [
      'Vi erbjuder uppdrag som certifierad kontrollansvarig enligt plan- och bygglagen. Den kontrollansvarige hjälper byggherren med förslag till kontrollplan och följer upp att nödvändiga kontroller utförs och dokumenteras.',
      'Uppdraget anpassas till projektets förutsättningar och kommunens beslut. Byggherren behåller ansvaret för att kraven uppfylls. Byggnadsnämnden fattar beslut om startbesked och slutbesked.',
    ],
    includes: [
      'Biträde med förslag till kontrollplan',
      'Medverkan vid tekniskt samråd',
      'Medverkan vid byggnadsnämndens arbetsplatsbesök',
      'Dokumenterade byggplatsbesök',
      'Uppföljning av kontroller, intyg och eventuella avvikelser',
      'Utlåtande som underlag för slutbesked',
    ],
    delivery: 'Förslag till kontrollplan, dokumentation från platsbesök och utlåtande inom KA-uppdraget.',
    externalLink: {
      label: 'Läs mer om kontrollansvar hos Boverket',
      href: 'https://www.boverket.se/sv/PBL-kunskapsbanken/lov--byggande/byggprocessen/kontrollansvariga/',
    },
    getStarted:
      'Skicka en kort projektbeskrivning, bygglovs- eller anmälningshandlingar och kommunens besked eller begäran om komplettering.',
    related: ['bygglovsritningar', 'byggkonstruktion', 'bygguppfoljning'],
  },
  {
    slug: 'bygglovsritningar',
    title: 'Bygglovsritningar',
    description: 'Ritningsunderlag för din bygglovsansökan, anpassat till projektet och kommunens behov.',
    icon: 'blueprint',
    lead: 'Tydliga ritningar som visar vad du vill bygga och hur byggnaden är tänkt att utformas.',
    body: [
      'Vi hjälper dig att ta fram ritningsunderlag för nybyggnad, tillbyggnad och förändring av befintliga byggnader. Underlaget utformas efter åtgärden och de handlingar som behövs i ditt ärende.',
      'Arbetet börjar med dina idéer och det befintliga underlaget. Vi stämmer av omfattning, utformning och förutsättningar innan ritningarna tas fram. Stöd med kompletteringar och ansökan kan ingå enligt överenskommelse.',
    ],
    includes: [
      'Planritningar',
      'Fasadritningar',
      'Sektionsritningar',
      'Underlag för situationsplan utifrån aktuellt kartunderlag',
      'Ritningar för nybyggnad, tillbyggnad och ombyggnad',
      'Samordning med konstruktion när det ingår i uppdraget',
    ],
    delivery: 'Överenskomna ritningar i PDF. Ytterligare format och kompletteringsstöd specificeras i offerten.',
    getStarted:
      'Beskriv vad du vill bygga. Bifoga gärna befintliga ritningar, en enkel skiss, foton och eventuella besked från kommunen.',
    related: ['kontrollansvarig', 'byggkonstruktion', 'u-vardesberakning'],
  },
  {
    slug: 'utredningar-stombesiktningar',
    title: 'Utredningar & stombesiktningar',
    description: 'Inventering och bedömning av befintliga konstruktioner inför nästa beslut.',
    icon: 'search',
    lead: 'Ta reda på förutsättningarna i den befintliga stommen innan projektet går vidare.',
    body: [
      'Vi inventerar och utreder bärande konstruktioner inför ombyggnad, förändrad användning, förstärkning eller fortsatt projektering. Befintliga handlingar, platsbesök och iakttagelser läggs samman till ett underlag för bedömningen.',
      'En stombesiktning kan omfatta konstruktionens synliga utförande, material, skador och förändringar. Om underlaget behöver kompletteras beskriver vi behovet av exempelvis friläggning, inmätning, provning eller fördjupad beräkning.',
    ],
    includes: [
      'Inventering av befintlig stomme och K-handlingar',
      'Okulär stombesiktning och dokumentation',
      'Utredning av sprickor, skador och konstruktiva förändringar',
      'Bedömning av ändrad belastning eller användning',
      'Förslag till fortsatt utredning och möjliga åtgärder',
      'Konstruktivt stöd inför projektering och fastighetsåtgärder',
    ],
    delivery: 'Rapport eller PM med iakttagelser, bedömning, förutsättningar och rekommenderade nästa steg.',
    getStarted:
      'Skicka befintliga ritningar, foton och en beskrivning av frågan eller den planerade förändringen.',
    related: ['konstruktionsutlatande', 'berakningar-dimensionering', 'bygguppfoljning'],
  },
  {
    slug: 'konstruktionsutlatande',
    title: 'Konstruktionsutlåtande',
    description: 'En dokumenterad konstruktiv bedömning inför exempelvis håltagning eller ombyggnad.',
    icon: 'document',
    lead: 'Ett tydligt besked om den konstruktiva frågan – och vilket underlag som behövs för nästa steg.',
    body: [
      'Vi tar fram K-utlåtanden om befintliga konstruktioner och planerade förändringar. Det kan exempelvis gälla om en vägg berör bärande eller stabiliserande delar, hur en håltagning påverkar stommen eller om en föreslagen åtgärd behöver projekteras vidare.',
      'Bedömningen baseras på tillgängliga handlingar, platsbesök och de kontroller som frågan kräver. Utlåtandet beskriver omfattning, antaganden, bedömning och eventuella begränsningar. Om förstärkning eller dimensionering behövs tydliggör vi detta.',
    ],
    includes: [
      'Bedömning inför öppning i vägg eller bjälklag',
      'Konstruktiv bedömning inför ändrad planlösning',
      'Utlåtande utifrån kommunens efterfrågade komplettering',
      'Bedömning av behov av förstärkning eller vidare projektering',
      'Markeringar och skisser när det behövs för redovisningen',
    ],
    delivery: 'Ett skriftligt K-utlåtande med relevanta förutsättningar, bedömning och rekommendationer.',
    getStarted:
      'Beskriv vad du vill ändra och vilken fråga utlåtandet ska besvara. Skicka ritningar, foton och kommunens eller beställarens förfrågan om sådan finns.',
    related: ['utredningar-stombesiktningar', 'byggkonstruktion', 'berakningar-dimensionering'],
  },
  {
    slug: 'berakningar-dimensionering',
    title: 'Beräkningar & dimensionering',
    description: 'Analys av laster, bärförmåga, stabilitet och deformationer.',
    icon: 'calculator',
    lead: 'Beräkningsunderlag som omsätter projektets förutsättningar till dimensioner och konstruktionslösningar.',
    body: [
      'Vi dimensionerar konstruktionsdelar och analyserar hur laster förs genom stommen. Beräkningarna anpassas till material, upplag, förband och övriga förutsättningar i det aktuella projektet.',
      'Uppdraget kan omfatta en enskild balk, pelare, infästning eller förstärkning, men också stomstabilitet och mer omfattande konstruktionssystem. Handberäkningar och datorstödda analyser används efter frågans behov.',
    ],
    includes: [
      'Lastnedräkning och lastförutsättningar',
      'Dimensionering i trä, stål och betong',
      'Balkar, pelare, bjälklag, förband och infästningar',
      'Stabilitetskontroller',
      'Kontroll av deformationer och relevanta brukskrav',
      'Beräkningsstöd vid ombyggnad och förstärkning',
    ],
    delivery:
      'Dokumenterade beräkningar och dimensioneringsförutsättningar. Ritningar och detaljer ingår när de omfattas av uppdraget.',
    getStarted:
      'Vi behöver geometri, upplag, material, användning och aktuella laster. Vi hjälper till att identifiera vad som saknas i underlaget.',
    related: ['byggkonstruktion', 'konstruktionsutlatande', '3d-modeller'],
  },
  {
    slug: 'u-vardesberakning',
    title: 'U-värdesberäkning',
    description: 'Beräkning av värmegenomgång i väggar, tak och andra byggnadsdelar.',
    icon: 'thermometer',
    lead: 'Underlag för att bedöma klimatskalets värmeisolering vid nybyggnad och ombyggnad.',
    body: [
      'Vi beräknar U-värden för byggnadsdelar utifrån deras uppbyggnad, skikttjocklekar och materialegenskaper. Det ger ett underlag för jämförelse av lösningar och för den tekniska dokumentation som efterfrågas i projektet.',
      'Uppdraget kan avse en enskild byggnadsdel eller flera delar av klimatskalet. En U-värdesberäkning för byggnadsdelar är ett annat underlag än en energiberäkning för hela byggnaden. Vilken redovisning som behövs stäms av inför uppdraget.',
    ],
    includes: [
      'U-värden för ytterväggar och tak',
      'Beräkning utifrån material och skiktuppbyggnad',
      'Jämförelse av isoleringsalternativ',
      'Dokumentation av beräkningsförutsättningar',
      'Sammanställning för projektets tekniska underlag',
    ],
    delivery: 'Beräkningsredovisning med konstruktionens uppbyggnad, indata och beräknat U-värde.',
    getStarted:
      'Skicka sektioner eller detaljer med material, skikttjocklekar och produktuppgifter samt det underlag som kommunen eller projektören efterfrågar.',
    related: ['bygglovsritningar', 'byggkonstruktion', '3d-modeller'],
  },
  {
    slug: '3d-modeller',
    title: '3D-modeller & samordning',
    description: 'Modeller, ritningar och tydlig information för projekteringen.',
    icon: 'model',
    lead: 'Gör konstruktionen lättare att förstå, samordna och bygga vidare på.',
    body: [
      'Vi modellerar bärande konstruktioner i 3D och tar fram ritningar och detaljer utifrån projektets behov. Modellens innehåll, detaljnivå och leveransformat bestäms efter skede och överenskommen omfattning.',
      'Modellen kan användas för att samordna konstruktionen med arkitektur och installationer, kommunicera geometriska förutsättningar och följa förändringar under projekteringen.',
    ],
    includes: [
      '3D-modellering av bärande stomme',
      'Planer, sektioner och konstruktionsdetaljer',
      'Samordning av geometri och anslutningar',
      'Modellunderlag för projekteringsmöten',
      'Modell- och ritningsleveranser efter projektets behov',
    ],
    delivery: 'Överenskomna modellformat och ritningsunderlag med definierad omfattning och detaljnivå.',
    getStarted:
      'Skicka tillgängliga A- och K-underlag och information om projektets modellkrav, koordinatsystem, format och skede.',
    related: ['byggkonstruktion', 'berakningar-dimensionering', 'bygguppfoljning'],
  },
  {
    slug: 'bygguppfoljning',
    title: 'Bygguppföljning',
    description: 'Konstruktionsstöd och uppföljning under utförandet.',
    icon: 'hardhat',
    lead: 'Tillgång till konstruktionskompetens när handlingarna ska omsättas i praktiken.',
    body: [
      'Vi följer upp konstruktionsarbeten och ger stöd i frågor som uppstår under byggskedet. Det kan gälla förtydliganden av handlingar, platsförutsättningar, anslutningar eller förändringar som behöver bedömas konstruktivt.',
      'Uppföljningen kan omfatta platsbesök, dokumentation och hantering av avvikelser tillsammans med beställare och entreprenör. Omfattning och besökstillfällen avtalas utifrån projektets behov.',
    ],
    includes: [
      'Platsbesök och dokumenterade iakttagelser',
      'Tekniska frågor under utförandet',
      'Uppföljning av konstruktionslösningar och detaljer',
      'Bedömning av föreslagna ändringar',
      'Konstruktivt stöd vid förstärkning och betongreparationer',
      'Underlag för uppdatering av handlingar',
    ],
    delivery: 'Dokumentation från överenskomna besök och konstruktiva besked inom uppdragets omfattning.',
    getStarted:
      'Skicka aktuella handlingar, tidplan och en beskrivning av vilka arbeten eller frågor som behöver följas upp.',
    related: ['byggkonstruktion', 'utredningar-stombesiktningar', 'kontrollansvarig'],
  },
]
