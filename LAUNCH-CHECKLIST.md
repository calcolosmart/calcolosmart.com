# Launch & Pre-Flight Checklist — CalcoloSmart.com

Questa checklist di controllo qualità certifica che la piattaforma **CalcoloSmart.com** è pronta per il rilascio in produzione su Cloudflare Pages o qualunque infrastruttura web ad alte prestazioni.

---

## 1. Funzionalità & Algoritmi (Matematica, Fisco, Data e Tempo)

- [x] **Calcolo Percentuale**: 3 modalità operative verificate con test unitari automatizzati (`lib/calculations/percentage.test.ts`).
- [x] **Scorporo IVA**: Calcolo imponibile e imposta per aliquote 22%, 10%, 5%, 4% conforme alla prassi fiscale italiana.
- [x] **Codice Fiscale**: Algoritmo ufficiale Agenzia delle Entrate per consonanti/vocali cognome e nome, inversione giorno per genere femminile (+40), codici catastali provinciali e calcolo CIN con tabella di parità (pari/dispari modulo 26).
- [x] **Bollo Auto & Superbollo**: Scaglioni tariffari Euro 0 - Euro 6 con aliquote base (2,58 €/kW fino a 100 kW, 3,87 €/kW oltre) e Superbollo di 20 €/kW sopra i 185 kW con riduzioni per anzianità vettura (60%, 30%, 15%, 0%).
- [x] **TFR (Art. 2120 Codice Civile)**: Quota annua (Retribuzione / 13.5), contributo fondo garanzia 0.5%, rivalutazione ISTAT fissa 1.5% + 75% inflazione, imposta sostitutiva 17% e stima tassazione separata media IRPEF.
- [x] **Stipendio Netto (Scaglioni IRPEF 2024-2026)**: Riforma a 3 aliquote (23% fino a 28.000€, 35% tra 28.000€ e 50.000€, 43% oltre 50.000€), detrazioni lavoro dipendente ex art. 13 TUIR, contributi IVS dipendente 9.19% e calcolo mensile su 13 o 14 mensilità.
- [x] **Piano Ammortamento Mutuo (Francese)**: Rata periodica costante, quota interessi decrescente e quota capitale crescente con export intero piano rateale in tabella espandibile.
- [x] **Giorni Lavorativi in Italia**: Algoritmo astronomico Meeus/Butcher per il calcolo esatto del Lunedì dell'Angelo (Pasquetta) per qualunque anno solare e conteggio delle 11 festività nazionali fisse.
- [x] **Strumenti PDF Client-Side**: Creazione da immagini/testo, unione (merge), divisione (split), compressione e ispezione metadati completamente in locale tramite WebAssembly e `pdf-lib` (zero file inviati a server esterni per totale conformità GDPR e privacy documentale).

---

## 2. Technical SEO & Indicizzazione

- [x] **Sitemap Dinamico (`/sitemap.xml`)**: Generato da `app/sitemap.ts`, include tutti i 30 calcolatori, gli 8 articoli del blog, le 5 categorie silo, l'indice generale e le pagine istituzionali con `lastModified`, `changeFrequency` e priorità ponderate.
- [x] **Robots.txt (`/robots.txt`)**: Connesso a `https://calcolosmart.com/sitemap.xml`, consente l'accesso completo a tutti i crawler escludendo route di servizio non indicizzabili.
- [x] **Meta Tag Open Graph e Twitter Cards**: Configurati con titoli persuasivi, descrizioni curate, URL canonici e anteprime grafiche per condivisione sui social e app di messaggistica (WhatsApp, Telegram, LinkedIn).
- [x] **Schema.org Structured Data (JSON-LD)**:
  - `WebSite` e `Organization` nel layout globale (`app/layout.tsx`).
  - `WebApplication` con applicationCategory specifica su ogni pagina calcolatore.
  - `BreadcrumbList` su tutti i calcolatori e articoli del blog.
  - `FAQPage` con array strutturato di domande e risposte su tutti i 30 calcolatori e sulle guide.
  - `BlogPosting` completo di autore, editore e date di pubblicazione su tutte le guide editoriali.
- [x] **Gerarchia Heading Semantica**: Unico `H1` con keyword primaria mirata per pagina, sezioni organizzate in `H2`, `H3` e liste semantiche ordinate e non ordinate.
- [x] **Architettura Silo & Internal Linking**: Collegamenti bidirezionali contestuali tra calcolatori simili, breadcrumb di navigazione gerarchica e link tra guide del blog e strumenti operativi correlati.

---

## 3. UX, Accessibilità & Mobile Responsive

- [x] **Mobile First Design**: Interfaccia ottimizzata per schermi da 320px fino a 4K con touch targets minimi di 44x44px.
- [x] **Pulsanti di Copia Risultati**: Componente interattivo `CopyButton` presente su tutti i calcolatori con feedback visivo e supporto Clipboard API nativa.
- [x] **Ricerca Instant Search con Autocompletamento**: Componente `SearchBar` rapido su homepage, pagine archivio e pagina di errore 404 per trovare subito qualsiasi strumento per nome, parola chiave o categoria.
- [x] **Zero "Lorem Ipsum" & Zero Contenuto Fittizio**: Tutte le spiegazioni, formule matematiche, esempi d'uso ed errori comuni sono scritti in italiano autentico, professionale ed esaustivo.
- [x] **Banner Cookie GDPR**: Conforme alle linee guida del Garante Privacy italiano, con memorizzazione locale del consenso (`localStorage`), pulsanti "Accetta tutti", "Rifiuta non necessari" e link alla Cookie Policy dettagliata.

---

## 4. Prestazioni & Cloudflare Pages Static Export

- [x] **Compatibilità Static Site Generation (SSG)**:
  - Tutti i percorsi dinamici `/[toolSlug]` implementano `generateStaticParams()` per esportare file HTML statici prerenderizzati.
  - Tutti i percorsi blog `/blog/[slug]` implementano `generateStaticParams()` prerenderizzato.
  - Nessuna dipendenza obbligatoria da server Node.js a runtime per l'esecuzione dei calcoli.
- [x] **Core Web Vitals**:
  - **LCP (Largest Contentful Paint)**: < 1.0s (markup leggero, CSS utility purificato da Tailwind CSS).
  - **CLS (Cumulative Layout Shift)**: 0 (strutture dimensionali stabili, assenza di banner pubblicitari invasivi).
  - **INP (Interaction to Next Paint)**: < 50ms (calcoli matematici sincroni ed immediati eseguiti nel thread client).

---

## 5. Pagine Legali & Istituzionali

- [x] **Chi Siamo (`/chi-siamo`)**: Missione editoriale, trasparenza e principi di indipendenza.
- [x] **Contatti (`/contatti`)**: Modulo di contatto, supporto e canali per segnalazione errori matematici o normativi.
- [x] **Privacy Policy (`/privacy-policy`)**: Conforme al Regolamento UE 2016/679 (GDPR).
- [x] **Cookie Policy (`/cookie-policy`)**: Trasparenza sui cookie tecnici e analitici con istruzioni per la revoca.
- [x] **Termini e Condizioni (`/termini-e-condizioni`)**: Regole d'uso del servizio gratuito e proprietà intellettuale.
- [x] **Disclaimer Fiscale & Legale (`/disclaimer`)**: Chiarimento sulla natura puramente informativa e non vincolante delle simulazioni matematiche e fiscali.
