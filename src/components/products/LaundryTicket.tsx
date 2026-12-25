import { Check } from "lucide-react";
import { company } from "@/data/company";
import { laundryExampleTicket } from "@/data/laundry-pos";
import styles from "./LaundryTicket.module.css";

/** Decorative printer and sample order ticket, hidden from assistive technology. */
export function LaundryTicket() {
  const { title, details } = laundryExampleTicket;

  return (
    <div className={styles.wrapper} aria-hidden>
      <div className={styles.printer}>
        <span>{company.name}</span>
        <span className={styles.light} />
        <span className={styles.slot} />
      </div>
      <div className={styles.paper}>
        <p className={styles.brand}>{company.name}</p>
        <p className={styles.caption}>Sample order</p>
        <p className={styles.title}>{title}</p>
        {details.map(({ label, value }) => (
          <p key={label} className={styles.detail}>
            <span>{label}</span>
            <span className={styles.dots} />
            <span className={styles.value}>{value}</span>
          </p>
        ))}
        <div className={styles.foot}>
          <span className={styles.barcode} />
          <span className={styles.done}>
            <Check size={22} strokeWidth={3} />
          </span>
        </div>
      </div>
    </div>
  );
}
