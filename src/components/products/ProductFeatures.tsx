import type { LucideIcon } from "lucide-react";
import { company } from "@/data/company";
import styles from "./ProductFeatures.module.css";

interface ProductFeaturesProps {
  /** Short product name shown above the title. */
  label: string;
  title: string;
  description: string;
  features: { icon: LucideIcon; title: string; text: string }[];
}

/** Feature cards hanging from rails, shared by product pages. */
export function ProductFeatures({ label, title, description, features }: ProductFeaturesProps) {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.labels}>
            <span className={styles.label}>{label}</span>
            <span className={styles.count}>{features.length} features</span>
          </p>
          <h2 id="features-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
        <ul className={styles.rack}>
          {features.map(({ icon: Icon, title: featureTitle, text }, index) => (
            <li key={featureTitle} className={styles.slot}>
              <div className={styles.hanging}>
                <svg viewBox="0 0 24 76" fill="none" className={styles.hook} aria-hidden>
                  <path d="M4 12a8 8 0 1 1 13 6c-3 2-5 4-5 8v44" />
                </svg>
                <div className={styles.card}>
                  <span className={styles.hole} />
                  <div className={styles.top} aria-hidden>
                    <span className={styles.icon}>
                      <Icon size={24} />
                    </span>
                    <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{featureTitle}</h3>
                  <p>{text}</p>
                  <div className={styles.stub} aria-hidden>
                    <span className={styles.barcode} />
                    <span>{company.name}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
