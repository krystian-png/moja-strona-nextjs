import Link from "next/link"
import styles from "./home.module.css"

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <h1>Zmiana wpisu w KRS dla spółek – sprawnie, bezpiecznie i bez zbędnych formalności</h1>
        <div className={styles.text}><p>Wiemy, jak uciążliwe, czasochłonne i frustrujące bywa samodzielne składanie wniosku o zmianę wpisu w KRS. Przez ostatnie lata pomogliśmy setkom klientów z całej Polski sprawnie przejść przez ten proces, ograniczając ryzyko błędów, zwrotów i niepotrzebnych wezwań sądu.</p><p>Nie ma znaczenia, gdzie mieszkasz — działamy zdalnie, profesjonalnie i kompleksowo. Od przygotowania dokumentów po złożenie kompletnego wniosku elektronicznego i uzyskanie prawomocnego wpisu.</p><p>Zrobimy to za Ciebie kompleksowo i bezpiecznie: przygotujemy wszystkie dokumenty, wypełnimy i złożymy elektroniczny wniosek, dopilnujemy podpisów i zadbamy o kontakt z sądem rejestrowym — tak aby ograniczyć ryzyko zwrotów, poprawek i niepotrzebnych wezwań sądu.</p></div>
        <div className={styles.buttons}>
          <Link href="/uslugi" className={styles.primary}>Co robimy?</Link>
          <Link href="/o-nas" className={styles.secondary}>Jak działamy?</Link>
          <Link href="/cennik" className={styles.secondary}>Ile to kosztuje?</Link>
        </div>
      </div>
    </section>
  )
}
