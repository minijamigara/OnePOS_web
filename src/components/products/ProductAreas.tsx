import { Check, Headset } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import styles from "./ProductAreas.module.css";

interface ProductAreasProps {
  title: string;
  description: string;
  /** The first area gets the large tile. Seven fill the layout. */
  areas: { title: string; points: string[] }[];
}

/** Tiled overview of what a product covers, shared by product pages. */
export function ProductAreas({ title, description, areas }: ProductAreasProps) {
  return (
    <section className={styles.section} aria-labelledby="areas-title">
      <div className="container container-wide">
        <div className={styles.heading}>
          <h2 id="areas-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
        <ul className={styles.grid}>
          {areas.map(({ title: areaTitle, points }, index) => {
            const number = String(index + 1).padStart(2, "0");
            return (
              <li key={areaTitle} className={`${styles.tile} ${index === 0 ? "on-navy" : ""}`}>
                <span className={styles.number} aria-hidden>
                  {number}
                </span>
                <div className={styles.body}>
                  <h3 className={styles.tileTitle}>{areaTitle}</h3>
                  <ul className={styles.points}>
                    {points.map((point) => (
                      <li key={point} className={styles.point}>
                        <Check size={18} className={styles.check} aria-hidden /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
                {index === 0 && (
                  <span className={styles.watermark} aria-hidden>
                    {number}
                  </span>
                )}
              </li>
            );
          })}
          <li className={`${styles.tile} ${styles.contact}`}>
            <Headset size={40} aria-hidden />
            <h3 className={styles.tileTitle}>Not sure what you need?</h3>
            <ButtonLink href="/contact" variant="outline">
              Talk to our team
            </ButtonLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
