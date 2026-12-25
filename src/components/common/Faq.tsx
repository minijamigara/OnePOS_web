import { Headset, Plus } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import styles from "./Faq.module.css";

interface FaqProps {
  eyebrow: string;
  description: string;
  /** Short line in the contact card. */
  invitation: string;
  facts: readonly { label: string; value: string }[];
  faqs: readonly { question: string; answer: string }[];
  /** Pick the one that differs from the section above. */
  background?: "white" | "tinted";
}

export function Faq({
  eyebrow,
  description,
  invitation,
  facts,
  faqs,
  background = "tinted",
}: FaqProps) {
  return (
    <section className={`${styles.section} ${styles[background]}`} aria-labelledby="faq-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.side}>
          <SectionHeading
            id="faq-title"
            eyebrow={eyebrow}
            title="Frequently asked questions"
            description={description}
          />
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              <Headset size={24} className={styles.cardIcon} aria-hidden />
              Still have a question?
            </h3>
            <p>{invitation}</p>
            <dl className={styles.facts}>
              {facts.map(({ label, value }) => (
                <div key={label} className={styles.fact}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/contact">Ask our team</ButtonLink>
          </div>
        </div>
        <div className={styles.list}>
          {/* The shared name lets the browser keep one answer open at a time. */}
          {faqs.map(({ question, answer }, index) => (
            <details key={question} name="faq" open={index === 0} className={styles.item}>
              <summary className={styles.question}>
                {question}
                <Plus size={22} className={styles.icon} aria-hidden />
              </summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
