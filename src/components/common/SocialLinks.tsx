import type { ReactNode } from "react";
import { company } from "@/data/company";
import { socialPages, type SocialNetwork } from "@/data/social";
import styles from "./SocialLinks.module.css";

// Lucide no longer includes brand logos. These shapes come from its earlier releases (ISC licence).
const logos: Record<SocialNetwork, ReactNode> = {
  Facebook: (
    <path
      d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
      fill="currentColor"
      stroke="none"
    />
  ),
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
    </>
  ),
  YouTube: (
    <path
      d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17M10 15l5-3-5-3z"
      fill="currentColor"
      fillRule="evenodd"
      stroke="none"
    />
  ),
};

export function SocialLinks({ className = "" }: { className?: string }) {
  const isDevelopment = process.env.NODE_ENV === "development";
  const pages = socialPages.filter(({ url }) => url || isDevelopment);

  if (pages.length === 0) return null;

  return (
    <ul className={`${styles.links} ${className}`}>
      {pages.map(({ network, url }) => {
        const logo = (
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            {logos[network]}
          </svg>
        );

        return (
          <li key={network}>
            {url ? (
              <a href={url} aria-label={`${company.name} on ${network}`} className={styles.link}>
                {logo}
              </a>
            ) : (
              <span title={`Add the ${network} address in src/data/social.ts`} className={styles.link}>
                {logo}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
