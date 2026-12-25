import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { deviceDetails } from "@/data/hardware";
import styles from "./DeviceDetails.module.css";
import { DeviceDrawing } from "./DeviceDrawing";

export function DeviceDetails() {
  return (
    <section className={styles.section} aria-labelledby="devices-title">
      <div className="container container-wide">
        <SectionHeading
          id="devices-title"
          eyebrow="Device guide"
          title="What each device does"
          description="General guidance to help you plan your counter. Check with our team before you buy."
        />
        <ol className={styles.devices}>
          {deviceDetails.map(({ drawing, icon: Icon, name, text, checks }, index) => (
            <li key={name} className={styles.device}>
              <div className={styles.intro}>
                <span className={styles.number} aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.icon} aria-hidden>
                  <Icon size={32} />
                </span>
                <h3 className={styles.name}>{name}</h3>
                <p>{text}</p>
              </div>
              <div className={styles.card}>
                <div className={styles.picture}>
                  <DeviceDrawing device={drawing} className={styles.drawing} />
                </div>
                <dl className={styles.checks}>
                  {checks.map(({ label, value }) => (
                    <div key={label} className={styles.check}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
        <ButtonLink href="/contact">
          Ask about hardware <ArrowRight size={18} aria-hidden />
        </ButtonLink>
      </div>
    </section>
  );
}
