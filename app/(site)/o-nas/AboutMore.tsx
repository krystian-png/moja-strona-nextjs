"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import styles from "./o-nas.module.css"

export default function AboutMore({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false)
  const paragraphs = content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

  return (
    <section id="about" className={styles.more}>
      <div className={styles.container}>
        <h3 className="sr-only">{title}</h3>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="about-seo-content">
          <span>{title}</span>
          <ChevronDown size={22} aria-hidden="true" className={open ? styles.up : undefined} />
        </button>
        {open && <div id="about-seo-content">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>}
      </div>
    </section>
  )
}
