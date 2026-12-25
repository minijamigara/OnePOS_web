import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { aboutStory } from "@/data/about";
import styles from "./AboutStory.module.css";

export function AboutStory() {
  const { title, paragraphs, image, alt } = aboutStory;

  return (
    <section className={styles.section} aria-labelledby="story-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.picture}>
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 960px) 45vw, 100vw"
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <SectionHeading id="story-title" eyebrow="Why we build this way" title={title} />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
