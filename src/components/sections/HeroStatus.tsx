import { exampleOrders } from "@/data/home";
import styles from "./HeroStatus.module.css";

export function HeroStatus() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.layout}>
        <svg viewBox="0 0 180 200" className={styles.device} aria-hidden>
          <rect x="2" y="2" width="176" height="196" rx="14" className={styles.frame} />
          <rect x="14" y="14" width="152" height="172" rx="6" className={styles.screen} />
          <path d="M14 20a6 6 0 0 1 6-6h12v172H20a6 6 0 0 1-6-6Z" className={styles.sidebar} />
          <g className={styles.block}>
            <rect x="42" y="26" width="34" height="26" rx="4" />
            <rect x="83" y="26" width="34" height="26" rx="4" />
            <rect x="124" y="26" width="34" height="26" rx="4" />
          </g>
          <g className={styles.bar}>
            <rect x="48" y="130" width="14" height="40" rx="2" />
            <rect x="70" y="106" width="14" height="64" rx="2" />
            <rect x="92" y="118" width="14" height="52" rx="2" />
            <rect x="114" y="88" width="14" height="82" rx="2" />
            <rect x="136" y="74" width="14" height="96" rx="2" />
          </g>
        </svg>
        <div className={styles.content}>
          <div className={styles.header}>
            <p className={styles.title}>Today&rsquo;s orders</p>
            <span className={styles.badge}>Example</span>
          </div>
          <dl className={styles.stats}>
            {exampleOrders.map(({ label, value }) => (
              <div key={label} className={styles.stat}>
                <dt>{label}:</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>Follow each order from drop-off to pickup</p>
        </div>
      </div>
    </div>
  );
}
