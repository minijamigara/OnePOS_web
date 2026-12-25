import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { brochure } from "@/data/brochure";
import styles from "./ProductSupport.module.css";

interface ProductSupportProps {
  title: string;
  description: string;
  /** Path of a 960 × 672 image. */
  image: string;
  alt: string;
  points: { title: string; text: string }[];
}

/** Photo beside the ways a visitor can get help, shared by product pages. */
export function ProductSupport({ title, description, image, alt, points }: ProductSupportProps) {
  return (
    <section className={styles.section} aria-labelledby="help-title">
      <div className={`container container-wide ${styles.layout}`}>
        <Image
          src={image}
          alt={alt}
          width={960}
          height={672}
          sizes="(min-width: 960px) 48vw, 100vw"
          className={styles.image}
        />
        <div className={styles.content}>
          <h2 id="help-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
          <ul className={styles.points}>
            {points.map(({ title: pointTitle, text }) => (
              <li key={pointTitle} className={styles.point}>
                <h3 className={styles.pointTitle}>{pointTitle}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <ButtonLink href="/contact">Contact our team</ButtonLink>
            <a href={brochure.href} download className={styles.download}>
              Download the overview (PDF, {brochure.size})
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
