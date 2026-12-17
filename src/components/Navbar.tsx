"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLocale } from "@/context/LocaleContext";
import { SITE_LINKS, t, UI_COPY } from "@/data/content";
import styles from "./Navbar.module.css";

export function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const navItems = [
    { href: "#objects", label: UI_COPY.nav.objects },
    { href: "#collections", label: UI_COPY.nav.collections },
    { href: "#process", label: UI_COPY.nav.process },
    { href: "#custom", label: UI_COPY.nav.custom },
    { href: "#journal", label: UI_COPY.nav.journal },
  ];

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
      >
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.logoLink} aria-label="100KRAFT Home">
            <BrandMark showRegistered />
          </a>

          <nav aria-label="Primary navigation">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.navLink}>
                    {t(item.label, locale)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              id="locale-toggle"
              onClick={toggleLocale}
              className={styles.langToggle}
              aria-label="Switch language between Turkish and English"
            >
              {locale === "tr" ? "TR / EN" : "EN / TR"}
            </button>

            <a
              href={SITE_LINKS.store}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.storeLink}
            >
              <span>{t(UI_COPY.nav.store, locale)}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <a href="#contact" className={styles.ctaBtn}>
              {t(UI_COPY.nav.startProject, locale)}
            </a>

            <button
              type="button"
              id="mobile-menu-open"
              className={styles.menuBtn}
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={t(UI_COPY.nav.menu, locale)}
            >
              <Menu size={14} aria-hidden="true" />
              <span>{t(UI_COPY.nav.menu, locale)}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <div>
            <div className={styles.drawerTop}>
              <BrandMark showRegistered />
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setMenuOpen(false)}
              >
                <X size={14} aria-hidden="true" />
                <span>{t(UI_COPY.nav.close, locale)}</span>
              </button>
            </div>

            <nav className={styles.drawerNav} aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={styles.drawerLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(item.label, locale)}
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.drawerFooter}>
            <a
              href={SITE_LINKS.store}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light"
              onClick={() => setMenuOpen(false)}
            >
              <span>{t(UI_COPY.nav.store, locale)}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn-primary"
              onClick={() => setMenuOpen(false)}
            >
              {t(UI_COPY.nav.startProject, locale)}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
