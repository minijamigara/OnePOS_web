import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className={`on-navy ${styles.hero}`}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children}
      </div>
    </section>
  );
}
