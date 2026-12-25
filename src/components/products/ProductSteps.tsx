import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import styles from "./ProductSteps.module.css";

interface ProductStepsProps {
  /** Short product name shown above the title. */
  label: string;
  title: string;
  description: string;
  /** Five steps fit on one row on desktop. */
  steps: { icon: LucideIcon; title: string; text: string }[];
}

/** Getting-started steps on a line that fills on scroll, shared by product pages. */
export function ProductSteps({ label, title, description, steps }: ProductStepsProps) {
  return (
    <section className={styles.section} aria-labelledby="steps-title">
      <div className="container container-wide">
        <p className={styles.labels}>
          <span className={styles.label}>{label}</span>
          <span>Getting started</span>
          <span className={styles.count}>{steps.length} steps</span>
        </p>
        <div className={styles.heading}>
          <h2 id="steps-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title: stepTitle, text }, index) => (
            <li
              key={stepTitle}
              className={styles.step}
              style={{ "--step": index } as CSSProperties}
            >
              <div className={styles.track} aria-hidden>
                <span className={styles.marker}>
                  <Icon size={24} />
                </span>
                <span className={styles.line} />
                {index === steps.length - 1 && <span className={styles.live}>Live</span>}
              </div>
              <div className={styles.body}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3 className={styles.stepTitle}>{stepTitle}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
