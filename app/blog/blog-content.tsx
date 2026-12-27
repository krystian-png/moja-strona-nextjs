import Image from "next/image";
import Link from "next/link";
import BlogMore from "./BlogMore";
import styles from "./blog.module.css";

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  imageUrl?: string;
  imageAlt?: string;
  publishedAt: string;
  href?: string;
}

interface BlogContentProps {
  articles: Article[];
}

const seoContent = `Blog – poradniki i artykuły o zmianach wpisu w KRS
Zapraszamy do naszego bloga, w którym dzielimy się praktycznymi poradami i aktualnościami dotyczącymi zmian wpisu w Krajowym Rejestrze Sądowym (KRS). Znajdziesz tutaj artykuły wyjaśniające, jak skutecznie przygotować wniosek o zmianę w KRS, jak zmienić dane spółki w KRS czy jak złożyć elektroniczne zgłoszenie zmian do KRS przez system S24.
Publikujemy praktyczne przewodniki krok po kroku, dzięki którym dowiesz się, jak przebiega zmiana zarządu w KRS, zmiana umowy spółki KRS, zmiana PKD, adresu siedziby czy kapitału zakładowego. Wyjaśniamy również zasady sporządzania uchwał do KRS oraz przygotowywania kompletnych dokumentów rejestrowych spółki.
O czym piszemy na blogu?
• zmiana wpisu w KRS – poradniki i przykłady
• wniosek o zmianę w KRS – jak go przygotować  
• elektroniczne zgłoszenie zmian do KRS – system S24
• zmiana danych spółki w KRS – PKD, adres, kapitał, wspólnicy
• przygotowanie uchwał i dokumentów do KRS
• obsługa wniosków KRS dla spółek i biur rachunkowych
• aktualności i zmiany w przepisach dotyczących KRS
Dlaczego warto czytać naszego bloga?
Naszym celem jest nie tylko oferowanie profesjonalnej obsługi wniosków KRS, ale także dzielenie się wiedzą i doświadczeniem. Chcemy, aby każdy przedsiębiorca i każde biuro rachunkowe mogło lepiej zrozumieć procesy związane z aktualizacją danych w KRS i mieć pewność, że działa zgodnie z obowiązującymi przepisami prawa.
Zachęcamy do regularnego odwiedzania naszego bloga i korzystania z naszych materiałów – pomożemy Ci lepiej przygotować się do zmiany wpisu w KRS i uniknąć kosztownych błędów.`;

const isExternalUrl = (url: string) => /^https?:\/\//.test(url);

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("pl-PL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function BlogContent({ articles }: BlogContentProps) {
  const hasArticles = Array.isArray(articles) && articles.length > 0;

  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div>
            <h1>Blog KRS - Przewodnik po zmianach wpisu w KRS</h1>
            <h2 className={styles.subtitle}>Przydatne artykuły o formalnościach i zmianach w rejestrze KRS dla przedsiębiorców, księgowych i biur rachunkowych</h2>
          </div>
          <div>
            <p>
            Na naszym blogu znajdziesz artykuły poświęcone tematyce zmian w Krajowym Rejestrze Sądowym oraz zagadnieniom związanym z funkcjonowaniem spółek. Oprócz artykułów oferujemy również{" "}
            <Link href="/uslugi">
              profesjonalne usługi zmian wpisu w KRS
            </Link>{" "}
            i{" "}
            <Link href="/cennik">
              przejrzyste cennik obsługi KRS
            </Link>
            .
            </p>
            <p>
            Publikujemy treści o charakterze ogólnym, dotyczące m.in. aktualizacji danych w KRS, zmian w umowie spółki czy kwestii organizacyjnych związanych z prowadzeniem działalności w formie spółki handlowej. Zapraszamy do lektury – być może znajdziesz tu informacje, które Cię zainteresują. Poznaj także naszą{" "}
            <Link href="/o-nas">
              historię i doświadczenie
            </Link>{" "}
            lub{" "}
            <Link href="/kontakt">
              skontaktuj się z nami
            </Link>{" "}
            w sprawie konkretnego wniosku o zmianę w KRS.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="nasze-publikacje" className={styles.publications}>
        <div className={styles.container}>
          <div>
            <h2 id="nasze-publikacje">Nasze publikacje</h2>
            <p>Artykuły radcy prawnego Krystiana Karpiuka w mediach branżowych: Buduj E-Commerce, Transport Manager, ITwiz, Wiadomości Handlowe i Inżynier Budownictwa.</p>
          </div>
          <Link href="/publikacje" className={styles.primary}>Zobacz publikacje →</Link>
        </div>
      </section>

      <div className={styles.tinted}>
        <div className={`${styles.container} ${styles.cards}`}>
          {hasArticles ? (
            articles.map((article) => (
              <Link key={article.id} href={article.href ?? `/artykul/${article.slug}`} className={styles.card}>
                <div className={styles.text}>
                  <div className={styles.tag}>{article.category}</div>
                  <h3>{article.title}</h3>
                </div>
                {article.imageUrl ? (
                  <Image
                    src={article.imageUrl}
                    alt={article.imageAlt ?? article.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className={styles.cover}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    unoptimized={isExternalUrl(article.imageUrl)}
                  />
                ) : null}
                <p>{article.excerpt}</p>
                <div className={styles.meta}>
                  <span>{formatDate(article.publishedAt)}</span>
                  <span className={styles.read}>Czytaj więcej →</span>
                </div>
              </Link>
            ))
          ) : (
            <div className={styles.card}>
              <h3>Brak artykułów</h3>
              <p>Artykuły zostaną wkrótce opublikowane.</p>
            </div>
          )}
        </div>
      </div>

      <BlogMore content={seoContent} />
    </>
  );
}
