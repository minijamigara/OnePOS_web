import { Check } from "lucide-react";
import { company } from "@/data/company";
import { laundryPos } from "@/data/products";
import styles from "./GarmentTag.module.css";

const rows = [
  { label: "Made for", value: "Laundry businesses" },
  { label: "Covers", value: "Drop-off to pickup" },
  { label: "Made by", value: company.name },
];

/** Decorative swing tag, hidden from assistive technology. */
export function GarmentTag() {
  return (
    <div className={styles.wrapper} aria-hidden>
      <svg viewBox="0 0 120 110" fill="none" className={styles.string}>
        <path d="M4 108C10 60 50 20 116 4" />
      </svg>
      <div className={styles.tag}>
        <span className={styles.hole} />
        <div className={styles.top}>
          <span className={styles.brand}>{company.name}</span>
          <span className={styles.code}>Sample tag</span>
        </div>
        <p className={styles.title}>{laundryPos.name}</p>
        <div className={styles.barcode}>
          <span className={styles.scan} />
          <span className={styles.stamp}>
            <Check size={16} /> Ready
          </span>
        </div>
        <div className={styles.rows}>
          {rows.map(({ label, value }) => (
            <p key={label} className={styles.row}>
              <span>{label}</span>
              <span className={styles.dots} />
              <span className={styles.value}>{value}</span>
            </p>
          ))}
        </div>
        <div className={styles.bottom}>
          <span>Next step</span>
          <span className={styles.next}>Say hello</span>
        </div>
      </div>
    </div>
  );
}
