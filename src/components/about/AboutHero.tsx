import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";
import { aboutHero } from "@/data/about";
import { company } from "@/data/company";
import { products } from "@/data/products";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <section className={`on-navy ${styles.section}`} aria-labelledby="about-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>About {company.name}</p>
          <h1 id="about-title" className={styles.title}>
            {aboutHero.title}
          </h1>
          <p className={styles.description}>{aboutHero.description}</p>
          <ButtonLink href="/contact">
            Contact us <ArrowRight size={18} aria-hidden />
          </ButtonLink>
        </div>
        <div className={styles.portfolio}>
          <h2 className={styles.brand}>
            {company.name} <span className={styles.brandNote}>Our portfolio</span>
          </h2>
          <ul className={styles.branches}>
            {products.map(({ name, summary, href }) => (
              <li key={href} className={styles.branch}>
                <Link href={href} className={styles.product}>
                  <span>
                    <span className={styles.name}>{name}</span>
                    {summary}
                  </span>
                  <ArrowRight size={22} className={styles.icon} aria-hidden />
                </Link>
              </li>
            ))}
            <li className={styles.branch}>
              <div className={styles.next}>
                <span>
                  <span className={styles.name}>More industries</span>
                  The portfolio is designed to grow, one kind of business at a time.
                </span>
                <Plus size={22} className={styles.icon} aria-hidden />
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
