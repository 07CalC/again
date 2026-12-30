"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/writing", label: "writing" },
  { href: "/inside", label: "inside" },
  { href: "/projects", label: "projects" },
  { href: "/shelf", label: "shelf" },
  { href: "/now", label: "now" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const sidebar = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => sidebar.current?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <header className="z-50 bg-bg sm:sticky sm:top-0">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="site-nav">
          <Link href="/" className="wordmark" aria-label="CalC — home">
            <Image src="/cat.svg" alt="" width={36} height={30} unoptimized />
            calc<span>_</span>
          </Link>

          <div className="nav-links ml-auto">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-nav"
                aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 md:ml-5">
            <ThemeToggle />
            <button
              type="button"
              className="menu-button md:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => {
                sidebar.current?.showModal();
                setOpen(true);
              }}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </nav>
      <dialog
        ref={sidebar}
        id="mobile-menu"
        className="sidebar"
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="min-h-full px-6">
          <div className="flex h-[70px] items-center justify-between border-b border-line">
            <span className="voice-label">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              className="menu-button"
              onClick={() => sidebar.current?.close()}
            >
              <X size={23} />
            </button>
          </div>
          <nav aria-label="Mobile">
            {[{ href: "/", label: "home" }, ...links].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => sidebar.current?.close()}
                aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
              >
                <Image
                  src={href === "/" ? "/cat.svg" : `${href}.png`}
                  width={44}
                  height={33}
                  loading="eager"
                  fetchPriority="low"
                  unoptimized
                  alt=""
                  className="h-8 w-11 object-contain [image-rendering:pixelated]"
                />
                {label}
                <ArrowRight size={17} className="ml-auto" />
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
