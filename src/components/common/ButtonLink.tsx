import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={styles.button}>
      {children}
    </Link>
  );
}
