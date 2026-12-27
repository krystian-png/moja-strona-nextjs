import Link from "next/link"
import { ArrowRight, FileText, ListChecks, MapPin, UserCheck, Users } from "lucide-react"

import styles from "@/app/(site)/uslugi/uslugi.module.css"

type LandingServicesProps = {
  title?: string
  className?: string
}

const serviceCards = [
  {
    title: "Zmiana zarządu spółki z o.o.",
    description: "Powołanie, odwołanie lub rezygnacja członka zarządu oraz zgłoszenie zmiany do KRS.",
    href: "/uslugi/zmiana-zarzadu-spolki-zoo",
    ariaLabel: "Zmiana zarządu spółki z o.o. – usługa obsługi wniosku KRS",
    icon: Users,
  },
  {
    title: "Zmiana adresu spółki z o.o.",
    description: "Zmiana siedziby lub adresu spółki wraz z przygotowaniem dokumentów i zgłoszeniem do KRS.",
    href: "/uslugi/zmiana-adresu-spolki-zoo",
    ariaLabel: "Zmiana adresu spółki z o.o. – usługa obsługi wniosku KRS",
    icon: MapPin,
  },
  {
    title: "Zmiana wspólnika spółki z o.o.",
    description: "Zbycie udziałów oraz aktualizacja listy wspólników i zgłoszenie zmiany do KRS.",
    href: "/uslugi/zmiana-wspolnika-spolki-zoo",
    ariaLabel: "Zmiana wspólnika spółki z o.o. – usługa obsługi wniosku KRS",
    icon: Users,
  },
  {
    title: "Zmiana umowy spółki z o.o.",
    description: "Zmiana treści umowy spółki wraz z przygotowaniem dokumentów i wpisem do KRS.",
    href: "/uslugi/zmiana-umowy-spolki-zoo",
    ariaLabel: "Zmiana umowy spółki z o.o. – usługa obsługi wniosku KRS",
    icon: FileText,
  },
  {
    title: "Prokura w spółce z o.o.",
    description: "Ustanowienie prokury, zmiana prokurenta i wykreślenie prokurenta z KRS.",
    href: "/uslugi/prokurent-krs",
    ariaLabel: "Prokura w spółce z o.o. – usługa obsługi wniosku KRS",
    icon: UserCheck,
  },
  {
    title: "Zmiana kodów PKD w KRS",
    description: "Sprawdzimy, jakie kody PKD 2025 wpisze system po 31 grudnia 2026 r., i zgłosimy potrzebną zmianę do KRS.",
    href: "/uslugi/zmiana-kodow-pkd",
    ariaLabel: "Zmiana kodów PKD w KRS – usługa obsługi wniosku KRS",
    icon: ListChecks,
  },
] as const

export default function LandingServices({
  title = "Najczęściej wybierane zmiany danych spółki w KRS",
  className,
}: LandingServicesProps) {
  return (
    <section className={className ?? styles.tinted}>
      <div className={styles.container}>
        <h2>{title}</h2>
        <div className={styles.cards}>
          {serviceCards.map(({ icon: Icon, ...card }) => (
            <Link key={card.href} href={card.href} aria-label={card.ariaLabel} className={styles.card}>
              <span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className={styles.more}>Sprawdź usługę <ArrowRight size={18} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
