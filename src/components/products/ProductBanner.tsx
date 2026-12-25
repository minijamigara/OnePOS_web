import Image from "next/image";
import styles from "./ProductBanner.module.css";

interface ProductBannerProps {
  /** Use \n to start a sentence on a new line. */
  title: string;
  /** Path of a 1024 × 600 image, ideally toned to blend with navy. */
  image: string;
  alt: string;
}

/** Wide photo with a short line of text, shared by product pages. */
export function ProductBanner({ title, image, alt }: ProductBannerProps) {
  return (
    <section className={styles.section} aria-labelledby="banner-title">
      <div className="container container-wide">
        <div className={styles.banner}>
          <h2 id="banner-title" className={styles.title}>
            {title}
          </h2>
          <Image
            src={image}
            alt={alt}
            width={1024}
            height={600}
            sizes="(min-width: 960px) 62vw, 100vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
