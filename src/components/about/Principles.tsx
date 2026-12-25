import { SectionHeading } from "@/components/common/SectionHeading";
import { principles } from "@/data/about";
import styles from "./Principles.module.css";

export function Principles() {
  return (
    <section className={styles.section} aria-labelledby="principles-title">
      <div className="container container-wide">
        <SectionHeading
          id="principles-title"
          eyebrow="How we work"
          title="What guides our products"
          description="Four simple ideas we come back to when we decide what to build."
        />
        <ul className={styles.cards}>
          {principles.map(({ icon: Icon, title, text }) => (
            <li key={title} className={styles.card}>
              <span className={styles.icon} aria-hidden>
                <Icon size={26} />
              </span>
              <h3 className={styles.title}>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
