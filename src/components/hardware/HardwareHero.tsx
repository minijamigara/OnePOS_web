import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { devices, hardwareHero } from "@/data/hardware";
import styles from "./HardwareHero.module.css";
import { HardwareIllustration } from "./HardwareIllustration";

export function HardwareHero() {
  return (
    <section className={`on-navy ${styles.section}`} aria-labelledby="hardware-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.content}>
          <h1 id="hardware-title" className={styles.title}>
            {hardwareHero.title}
          </h1>
          <p className={styles.description}>{hardwareHero.description}</p>
          <ButtonLink href="/contact">
            Let’s talk <ArrowRight size={18} aria-hidden />
          </ButtonLink>
        </div>
        <HardwareIllustration />
        <ol className={styles.devices}>
          {devices.map(({ name, job }, index) => (
            <li key={name} className={styles.device}>
              <span className={styles.number} aria-hidden>
                {index + 1}
              </span>
              <span>
                <span className={styles.name}>{name}</span>
                {job}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
