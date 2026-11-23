"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import { Menu } from "lib/shopify/types";
import { SHOW_SOFTWARE_IT_NAV_LINK } from "lib/constants";

const defaultMenu: Menu[] = [
  { title: "About", path: "/" },
  { title: "All Work", path: "/all-work" },
  { title: "My Methodology", path: "/my-methodology" },
  { title: "Digital Tool", path: "/digital-tool" },
];

function NavbarContent() {
  const pathname = usePathname();
  const menu = defaultMenu;
  const desktopMenu = menu.filter((item) => item.title !== "Home");

  const isActiveLink = (path: string) => {
    if (path === "/") return pathname === "/";
    const normalizedPath = path.replace(/\$/, "");
    return pathname === normalizedPath || pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md relative flex items-center justify-between px-5 md:px-8 lg:px-20 py-3 md:py-4">
      <div className="flex w-full items-center justify-between">
        {/* 左侧: Logo + 菜单 */}
        <div className="flex items-center gap-4 md:gap-6 min-w-0">
          <Link href="/" prefetch={true} className="flex items-center shrink-0">
            <span className="text-lg sm:text-xl md:text-lg whitespace-nowrap leading-none">
              <span className="font-normal">Chenxue</span>{" "}
              <span className="font-bold">Branny</span>
            </span>
          </Link>
          {menu.length ? (
            <ul className="hidden gap-6 text-sm md:flex md:items-center">
              {desktopMenu.map((item: Menu) => {
                const isActive = isActiveLink(item.path);
                return (
                  <li key={item.title}>
                    <Link
                      href={item.path}
                      prefetch={true}
                      className={`relative underline-offset-4 transition-colors pb-1 group ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-neutral-300"
                      }`}
                    >
                      {item.title}
                      <span
                        className={`absolute bottom-0 left-0 h-[1px] bg-black dark:bg-white transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {/* 右侧: 外部链接 + 社交图标 + 手机菜单 */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <div className="block md:hidden">
            <Suspense fallback={null}>
              <MobileMenu menu={menu} />
            </Suspense>
          </div>
          {/* Software.it Link — hidden for now; set SHOW_SOFTWARE_IT_NAV_LINK to true to show it again. */}
          {SHOW_SOFTWARE_IT_NAV_LINK && (
          <Link
            href="https://software.it"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-base text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <span>Software.it</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </Link>
          )}
          {/* GitHub */}
          <Link
            href="https://github.com/AIB612"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </Link>
          {/* LinkedIn */}
          <Link
            href="https://ch.linkedin.com/in/princessbranny"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md h-14" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
