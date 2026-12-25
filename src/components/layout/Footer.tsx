import { company } from "@/data/company";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>© {company.name}</p>
      </div>
    </footer>
  );
}
