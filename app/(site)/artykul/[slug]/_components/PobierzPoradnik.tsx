import { Download } from "lucide-react"
import styles from "../leak.module.css"

export const poradnikPdf = "/poradniki/zanim-wyciekna-dane-poradnik-zmianakrs.pdf"

export default function PobierzPoradnik({ id, tytul, opis }: { id?: string; tytul: string; opis: string }) {
  return (
    <aside className={styles.download} id={id} aria-label="Poradnik do pobrania">
      <img src="/poradniki/zanim-wyciekna-dane-okladka.jpg" alt="Okładka poradnika „Zanim wyciekną dane Twoich klientów”" width={640} height={905} loading="lazy" />
      <div>
        <strong className={styles.downloadTitle}>{tytul}</strong>
        <p>{opis}</p>
        <a className={styles.button} href={poradnikPdf} download><Download aria-hidden="true" size={20} />Pobierz PDF</a>
        <small>10 stron, bez podawania adresu e-mail</small>
      </div>
    </aside>
  )
}
