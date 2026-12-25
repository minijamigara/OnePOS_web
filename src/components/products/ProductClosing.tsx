import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { brochure } from "@/data/brochure";
import { company } from "@/data/company";
import styles from "./ProductClosing.module.css";

interface ProductClosingProps {
  /** Short product name shown above the title. */
  label: string;
  icon: LucideIcon;
  /** The company name is placed between these two parts. */
  titleStart: string;
  titleEnd: string;
  description: string;
  /** Decorative illustration. */
  children: ReactNode;
}

/** Closing banner with the final call to action, shared by product pages. */
export function ProductClosing({
  label,
  icon: Icon,
  titleStart,
  titleEnd,
  description,
  children,
}: ProductClosingProps) {
  return (
    <section className={styles.section} aria-labelledby="closing-title">
      <Icon className={styles.watermark} strokeWidth={1.5} aria-hidden />
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <p className={styles.label}>
            <Icon size={18} aria-hidden /> {label}
          </p>
          <h2 id="closing-title" className={styles.title}>
            {titleStart} <span className={styles.brand}>{company.name}</span> {titleEnd}
          </h2>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <ButtonLink href="/contact" variant="light">
              Contact our team <ArrowRight size={18} aria-hidden />
            </ButtonLink>
            <ButtonLink href={brochure.href} variant="outline" download>
              Download the overview
            </ButtonLink>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
