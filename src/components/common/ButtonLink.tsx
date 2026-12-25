import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  href: string;
  /** "outline" is for navy and teal surfaces, "light" for teal ones. */
  variant?: "primary" | "outline" | "light";
  /** Save the linked file instead of opening it. */
  download?: boolean;
  children: ReactNode;
}

export function ButtonLink({ href, variant = "primary", download, children }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;

  // Files and other sites are not app routes, so they use a plain anchor.
  if (download || href.startsWith("https://")) {
    return (
      <a href={href} download={download} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
