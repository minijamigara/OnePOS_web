import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/common/SocialLinks";
import { company } from "@/data/company";
import styles from "./Header.module.css";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image src="/logo.svg" alt={company.name} width={120} height={32} unoptimized />
      </Link>
      <MainNav />
      <div className={styles.corner}>
        <SocialLinks className={styles.social} />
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
