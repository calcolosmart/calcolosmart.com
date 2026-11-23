# CalcoloSmart.com 🧮

> **Calcoli semplici, risultati immediati.**  
> Un sito in lingua italiana con calcolatori, convertitori, strumenti PDF e guide pratiche. I risultati fiscali e finanziari sono indicativi e i singoli strumenti descrivono i propri limiti.

---

## 🚀 Panoramica del Progetto

**CalcoloSmart.com** è una web application ad alte prestazioni realizzata con **Next.js 15 (App Router)**, **TypeScript** e **Tailwind CSS**, progettata per offrire un'esperienza utente istantanea, accessibile e ottimizzata per i motori di ricerca secondo i più rigorosi criteri di **Technical SEO**, **Topical Authority** e **Core Web Vitals**.

Tutti i 30 strumenti e le 8 guide editoriali sono nativamente predisposti per l'esportazione statica (**Cloudflare Pages / Static Site Generation**) senza richiedere server a runtime per l'elaborazione dei calcoli o dei documenti PDF.

---

## 📁 Struttura del Progetto

```
/
├── app/
│   ├── [toolSlug]/page.tsx            # Pagine singole dei 30 calcolatori (generateStaticParams)
│   ├── blog/
│   │   ├── [slug]/page.tsx            # Articoli e guide editoriali (generateStaticParams)
│   │   └── page.tsx                   # Archivio guide e approfondimenti
│   ├── calcolatori/page.tsx           # Directory completa dei 30 strumenti con filtri
│   ├── calcolatori-italiani/page.tsx  # Categoria Calcolatori Fiscali & Italiani
│   ├── calcolatori-matematici/page.tsx# Categoria Calcolatori Matematici
│   ├── calcolo-data-tempo/page.tsx    # Categoria Data e Tempo
│   ├── convertitori/page.tsx          # Categoria Convertitori di Unità
│   ├── strumenti-pdf/page.tsx         # Categoria Strumenti PDF Online
│   ├── chi-siamo/page.tsx             # Pagina istituzionale Chi Siamo
│   ├── contatti/page.tsx              # Pagina Contatti con form interattivo
│   ├── privacy-policy/page.tsx        # Informativa Privacy GDPR (UE 2016/679)
│   ├── cookie-policy/page.tsx         # Informativa estesa Cookie
│   ├── termini-e-condizioni/page.tsx  # Termini e Condizioni d'Uso
│   ├── disclaimer/page.tsx            # Disclaimer Fiscale e Matematico
│   ├── sitemap.ts                     # XML Sitemap dinamica Next.js
│   ├── robots.ts                      # File robots.txt
│   ├── not-found.tsx                  # Pagina 404 personalizzata in italiano
│   ├── globals.css                    # Setup Tailwind CSS
│   ├── layout.tsx                     # Root Layout con Schema.org e Header/Footer
│   └── page.tsx                       # Homepage con Hero, Ricerca, Categorie e FAQ
├── components/
│   ├── calculators/                   # Tutti i 30 calcolatori client-side interattivi
│   │   ├── PercentageCalculator.tsx   # Calcolo percentuale avanzato (3 modalità)
│   │   ├── DiscountCalculator.tsx     # Calcolo sconti e risparmio saldi
│   │   ├── VatCalculator.tsx          # Scorporo IVA e aggiunta imposta (22%, 10%, 5%, 4%)
│   │   ├── AverageCalculator.tsx      # Media aritmetica e ponderata (con CFU universitari)
│   │   ├── FractionCalculator.tsx     # Operazioni e semplificazioni con frazioni
│   │   ├── ProportionCalculator.tsx   # Risolutore di proporzioni con incognita X
│   │   ├── AgeCalculator.tsx          # Calcolo età esatta (anni, mesi, giorni, ore)
│   │   ├── DaysBetweenCalculator.tsx  # Differenza in giorni tra due date
│   │   ├── DateAddCalculator.tsx      # Aggiungi / sottrai giorni da data (scadenze legali)
│   │   ├── WorkdaysCalculator.tsx     # Giorni feriali ed esclusioni festivi Italia (Pasquetta)
│   │   ├── HoursCalculator.tsx        # Calcolo ore lavorative, pause e compenso lordo
│   │   ├── WeeksBetweenCalculator.tsx # Differenza in settimane tra date (anche gravidanza)
│   │   ├── WeightConverter.tsx        # Convertitore kg, grammi, libbre, once, quintali
│   │   ├── LengthConverter.tsx        # Convertitore metri, centimetri, pollici, piedi, iarde
│   │   ├── DistanceConverter.tsx      # Convertitore km, miglia terrestri, miglia nautiche
│   │   ├── TempConverter.tsx          # Convertitore Celsius, Fahrenheit, Kelvin
│   │   ├── VolumeConverter.tsx        # Convertitore litri, millilitri, galloni, once liquide
│   │   ├── CurrencyConverter.tsx      # Convertitore valute con tassi BCE di riferimento
│   │   ├── PdfConverter.tsx           # Genera PDF da testo semplice e ispeziona metadati e pagine
│   │   ├── WordToPdfConverter.tsx     # Genera PDF da testo digitato o incollato
│   │   ├── PdfToWordConverter.tsx     # Leggi metadati e numero di pagine di un PDF
│   │   ├── PdfMergeConverter.tsx      # Unione di più PDF (Client-side pdf-lib)
│   │   ├── PdfSplitConverter.tsx      # Estrazione e divisione pagine PDF
│   │   ├── PdfCompressConverter.tsx   # Ottimizzazione e compressione file PDF
│   │   ├── CodiceFiscaleGenerator.tsx # Generatore e verifica codice fiscale con CIN esatto
│   │   ├── BolloAutoCalculator.tsx    # Calcolo bollo auto con verifica Superbollo (>185 kW)
│   │   ├── TfrCalculator.tsx          # Calcolo TFR lordo, rivalutazione ISTAT e netto
│   │   ├── StipendioNettoCalculator.tsx# Calcolo stipendio netto con scaglioni IRPEF 2024-2026
│   │   ├── IseeCalculator.tsx         # Simulatore didattico indicatore ISEE ordinario
│   │   ├── MutuoCalculator.tsx        # Calcolo rata e piano ammortamento francese completo
│   │   └── CalculatorDispatcher.tsx   # Switcher dinamico componenti calcolatore
│   ├── layout/                        # Header, Footer, Breadcrumbs, CookieConsent GDPR
│   ├── tools/                         # CopyButton, FaqAccordion, ToolCard, SearchBar, RelatedTools
│   └── seo/                           # JsonLd structured data renderer
├── data/
│   ├── categories.ts                  # Schede e metadati delle 5 categorie silo
│   ├── tools.ts                       # Database dei 30 strumenti (slug, parole chiave, badge)
│   ├── tool-content.ts                # Contenuti editoriali completi (2.000 parole, formule, FAQ)
│   ├── articles.ts                    # 8 articoli completi di approfondimento con schemi e FAQ
│   └── comuni-italiani.ts             # Database codici catastali per capoluoghi e grandi città
├── lib/
│   ├── calculations/                  # Logica pura disaccoppiata e testata con test unitari
│   │   ├── percentage.ts & .test.ts
│   │   ├── math.ts & .test.ts
│   │   ├── datetime.ts & .test.ts     # Include algoritmo Pasquetta astronomica Meeus/Butcher
│   │   ├── conversions.ts & .test.ts
│   │   ├── italian-tax.ts & .test.ts  # Algoritmi Codice Fiscale, Bollo, TFR, IRPEF, Mutui
│   │   └── pdf.ts                     # Wrapper client-side su libreria pdf-lib
│   └── utils.ts                       # Helper formattazione valuta (€), numeri e date italiane
├── LAUNCH-CHECKLIST.md                # Checklist pre-flight di collaudo qualità
├── SEO-KEYWORD-MAP.md                 # Mappa strategica delle keyword e struttura link
└── README.md                          # Questo documento
```

---

## 🛠️ Comandi di Sviluppo e Test

### 1. Eseguire la Suite di Test Unitari
Tutti gli algoritmi matematici e le logiche fiscali sono isolati in moduli puri e verificati tramite test con il test-runner nativo:
```bash
npx --yes tsx --test lib/calculations/*.test.ts
```

### 2. Avviare il Server di Sviluppo Locale
```bash
npm run dev
```
Il sito sarà visibile su `http://localhost:3000`.

### 3. Compilazione del Progetto
```bash
npm run build
```

---

## ☁️ Guida al Deployment su Cloudflare Pages

CalcoloSmart.com è configurato per garantire la massima velocità attraverso la CDN globale di Cloudflare.

### Procedura con Cloudflare Pages (Git Integration)
1. Collega il repository GitHub su Cloudflare Dashboard (`Workers & Pages` > `Create Application` > `Pages`).
2. Seleziona il preset framework: **Next.js**.
3. **Build command**: `npm run build` (oppure `npx @cloudflare/next-on-pages` se utilizzi il Cloudflare adapter).
4. **Build output directory**: `.next` (o `out` per esportazione completamente statica).
5. **Node.js Version**: Imposta la variabile d'ambiente `NODE_VERSION = 20` nelle impostazioni di Pages.
6. Clicca su **Save and Deploy**. In pochi secondi il sito sarà distribuito con certificato SSL e caching edge mondiale attivo.

---

## 🛡️ Privacy e trattamento dei dati
- **Elaborazione PDF nel browser**: Gli strumenti PDF elaborano i file selezionati nel browser e non li inviano a un endpoint applicativo di CalcoloSmart per la conversione. Questo non equivale a una garanzia generale di anonimato o conformità; la normale navigazione genera richieste tecniche.
- **Dati personali effimeri**: Il codice fiscale, gli importi della RAL e i dati finanziari inseriti nei moduli risiedono esclusivamente nella memoria volatile del client e non vengono tracciati.
- **Preferenze analitiche**: Google Analytics viene caricato solo dopo il consenso ai cookie analitici. Il banner non è una CMP certificata per il consenso pubblicitario AdSense.

---

## 📄 Licenza
Copyright © 2026 CalcoloSmart.com. Tutti i diritti riservati.
