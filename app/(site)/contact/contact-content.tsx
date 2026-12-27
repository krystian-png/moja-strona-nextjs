import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import InlineContactForm from "../uslugi/_components/InlineContactForm"
import styles from "./contact.module.css"

const contactDetails = [
  {
    icon: Phone,
    title: "Telefon",
    value: "+48 572 234 779",
    href: "tel:+48572234779",
  },
  {
    icon: Mail,
    title: "E-mail",
    value: "biuro@zmianakrs.pl",
    href: "mailto:biuro@zmianakrs.pl",
  },
  {
    icon: Clock,
    title: "Godziny kontaktu",
    value: "Pon.–pt. 8:00–18:00",
  },
  {
    icon: MapPin,
    title: "Adres kancelarii",
    value: "ul. Wschodnia 24/3, 62-030 Luboń",
    helper: "Krystian Karpiuk Kancelaria Radcy Prawnego, NIP: 669-217-69-58",
  },
]

export default function ContactPageContent() {
  return (
    <main>
      <header className={styles.hero}>
        <div className={styles.container}>
          <h1>
            Skontaktuj się z nami
          </h1>
          <p className={styles.lead}>
            Potrzebujesz pomocy w sprawach KRS? Opisz swoją sprawę — odpowiemy
            i przedstawimy możliwe rozwiązania.
          </p>
        </div>
      </header>

      <div className={styles.section}>
        <div className={`${styles.container} ${styles.grid}`}>
          <section aria-labelledby="contact-form-heading" className={styles.formCard}>
            <h2 id="contact-form-heading">
              Wyślij zapytanie
            </h2>
            <InlineContactForm className="max-w-none" />
          </section>

          <aside aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">
              Porozmawiajmy o Twojej sprawie
            </h2>
            <p>
              Pomagamy przedsiębiorcom i biurom rachunkowym w zmianach wpisów
              KRS, przygotowaniu dokumentów spółek i obowiązkach rejestrowych.
            </p>

            <div className={styles.details}>
              {contactDetails.map(({ icon: Icon, title, value, href, helper }) => (
                <div key={title} className={styles.detail}>
                  <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                    {helper ? <p className={styles.helper}>{helper}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <section aria-label="Zakres pomocy" className={styles.tinted}>
        <div className={styles.container}>
          <p>
            Wspieramy spółki m.in. przy zmianie zarządu, adresu, umowy spółki,
            aktualizacji danych w KRS i przygotowaniu wniosków rejestrowych.
            Poznaj nasze{" "}
            <Link href="/uslugi">
              usługi zmian wpisu w KRS
            </Link>{" "}
            lub sprawdź{" "}
            <Link href="/cennik">
              cennik obsługi KRS
            </Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
