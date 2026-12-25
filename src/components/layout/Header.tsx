import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { navigation } from "@/data/navigation";
import styles from "./Header.module.css";

// Contact is shown as the button on the right instead of a plain link.
const links = navigation.filter(({ href }) => href !== "/contact");

export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image src="/logo.svg" alt={company.name} width={120} height={32} unoptimized />
      </Link>
      <nav aria-label="Main" className={styles.nav}>
        <ul className={styles.links}>
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.corner}>
        <Link href="/contact" className={styles.cta}>
          Contact us
          <span className={styles.ctaIcon}>
            <ArrowUpRight size={16} aria-hidden />
          </span>
        </Link>
      </div>
    </header>
  );
}
