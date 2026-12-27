import Link from "next/link"
import styles from "./home.module.css"
export default function Trust() {
  return (<>
    <section className={styles.warm}><div className={styles.container}>
      <h2>Profesjonalna obsługa zmian w KRS</h2>
      <div className={styles.three}>
        <div><h3>Aktualizacja danych w KRS – obowiązek, którego nie warto odkładać</h3><p>Zmiana danych w Krajowym Rejestrze Sądowym to prawny obowiązek każdej spółki ujawnionej w rejestrze.
          Brak aktualizacji może skutkować grzywną, odpowiedzialnością zarządu oraz odmową dokonania czynności
          przez kontrahentów, bank czy notariusza.</p></div>
        <div><h3>Kompleksowa obsługa zmian w KRS</h3><p>Oferujemy pełne wsparcie przy aktualizacji wpisu w KRS – od przygotowania uchwał i wymaganych dokumentów,
          przez złożenie elektronicznego wniosku w PRS lub S24, aż po uzyskanie postanowienia sądu. Obsługujemy m.in.
          zmianę zarządu, adresu, PKD, wspólników, danych rejestrowych oraz{" "}
          <Link href="/uslugi" >
            zmianę umowy spółki KRS
          </Link>.</p></div>
        <div><h3>Profesjonalne wsparcie na każdym etapie postępowania</h3><p>Działamy szybko, rzetelnie i zgodnie z obowiązującymi przepisami. Jeśli potrzebujesz pomocy w przygotowaniu
          lub złożeniu wniosku o zmianę wpisu, sprawdź{" "}
          <Link href="/cennik" >
            cennik usług KRS
          </Link>{" "}
          lub{" "}
          <Link href="/kontakt" >
            skontaktuj się z nami
          </Link>.</p></div>
      </div>
    </div></section>
    <section className={styles.band}><div className={`${styles.container} ${styles.cta}`}>
      <div><p className={styles.ctaText}>Skorzystaj z naszego doświadczenia i ogranicz ryzyko błędów – powierz wpis zmian w KRS specjalistom.</p>
      <div className={styles.links}><Link href="/blog">Blog</Link><Link href="/o-nas">O nas</Link><Link href="/ksiegowi">Współpraca z księgowymi</Link></div></div>
      <Link href="/kontakt" className={styles.primary}>Skontaktuj się z nami</Link>
    </div></section></>
  )
}
