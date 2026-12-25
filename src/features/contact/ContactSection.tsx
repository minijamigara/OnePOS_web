import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import {
  address,
  channels,
  formEmail,
  placeholderAddress,
  placeholderChannels,
} from "@/data/contact";
import { ContactForm } from "./ContactForm";
import styles from "./ContactSection.module.css";

const tips = [
  "What kind of business you run",
  "How you handle orders and payments today",
  "What you would most like to make easier",
];

export function ContactSection() {
  const isDevelopment = process.env.NODE_ENV === "development";
  const isPreview = channels.length === 0 && isDevelopment;
  const rows = isPreview ? placeholderChannels : channels;
  const place = isPreview ? placeholderAddress : address;

  return (
    <section className={`on-navy ${styles.section}`} aria-labelledby="contact-title">
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.direct}>
          <h1 id="contact-title" className={styles.title}>
            Talk to our team
          </h1>
          <p className={styles.description}>
            Tell us about your business and we will talk through how {company.name} could fit.
          </p>
          {rows.length > 0 && (
            <ul className={styles.channels}>
              {rows.map(({ kind, label, value }) => {
                const Icon = kind === "phone" ? Phone : Mail;
                const content = (
                  <>
                    <span className={styles.icon} aria-hidden>
                      <Icon size={20} />
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelLabel}>{label}</span>
                      <span className={styles.value}>{value}</span>
                    </span>
                    <ArrowRight size={20} className={styles.arrow} aria-hidden />
                  </>
                );
                const href =
                  kind === "phone" ? `tel:${value.replace(/[^\d+]/g, "")}` : `mailto:${value}`;

                return (
                  <li key={label} className={styles.channel}>
                    {isPreview ? (
                      <div className={styles.row}>{content}</div>
                    ) : (
                      <a href={href} className={styles.row}>
                        {content}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {place && (
            <address className={styles.address}>
              <MapPin size={20} className={styles.accent} aria-hidden /> {place}
            </address>
          )}
          <div className={styles.tips}>
            <h2 className={styles.tipsTitle}>Helpful things to tell us</h2>
            <ul className={styles.tipList}>
              {tips.map((tip) => (
                <li key={tip} className={styles.tip}>
                  <Check size={20} className={styles.accent} aria-hidden /> {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className={styles.printer} aria-hidden>
            <span>{company.name}</span>
            <span className={styles.light} />
            <span className={styles.slot} />
          </div>
          <div className={styles.paper}>
            <h2 className={styles.formTitle}>
              Send us a <span className={styles.formAccent}>message</span>
            </h2>
            {formEmail || isDevelopment ? (
              <>
                <p className={styles.formNote}>
                  Fill this in and your email app will open with the message ready to send.
                </p>
                <ContactForm email={formEmail} />
              </>
            ) : (
              <p>Our contact form is coming soon.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
