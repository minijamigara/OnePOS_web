import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import styles from "./ProductHero.module.css";

interface ProductHeroProps {
  /** Short product name shown above the title. */
  label: string;
  title: string;
  /** Second part of the title, in the accent colour. */
  accent: string;
  description: string;
  highlights: string[];
  /** Illustration or screenshot beside the text. */
  children: ReactNode;
}

/** Opening section shared by product pages. */
export function ProductHero({
  label,
  title,
  accent,
  description,
  highlights,
  children,
}: ProductHeroProps) {
  return (
    <section className={`on-navy ${styles.hero}`} aria-labelledby="product-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <p className={styles.label}>{label}</p>
          <h1 id="product-title" className={styles.title}>
            {title} <span className={styles.accent}>{accent}</span>
          </h1>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <ButtonLink href="/contact">
              Contact us <ArrowRight size={18} aria-hidden />
            </ButtonLink>
            <ButtonLink href="#faq-title" variant="outline">
              Read common questions
            </ButtonLink>
          </div>
          <ul className={styles.highlights}>
            {highlights.map((highlight) => (
              <li key={highlight} className={styles.highlight}>
                <Check size={16} className={styles.check} aria-hidden /> {highlight}
              </li>
            ))}
          </ul>
        </div>
        {children}
      </div>
    </section>
  );
}
