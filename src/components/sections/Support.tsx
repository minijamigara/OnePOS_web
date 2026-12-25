import { CircleQuestionMark, Lightbulb, MessageCircle, Settings } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import styles from "./Support.module.css";

const icons = [MessageCircle, CircleQuestionMark, Settings, Lightbulb];

export function Support() {
  return (
    <section className={styles.section} aria-labelledby="support-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <SectionHeading
            id="support-title"
            eyebrow="Here to help"
            title="Talk it through with our team"
            description="Choosing new software is a big step. Tell us about your business and we will help you work out whether OnePOS is right for you."
          />
          <div className={styles.help}>
            <p className={styles.question}>Need help?</p>
            <div className={styles.icons} aria-hidden>
              {icons.map((Icon, index) => (
                <span key={index} className={styles.icon}>
                  <Icon size={20} />
                </span>
              ))}
            </div>
            <ButtonLink href="/contact">Contact our team</ButtonLink>
          </div>
        </div>
        <Image
          src="/images/common/support.webp"
          alt="Two people working through a plan at a desk with laptops"
          width={1400}
          height={980}
          sizes="(min-width: 960px) 45vw, 100vw"
          className={styles.image}
        />
      </div>
    </section>
  );
}
