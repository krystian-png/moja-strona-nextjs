import Link from "next/link"
import type { ReactNode } from "react"
import styles from "./home.module.css"

interface FAQItem {
  question: string
  answer: ReactNode
}

const faqItems: FAQItem[] = [
  {
    question: "Czym jest zmiana wpisu w KRS?",
    answer: (
      <p>
        Zmiana wpisu w Krajowym Rejestrze Sądowym (KRS) to aktualizacja danych
        ujawnionych w rejestrze przedsiębiorców – takich jak skład zarządu,
        sposób reprezentacji, umowa spółki (obejmująca m.in. firmę, siedzibę,
        kapitał zakładowy czy PKD), zmiana wspólników lub zgłoszenie prokury.
        Obowiązek aktualizacji wynika z ustawy o KRS i dotyczy każdej spółki
        wpisanej do rejestru.
      </p>
    ),
  },
  {
    question: "Jakie zmiany najczęściej zgłasza się do KRS?",
    answer: (
      <p>
        Najczęściej aktualizowane dane to: zmiana zarządu, powołanie lub
        odwołanie prokurenta, zmiana umowy spółki obejmująca m.in. firmę
        (nazwę), siedzibę, wysokość kapitału zakładowego, zmianę PKD oraz zmiana
        wspólników. Zmiana tych danych wymaga zgłoszenia ich do KRS, tak aby
        rejestr odzwierciedlał aktualny stan prawny spółki.
      </p>
    ),
  },
  {
    question: "Czy zmiana wpisu w KRS jest obowiązkowa?",
    answer: (
      <>
        <p>
          Tak. Każda zmiana danych ujawnionych w rejestrze przedsiębiorców musi
          zostać zgłoszona do KRS w terminie określonym przepisami. Brak
          zgłoszenia może prowadzić do odpowiedzialności osób reprezentujących
          spółkę.
        </p>
        <p className="mt-2">
          Więcej na ten temat przeczytasz w naszym artykule:{" "}
          <Link
            href="/artykul/obowiazek-aktualizacji-danych-krs-ryzyka-zaniechania"
            
          >
            Obowiązek aktualizacji danych KRS – ryzyka zaniechania
          </Link>
        </p>
      </>
    ),
  },
  {
    question: "Jak wygląda proces zmiany wpisu w KRS z Waszym udziałem?",
    answer: (
      <p>
        Szczegółowy opis krok po kroku znajdziesz w sekcji &bdquo;Jak
        działamy&rdquo; na stronie{" "}
        <Link
          href="/uslugi"
          
        >
          Usługi
        </Link>{" "}
        – tam przedstawiamy cały proces od pierwszego kontaktu, przez analizę
        sytuacji, po złożenie kompletnego wniosku do KRS.
      </p>
    ),
  },
  {
    question: "Czy mogę zgłosić zmianę w KRS samodzielnie?",
    answer: (
      <p>
        Tak, zmiany możesz dokonać samodzielnie przez system PRS lub – w
        określonych przypadkach – S24. Wymaga to jednak przygotowania poprawnych
        uchwał, wniosku i załączników, a także podpisania dokumentów podpisem
        kwalifikowanym lub Profilem Zaufanym. Błędny wniosek może skutkować
        zwrotem lub wezwaniem do uzupełnienia braków.
      </p>
    ),
  },
  {
    question: "Jakie dokumenty są potrzebne do zmiany danych w KRS?",
    answer: (
      <p>
        W zależności od rodzaju zmiany najczęściej wymagane są: uchwała
        wspólników lub odpowiedni dokument zarządu, tekst jednolity umowy spółki
        w przypadku zmian umowy oraz formularz PRS lub wniosek S24. Zakres
        dokumentacji zależy od rodzaju modyfikowanych danych.
      </p>
    ),
  },
  {
    question: "Jakie są konsekwencje braku aktualizacji danych w KRS?",
    answer: (
      <>
        <p>
          Brak terminowego zgłoszenia zmiany danych spółki w KRS może mieć kilka
          skutków. Po pierwsze, sąd może nałożyć na członków zarządu grzywnę za
          niedopełnienie obowiązku zgłoszeniowego (art. 24 i n. uKRS). Po
          drugie, kontrahenci, bank lub notariusz mogą odmówić dokonania
          czynności, jeśli dane w KRS są nieaktualne.
        </p>
        <p className="mt-2">
          Więcej na ten temat przeczytasz tutaj:{" "}
          <Link
            href="/artykul/obowiazek-aktualizacji-danych-krs-ryzyka-zaniechania"
            
          >
            Obowiązek aktualizacji danych KRS – ryzyka zaniechania
          </Link>
        </p>
      </>
    ),
  },
  {
    question:
      "Co składa się na całkowity koszt zmiany wpisu w rejestrze przedsiębiorców KRS?",
    answer: (
      <p>
        Na całkowity koszt zmiany wpisu w rejestrze przedsiębiorców KRS składają
        się: opłata sądowa, wynagrodzenie za naszą usługę, opłata skarbowa od
        pełnomocnictwa (jeżeli jest udzielane) oraz ewentualne opłaty
        notarialne. Szczegóły znajdziesz w zakładce{" "}
        <Link
          href="/cennik"
          
        >
          Cennik
        </Link>
        .
      </p>
    ),
  },
  {
    question:
      "Ile wynosi opłata sądowa za zmianę wpisu w rejestrze przedsiębiorców KRS?",
    answer: (
      <p>
        Opłata sądowa za zmianę wpisu w rejestrze przedsiębiorców KRS wynosi 250
        zł.
      </p>
    ),
  },
  {
    question: "Czy opłata skarbowa od pełnomocnictwa jest obowiązkowa?",
    answer: (
      <p>
        Tak, jeżeli zmiana wpisu jest dokonywana przez pełnomocnika, należy
        uiścić opłatę skarbową w wysokości 17 zł za pełnomocnictwo. Szczegóły
        znajdziesz w zakładce{" "}
        <Link
          href="/cennik"
          
        >
          Cennik
        </Link>
        .
      </p>
    ),
  },
  {
    question: "Jak ustalane jest wynagrodzenie za obsługę wniosku o zmianę wpisu?",
    answer: (
      <p>
        Wysokość wynagrodzenia zależy od zakresu zmian i nakładu pracy, a
        szczegółowe stawki znajdziesz w zakładce{" "}
        <Link
          href="/cennik"
          
        >
          Cennik
        </Link>
        .
      </p>
    ),
  },
  {
    question: "Co jeszcze może wpływać na koszt zmiany wpisu w KRS?",
    answer: (
      <p>
        Jeżeli dana czynność wymaga aktu notarialnego (np. zmiana umowy spółki
        poza S24), do opłaty sądowej i wynagrodzenia za naszą usługę dochodzą
        jeszcze opłaty notarialne. Są to odrębne koszty, które nie są częścią
        opłaty sądowej, ale wpływają na całkowity koszt całej operacji dla
        spółki.
      </p>
    ),
  },
]

export default function FAQ() {
  return (
    <section className={styles.faqSection} data-testid="faq-section"><div className={`${styles.container} ${styles.faqGrid}`}>
      <div><h2>Najczęściej zadawane pytania</h2><p>Odpowiedzi na pytania dotyczące zmian w KRS, kosztów i procesu zgłoszenia.</p></div>
      <div className={styles.faq}>{faqItems.map(({ question, answer }) => (
        <details key={question}><summary><h3>{question}</h3></summary>{answer}</details>))}</div>
    </div></section>
  )
}
