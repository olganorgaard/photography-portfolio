"use client";

import Link from "next/link";
import { useRef } from "react";

export function MobileNav() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");

  return (
    <details className="mobile-nav" ref={menuRef}>
      <summary aria-label="Open navigation"><span></span><span></span></summary>
      <nav aria-label="Mobile navigation">
        <Link href="/" onClick={closeMenu}>Home</Link>
        <Link href="/portfolio" onClick={closeMenu}>Portfolio</Link>
        <Link href="/prices" onClick={closeMenu}>Prices</Link>
        <Link href="/contact" onClick={closeMenu}>Contact me</Link>
      </nav>
    </details>
  );
}
