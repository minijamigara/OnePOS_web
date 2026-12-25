import { ArrowUp, MessageCircle } from "lucide-react";
import Link from "next/link";
import { SocialLinks } from "@/components/common/SocialLinks";
import { brochure } from "@/data/brochure";
import { company } from "@/data/company";
import { productLinks } from "@/data/navigation";
import { policies } from "@/data/policies";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Products",
    links: productLinks,
  },
  {
    title: "Explore",
    links: [
      { label: "Software workflow", href: "/#workflow-title" },
      { label: "Why OnePOS", href: "/#comparison-title" },
      { label: "Common questions", href: "/#faq-title" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={`on-navy ${styles.footer}`}>
      <div className={`container container-wide ${styles.layout}`}>
        <div className={styles.brand}>
          <p className={styles.logo}>{company.name}</p>
          <p className={styles.tagline}>Software for everyday businesses</p>
          <p className={styles.text}>{company.description}</p>
          <Link href="/contact" className={styles.contact}>
            <span className={styles.contactIcon}>
              <MessageCircle size={20} aria-hidden />
            </span>
            <span>
              <span className={styles.contactLabel}>Have a question?</span>
              <span className={styles.contactAction}>Contact our team</span>
            </span>
          </Link>
          <SocialLinks className={styles.social} />
        </div>

        <div className={styles.divider}>
          {/* Browsers treat #top as the start of the page. */}
          <a href="#top" className={styles.goUp}>
            <ArrowUp size={16} aria-hidden /> Go up
          </a>
        </div>

        <nav aria-label="Footer" className={styles.columns}>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className={styles.columnTitle}>{title}</h2>
              <ul className={styles.links}>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className={styles.columnTitle}>Resources</h2>
            <ul className={styles.links}>
              <li>
                <a href={brochure.href} download>
                  Company overview (PDF)
                </a>
              </li>
              <li>
                <a href={brochure.shareUrl}>Share on WhatsApp</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className={`container container-wide ${styles.bottom}`}>
        <p className={styles.text}>© {company.name}</p>
        <ul className={styles.policies}>
          {policies.map(({ id, title }) => (
            <li key={id}>
              <Link href={`/about#${id}`}>{title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
