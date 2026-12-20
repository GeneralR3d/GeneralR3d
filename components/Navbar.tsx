"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const navItems = [
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Publications", href: "/publications" },
  { label: "Writing", href: "/blog" },
];

export function Navbar() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/" && pathname !== "/work") return;

    function redirectLegacyWorkLink() {
      const { hash } = window.location;
      if (hash === "#projects") {
        window.location.replace(`${basePath}/projects`);
      } else if (hash === "#experience" || pathname === "/work") {
        window.location.replace(`${basePath}/experience`);
      }
    }

    redirectLegacyWorkLink();
    window.addEventListener("hashchange", redirectLegacyWorkLink);
    return () => window.removeEventListener("hashchange", redirectLegacyWorkLink);
  }, [pathname]);

  return (
    <header className="site-sidebar">
      <nav aria-label="Main navigation">
        <Link
          href="/"
          aria-label="Ding Ren home"
          aria-current={pathname === "/" ? "page" : undefined}
          className="site-nav-link site-wordmark"
        >
          [DR]
        </Link>

        <ul className="site-nav-links">
          {navItems.map((item) => {
            const current = pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current}
                  className="site-nav-link"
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
