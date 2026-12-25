"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import type { NavLink } from "@/data/navigation";
import styles from "./NavDropdown.module.css";
import { useDisclosure } from "./useDisclosure";

export function NavDropdown({ label, links }: { label: string; links: NavLink[] }) {
  const { open, setOpen, rootRef, buttonRef, onBlur } = useDisclosure<HTMLDivElement>();
  const menuId = useId();

  return (
    <div ref={rootRef} className={styles.root} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown size={16} className={styles.icon} aria-hidden />
      </button>
      <ul id={menuId} className={styles.menu} hidden={!open}>
        {links.map(({ label: linkLabel, href }) => (
          <li key={href}>
            <Link href={href} className={styles.link} onClick={() => setOpen(false)}>
              {linkLabel}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
