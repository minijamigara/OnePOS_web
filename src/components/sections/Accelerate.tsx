"use client";

import { ChevronsRight, Headset, MonitorCheck, Timer } from "lucide-react";
import { useState } from "react";
import styles from "./Accelerate.module.css";
import { SpeedGauge } from "./SpeedGauge";

const SEGMENTS = Array.from({ length: 10 }, (_, index) => index);

const steps = [
  {
    icon: Timer,
    title: "Quick to pick up",
    text: "Clear, focused screens help your team learn the basics and get to work.",
    filled: 3,
  },
  {
    icon: MonitorCheck,
    title: "Made for your industry",
    text: "Each product follows the way a particular business works, so there is less to work around.",
    filled: 7,
  },
  {
    icon: Headset,
    title: "People to talk to",
    text: "Tell us how you work and what you need. We will help you find the right place to start.",
    filled: 10,
  },
];

export function Accelerate() {
  // Pointing at a card moves the decorative gauge; no information depends on it.
  const [level, setLevel] = useState(steps.length);

  return (
    <section className={styles.section} aria-labelledby="accelerate-title">
      <div className="container container-wide">
        <div className={`on-navy ${styles.panel}`}>
          <div className={styles.top}>
            <div className={styles.intro}>
              <p className={styles.eyebrow}>
                <ChevronsRight size={18} aria-hidden /> Built for busy days
              </p>
              <h2 id="accelerate-title" className={styles.title}>
                <span className={styles.accent}>Pick up speed </span>
                <span>across your business with OnePOS.</span>
              </h2>
              <p className={styles.description}>
                Spend less effort on routine tasks and keep your attention on customers.
              </p>
            </div>
            <SpeedGauge level={level} />
          </div>

          <ol className={styles.cards}>
            {steps.map(({ icon: Icon, title, text, filled }, index) => (
              <li key={title} className={styles.card} onMouseEnter={() => setLevel(index + 1)}>
                <div className={styles.cardTop} aria-hidden>
                  <span className={styles.icon}>
                    <Icon size={26} />
                  </span>
                  <span className={styles.number}>{index + 1}</span>
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
                <div className={styles.meter} aria-hidden>
                  {SEGMENTS.map((segment) => (
                    <span key={segment} className={segment < filled ? styles.filled : undefined} />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
