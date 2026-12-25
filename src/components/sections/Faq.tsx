import { Headset, Plus } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { faqs } from "@/data/home";
import { products } from "@/data/products";
import styles from "./Faq.module.css";

const facts = [
  { label: "Available now", value: products.map(({ name }) => name).join(", ") },
  { label: "Quick read", value: "Two-page overview" },
  { label: "First step", value: "Tell us how you work" },
];

export function Faq() {
  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.side}>
          <SectionHeading
            id="faq-title"
            eyebrow="Before you choose"
            title="Frequently asked questions"
            description="The things business owners often want to know first. If your question is not here, send it to our team."
          />
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              <Headset size={24} className={styles.cardIcon} aria-hidden />
              Still have a question?
            </h3>
            <p>We are happy to talk about your business and how OnePOS could fit.</p>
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
