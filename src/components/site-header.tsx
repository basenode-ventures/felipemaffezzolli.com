"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE, navItems } from "@/lib/site";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        {SITE.name}
      </Link>
      <nav aria-label="Principal">
        <ul className={styles.list}>
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
