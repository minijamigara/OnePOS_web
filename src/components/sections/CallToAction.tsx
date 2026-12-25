import { ArrowRight, Check, FileDown } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { brochure } from "@/data/brochure";
import { laundryPos } from "@/data/products";
import styles from "./CallToAction.module.css";
import { GarmentTag } from "./GarmentTag";

export function CallToAction() {
  return (
    <section className={`on-navy ${styles.section}`} aria-labelledby="cta-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <h2 id="cta-title" className={styles.title}>
            Ready to simplify your working day?
          </h2>
          <p className={styles.tagline}>
            Less admin. Happier customers. <span className={styles.accent}>Start with OnePOS.</span>
          </p>
          <div className={styles.actions}>
            <ButtonLink href="/contact">
              Contact us <ArrowRight size={18} aria-hidden />
            </ButtonLink>
            <ButtonLink href={laundryPos.href} variant="outline">
              Explore {laundryPos.name}
            </ButtonLink>
          </div>
          <p className={styles.note}>
            <Check size={20} className={styles.noteIcon} aria-hidden />
            Tell us how your business works and we will take it from there.
          </p>
          <a href={brochure.href} download className={styles.download}>
            <FileDown size={20} className={styles.noteIcon} aria-hidden />
            <span>
              <span className={styles.downloadText}>Not ready yet? Take the company overview</span>{" "}
              PDF, {brochure.size}
            </span>
          </a>
        </div>
        <GarmentTag />
      </div>
    </section>
  );
}
