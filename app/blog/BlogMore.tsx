"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import styles from "./blog.module.css"

export default function BlogMore({ content }: { content: string }) {
  const [open, setOpen] = useState(false)

  return (
    <section id="blog" aria-labelledby="blog-seo-content-toggle" className={styles.more}>
      <div className={styles.container}>
        <button type="button" id="blog-seo-content-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="blog-seo-content">
          <span>Więcej o naszych usługach KRS</span>
          <ChevronDown size={22} aria-hidden="true" className={open ? styles.up : undefined} />
        </button>
        {open && <div id="blog-seo-content"><p>{content}</p></div>}
      </div>
    </section>
  )
}
