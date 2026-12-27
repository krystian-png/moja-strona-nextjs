import Link from 'next/link'
import { FileText, Handshake, Clock, type LucideIcon } from 'lucide-react'
import styles from "./home.module.css"

type Feature = {
  icon: LucideIcon
  title: string
  description: string
  href: string
}

const features: Feature[] = [
  {
    icon: Clock,
    title: 'Dostępność',
    description:
      'Obsługujemy klientów z całej Polski i przeprowadzamy zmiany wpisu w KRS w pełni online – bez względu na miejsce siedziby Twojej spółki.',
    href: '/uslugi',
  },
  {
    icon: Handshake,
    title: 'Profesjonalizm',
    description:
      'Nasz zespół to osoby z wieloletnim doświadczeniem które z sukcesem przerejestrowały setki podmiotów w KRS.',
    href: '/o-nas',
  },
  {
    icon: FileText,
    title: 'Prosty cennik',
    description:
      'Stosujemy jasny system wynagradzania, wiesz ile i za co zapłacisz przed zleceniem usługi zmiany wpisu w KRS.',
    href: '/cennik',
  },
]

export default function Features() {
  return (
    <section className={styles.section}><div className={styles.container}>
      <h2>Dlaczego przedsiębiorcy powierzają nam zmiany wpisów w KRS</h2><p>Od lat zajmujemy się zmianami danych spółek w KRS, rejestracją zmian zarządu, wspólników i adresów. Pomogliśmy setkom przedsiębiorców sprawnie przejść proces aktualizacji wpisu i ograniczyć ryzyko błędów formalnych.</p>
      <div className={styles.three}>{features.map(({ icon: Icon, title, description, href }) => (
        <div key={title} className={styles.feature}><span className={styles.icon}><Icon size={22} aria-hidden="true" /></span>
          <h3>{title}</h3><p>{description}</p><Link href={href}>Poznaj szczegóły</Link></div>))}</div>
    </div></section>
  )
}
