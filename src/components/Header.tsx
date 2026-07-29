"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Mail, MoreHorizontal, X as XIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
  x: XIcon,
};

const SCROLL_THRESHOLD = 64;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > SCROLL_THRESHOLD;
      setScrolled(next);
      if (!next) setMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [menuOpen]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
      <motion.header
        layout
        transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.6 }}
        className={[
          "pointer-events-auto flex items-center border border-white/10 bg-base-200/80 shadow-lg shadow-black/30 backdrop-blur-md",
          scrolled
            ? "gap-3 rounded-full px-3 py-2"
            : "w-full max-w-4xl justify-between gap-6 rounded-[28px] px-4 py-2.5 sm:px-5",
        ].join(" ")}
      >
        <motion.a layout href="#top" className="flex items-center gap-3">
          <span className="relative inline-flex shrink-0">
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-white/10"
              priority
            />
            {siteConfig.isAvailable && (
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-base-200 bg-success" />
            )}
          </span>
          <motion.span
            layout
            className="whitespace-nowrap text-sm font-semibold tracking-tight text-base-content"
          >
            {siteConfig.name}
          </motion.span>
        </motion.a>

        <AnimatePresence initial={false} mode="popLayout">
          {!scrolled ? (
            <motion.div
              key="full-nav"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-5"
            >
              <nav className="flex items-center gap-5">
                {siteConfig.nav.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1 text-sm text-base-content/70 transition-colors hover:text-base-content"
                  >
                    {item.label}
                    {item.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                ))}
              </nav>
              <span className="h-5 w-px bg-white/10" aria-hidden />
              <div className="flex items-center gap-3">
                {siteConfig.socials.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-base-content/70 transition-colors hover:text-base-content"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="compact-menu"
              ref={menuRef}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full text-base-content/70 transition-colors hover:bg-white/5 hover:text-base-content"
              >
                <MoreHorizontal className="h-[18px] w-[18px]" />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-11 w-52 rounded-2xl border border-white/10 bg-base-200/95 p-2 shadow-xl shadow-black/40 backdrop-blur-md"
                  >
                    <nav className="flex flex-col">
                      {siteConfig.nav.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-base-content/80 transition-colors hover:bg-white/5 hover:text-base-content"
                        >
                          {item.label}
                          {item.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                        </a>
                      ))}
                    </nav>
                    <div className="mt-1 flex items-center gap-1 border-t border-white/10 px-2 pt-2">
                      {siteConfig.socials.map((social) => {
                        const Icon = iconMap[social.icon];
                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-base-content/70 transition-colors hover:bg-white/5 hover:text-base-content"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
}
