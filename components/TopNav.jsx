"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/buttons", label: "01 Buttons" },
  { href: "/forms", label: "02 Forms" },
  { href: "/feedback", label: "03 Feedback" },
  { href: "/navigation", label: "04 Navigation" },
];

/* Sticky lesson nav. usePathname() highlights the current lesson. */
export default function TopNav() {
  const pathname = usePathname();
  return (
    <nav className="topnav">
      <div className="topnav__inner">
        <Link href="/" className="home">← Kit home</Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
