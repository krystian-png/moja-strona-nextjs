import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"
import Script from "next/script"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { pageMetadata, personSchema, siteUrl } from "@/lib/seo"

const opis =
  "Artykuły radcy prawnego Krystiana Karpiuka w mediach branżowych oraz analizy i poradniki ZmianaKRS.pl."

export const metadata: Metadata = pageMetadata({
  title: "Nasze publikacje",
  description: opis,
  path: "/publikacje",
})

const publikacje = [
  {
    wydawca: "Buduj E-Commerce",
    image: "/images/publikacje/sorter.webp",
    data: "2026-12-02",
    dataOpis: "2 grudnia 2026",
    tytul: "PKD 2025 w e-commerce. Skutki reformy w pigułce",
    opis: "Jak nowe kody opisują sklepy, marketplace’y i porównywarki. W listopadowej próbie 46 z 60 spółek nadal miało stare kody.",
    href: "https://budujecommerce.pl/prawo-i-podatki/pkd-2025-w-ecommerce-zmiana-kodow",
  },
  {
    wydawca: "Transport Manager",
    image: "/images/publikacje/port.webp",
    data: "2026-11-16",
    dataOpis: "16 listopada 2026",
    tytul: "Reforma PKD 2025 w transporcie, spedycji i logistyce",
    opis: "Jak automatyczna zmiana kodów PKD wpłynie na transport, spedycję i logistykę.",
    href: "https://transport-manager.pl/artykuly/eforma-pkd-2025-w-transporcie-spedycji-i-logistyce",
    dostep: "Pełny tekst w prenumeracie.",
  },
  {
    wydawca: "ITwiz",
    image: "/images/publikacje/it.webp",
    data: "2026-11-09",
    dataOpis: "9 listopada 2026",
    tytul: "Branże IT i e-commerce z nieaktualnymi kodami PKD. Automatyczna migracja może zaskoczyć firmy",
    opis: "Co może wpisać automat firmom zajmującym się cyberbezpieczeństwem, oprogramowaniem i produkcją gier.",
    href: "https://itwiz.pl/branze-it-i-e-commerce-z-nieaktualnymi-kodami-pkd-automatyczna-migracja-moze-zaskoczyc-firmy/",
  },
  {
    wydawca: "Wiadomości Handlowe",
    image: "/images/publikacje/sektor-0.webp",
    data: "2026-11-03",
    dataOpis: "3 listopada 2026",
    tytul: "Zamieszanie z reformą PKD. Elektromarkety lada chwila „staną się” sprzedawcami odzieży!",
    opis: "Na przykładzie kodu 47.91.Z pokazujemy, dlaczego po migracji kod sklepu może wskazywać zupełnie inny asortyment.",
    href: "https://www.wiadomoscihandlowe.pl/e-commerce-i-e-grocery/wielka-reforma-pkd-elektromarkety-lada-chwila-stana-sie-sprzedawcami-odziezy-2539150",
  },
  {
    wydawca: "Inżynier Budownictwa",
    image: "/images/publikacje/sektor-1.webp",
    data: "2026-10-27",
    dataOpis: "27 października 2026",
    tytul: "PKD w branży budowlanej. Czas na aktualizację kodów do końca 2026 roku",
    opis: "Przykłady z budownictwa oraz wynik badania dziesięciu firm z wykazu PZPB.",
    href: "https://inzynierbudownictwa.pl/pkd-w-branzy-budowlanej-czas-na-aktualizacje-kodow-do-konca-2026-roku/",
  },
]

const materialy = [
  { href: "/artykul/pkd-2025-raport-listopad-2026", label: "PKD 2025. Stan wpisów w KRS na listopad 2026 r. Badanie czterech branż" },
  { href: "/artykul/pkd-2025-transport-spedycja-logistyka", label: "PKD 2025 w transporcie i logistyce" },
  { href: "/artykul/jak-sprawdzic-kody-pkd-spolki-w-krs", label: "Jak sprawdzić kody PKD swojej spółki" },
]

const uslugi = [
  { href: "/uslugi/zmiana-zarzadu-spolki-zoo", label: "Zmiana zarządu" },
  { href: "/uslugi/zmiana-wspolnika-spolki-zoo", label: "Zmiana wspólników" },
  { href: "/uslugi/zmiana-adresu-spolki-zoo", label: "Zmiana adresu lub siedziby" },
  { href: "/uslugi/zmiana-umowy-spolki-zoo", label: "Zmiana umowy spółki" },
  { href: "/uslugi/prokurent-krs", label: "Wpis prokurenta" },
  { href: "/uslugi/zmiana-kodow-pkd", label: "Zmiana kodów PKD" },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/publikacje`,
  name: "Nasze publikacje",
  description: opis,
  url: `${siteUrl}/publikacje`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: personSchema,
  hasPart: publikacje.map((p) => ({
    "@type": "Article",
    headline: p.tytul,
    url: p.href,
    datePublished: p.data,
    author: { "@id": personSchema["@id"] },
    publisher: { "@type": "Organization", name: p.wydawca },
  })),
}

const link =
  "text-[#3459A2] underline underline-offset-4 hover:text-[#20376F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7A944]"

export default function PublikacjePage() {
  const [lead, ...articles] = publikacje
  return (
    <div className="min-h-screen bg-white text-[#111E41]">
      <Script id="publikacje-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>
      <Navbar />
      <main>
        <div className="mx-auto max-w-[1440px] px-5 py-9 sm:px-10 lg:px-14">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Nasze publikacje</h1>
          <p className="mt-3 text-lg text-slate-600">Artykuły radcy prawnego Krystiana Karpiuka o spółkach, KRS i reformie PKD 2025.</p>
          <article className="mt-7 grid overflow-hidden bg-[#101a30] text-white md:grid-cols-2">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="text-amber-300">{lead.wydawca} · <time dateTime={lead.data}>{lead.dataOpis}</time></p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight lg:text-5xl">{lead.tytul}</h2>
              <p className="mt-4 leading-relaxed text-slate-200">{lead.opis}</p>
              <a className="mt-6 self-start font-semibold underline underline-offset-8 hover:text-amber-300" href={lead.href} target="_blank" rel="noopener">Czytaj w {lead.wydawca}</a>
            </div>
            <div className="relative min-h-[185px] md:min-h-[340px]">
              <Image src={lead.image} fill priority sizes="(min-width: 768px) 50vw, 100vw" alt="" className="object-cover" />
            </div>
          </article>
          <section className="pb-6 pt-10">
            <h2 className="text-3xl font-bold tracking-tight">W mediach branżowych</h2>
            <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-2">
              {articles.map((p) => (
                <article key={p.href} className="grid items-start gap-4 border-b border-slate-200 pb-6 sm:grid-cols-[34%_1fr]">
                  <Image src={p.image} width={460} height={340} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 34vw, 100vw" className="aspect-[16/9] w-full object-cover sm:aspect-[4/3]" alt="" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">{p.wydawca} · <time dateTime={p.data}>{p.dataOpis}</time></p>
                    <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight sm:text-2xl"><a className="hover:underline" href={p.href} target="_blank" rel="noopener">{p.tytul}</a></h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.opis}</p>
                    {p.dostep && <p className="mt-2 text-sm font-medium">{p.dostep}</p>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <section className="bg-[#f3f5f8]">
          <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 lg:px-14">
            <h2 className="text-3xl font-bold tracking-tight">Analizy i poradniki ZmianaKRS</h2>
            <div className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_2fr]">
              <div><strong className="block text-6xl font-bold tracking-tight">240</strong>sprawdzonych wpisów KRS</div>
              <div className="grid gap-3">
                {materialy.map((m) => <Link key={m.href} href={m.href} className={link}>{m.label}</Link>)}
                <Link href="/uslugi/zmiana-kodow-pkd#wyszukiwarka" className={link}>Sprawdź swój kod PKD w wyszukiwarce</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#111E41] text-white">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
            <h2 className="text-2xl font-bold sm:text-3xl">Zleć zmianę w KRS</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#EEF2F9]">
              Przygotujemy dokumenty i złożymy wniosek do KRS w imieniu spółki.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {uslugi.map((u) => (
                <li key={u.href}>
                  <Link href={u.href} className="flex min-h-[52px] items-center justify-between rounded-md border border-[#3459A2] bg-[#20376F] px-4 py-3 font-semibold text-white transition hover:border-[#E7A944]">
                    {u.label}<span aria-hidden="true" className="ml-3 text-[#E7A944]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/kontakt" className="mt-8 inline-flex min-h-[52px] items-center rounded-md bg-[#E7A944] px-7 py-3 text-lg font-bold text-[#111E41] transition hover:brightness-95">
              Opisz sprawę
            </Link>
          </div>
        </section>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}
