"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { navigation, productLinks } from "@/data/navigation";
import styles from "./MainNav.module.css";
import { NavDropdown } from "./NavDropdown";
import { useDisclosure } from "./useDisclosure";

/** Main menu: a row of links on wide screens, a menu button on phones and tablets. */
export function MainNav() {
  const { open, setOpen, rootRef, buttonRef, onBlur } = useDisclosure<HTMLElement>();
  const Icon = open ? X : Menu;

  return (
    <nav ref={rootRef} aria-label="Main" className={styles.nav} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        <Icon size={24} aria-hidden />
      </button>
      <ul
        id="main-menu"
        className={`${styles.links} ${open ? styles.open : ""}`}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
      >
        {navigation.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Link href={href} className={styles.link}>
                {label}
              </Link>
            ) : (
              <NavDropdown label={label} links={productLinks} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
