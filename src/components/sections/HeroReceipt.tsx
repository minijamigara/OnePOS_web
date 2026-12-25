import { company } from "@/data/company";
import { exampleReceipt } from "@/data/home";
import styles from "./HeroReceipt.module.css";

const itemCount = exampleReceipt.reduce((total, { quantity }) => total + quantity, 0);

/** Decorative printer and sample receipt, hidden from assistive technology. */
export function HeroReceipt() {
  return (
    <div className={styles.wrapper} aria-hidden>
      <div className={styles.printer}>
        <span>Receipt printer</span>
        <span className={styles.light} />
        <span className={styles.slot} />
      </div>
      <div className={styles.paper}>
        <p className={styles.brand}>** {company.name} **</p>
        <p className={styles.caption}>Sample receipt</p>
        <div className={styles.lines}>
          {exampleReceipt.map(({ label, quantity }) => (
            <p key={label} className={styles.line}>
              <span>{label}</span>
              <span>{quantity}</span>
            </p>
          ))}
        </div>
        <p className={`${styles.line} ${styles.total}`}>
          <span>Items</span>
          <span>{itemCount}</span>
        </p>
        <p className={`${styles.line} ${styles.total}`}>
          <span>Status</span>
          <span className={styles.paid}>Paid</span>
        </p>
        <div className={styles.barcode} />
      </div>
    </div>
  );
}
