import { Download, MessageCircle } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { brochure } from "@/data/brochure";
import { reasons, workflow } from "@/data/home";
import styles from "./Brochure.module.css";

// Describes the PDF itself: update with brochure/brochure.html.
const contents = [
  { value: 2, label: "Pages to read" },
  { value: workflow.length, label: "Laundry order stages" },
  { value: reasons.length, label: "Reasons to choose us" },
  { value: 3, label: "Common questions" },
];

export function Brochure() {
  return (
    <section className={styles.section} aria-labelledby="brochure-title">
      <div className="container container-wide">
        <div className={`on-navy ${styles.panel}`}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              Company overview <span className={styles.meta}>PDF, {brochure.size}</span>
            </p>
            <h2 id="brochure-title" className={styles.title}>
              Get to know OnePOS in two pages
            </h2>
            <p className={styles.description}>
              Who we are, how Laundry POS works and why it could suit you. Read it now or share it
              with your team.
            </p>
            <ul className={styles.stats}>
              {contents.map(({ value, label }) => (
                <li key={label} className={styles.stat}>
                  <span className={styles.value}>{value}</span> {label}
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <ButtonLink href={brochure.href} download>
                <Download size={18} aria-hidden /> Download PDF
              </ButtonLink>
              <ButtonLink href={brochure.shareUrl} variant="outline">
                <MessageCircle size={18} aria-hidden /> Send on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className={styles.preview} aria-hidden>
            <Image
              src="/images/common/brochure/page-2.webp"
              alt=""
              width={793}
              height={1122}
              sizes="280px"
              className={`${styles.page} ${styles.back}`}
            />
            <Image
              src="/images/common/brochure/page-1.webp"
              alt=""
              width={793}
              height={1122}
              sizes="280px"
              className={`${styles.page} ${styles.front}`}
            />
            <span className={styles.badge}>PDF</span>
          </div>
        </div>
      </div>
    </section>
  );
}
