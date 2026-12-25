import { ArrowRight, Headset } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { comparison, reasons } from "@/data/home";
import styles from "./Comparison.module.css";

export function Comparison() {
  return (
    <section className={styles.section} aria-labelledby="comparison-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.intro}>
          <SectionHeading
            id="comparison-title"
            eyebrow="Less admin. More control."
            title="Your business is busy. Your software should be simple."
            description="Still relying on paper tickets, spreadsheets or tools that don't fit? OnePOS brings your everyday work into one place."
          />
        </div>
        <div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Before OnePOS</th>
                <th scope="col">With OnePOS</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ before, after }) => (
                <tr key={before}>
                  <td>
                    <s className={styles.before}>{before}</s>
                  </td>
                  <td className={styles.after}>
                    <ArrowRight size={16} className={styles.arrow} aria-hidden />
                    {after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className={styles.cards}>
            {reasons.map((reason, index) => (
              <li key={reason} className={styles.card}>
                <span className={styles.number} aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{reason}</p>
              </li>
            ))}
            <li className={`on-navy ${styles.card} ${styles.support}`}>
              <h3 className={styles.supportTitle}>
                <Headset size={24} className={styles.supportIcon} aria-hidden />
                Have a question?
              </h3>
              <ButtonLink href="/contact">Talk to our team</ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
