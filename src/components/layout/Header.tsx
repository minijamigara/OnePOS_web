import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { navigation } from "@/data/navigation";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <Image src="/logo.svg" alt={company.name} width={120} height={32} unoptimized />
        </Link>
        <nav aria-label="Main">
          <ul className={styles.links}>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
