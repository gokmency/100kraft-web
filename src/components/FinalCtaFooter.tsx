"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { CUSTOM_SERVICES, SITE_LINKS, t, UI_COPY } from "@/data/content";
import { BrandMark } from "./BrandMark";
import styles from "./FinalCtaFooter.module.css";

interface FinalCtaFooterProps {
  selectedServiceId: string;
  onScopeChange: (serviceId: string) => void;
}

export function FinalCtaFooter({
  selectedServiceId,
  onScopeChange,
}: FinalCtaFooterProps) {
  const { locale } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState(false);

  const scope = selectedServiceId || "tile-furniture";
  const copy = UI_COPY.sections.cta;

  const scopeOptions = [
    {
      id: "tile-furniture",
      label: {
        tr: "Karo Mobilya (Y / H Koleksiyon veya Özel Ölçü)",
        en: "Tile Furniture (Y / H Collection or Custom)",
      },
    },
    {
      id: "concrete-wall",
      label: {
        tr: "Beton Duvar Panelleri & Özel Kalıp",
        en: "Concrete Wall Panels & Custom Casting",
      },
    },
    {
      id: "fleck-objects",
      label: {
        tr: "FLECK & Küçük Seri Dekoratif Objeler",
        en: "FLECK & Small-Batch Decor Objects",
      },
    },
    ...CUSTOM_SERVICES.map((s) => ({ id: s.id, label: s.title })),
  ];

  const activeScopeLabel =
    scopeOptions.find((o) => o.id === scope)?.label[locale] ?? scope;

  const buildBriefText = () => {
    return [
      `100KRAFT Proje Talebi`,
      `Ad / Marka: ${name || "-"}`,
      `E-posta: ${email || "-"}`,
      `Konu: ${activeScopeLabel}`,
      `Notlar: ${notes || "-"}`,
    ].join("\n");
  };

  const handleWhatsApp = () => {
    const url = `${SITE_LINKS.whatsapp}?text=${encodeURIComponent(
      buildBriefText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors
    }
    setFeedback(true);
    setTimeout(() => setFeedback(false), 5000);
    const subject = encodeURIComponent(`100KRAFT Brief — ${activeScopeLabel}`);
    const body = encodeURIComponent(text);
    window.location.href = `mailto:${SITE_LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className={styles.ctaSection}>
        <div className={`container ${styles.ctaGrid}`}>
          <div data-reveal>
            <span className="eyebrow-mono">
              {copy.index} — {t(copy.eyebrow, locale)}
            </span>
            <h2 className={styles.bigTitle}>{t(copy.title, locale)}</h2>
            <p className={styles.ctaLead}>{t(copy.lead, locale)}</p>

            <div className={styles.directChannels}>
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className={styles.channelRow}
              >
                <span className="eyebrow-mono">EMAIL</span>
                <span className={styles.channelVal}>
                  <span>{SITE_LINKS.email}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelRow}
              >
                <span className="eyebrow-mono">WHATSAPP</span>
                <span className={styles.channelVal}>
                  <span>{SITE_LINKS.phoneDisplay}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelRow}
              >
                <span className="eyebrow-mono">INSTAGRAM</span>
                <span className={styles.channelVal}>
                  <span>@100kraft</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
              <a
                href={SITE_LINKS.store}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelRow}
              >
                <span className="eyebrow-mono">STORE</span>
                <span className={styles.channelVal}>
                  <span>store.100kraft.com</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          <form onSubmit={handleEmail} className={styles.formBox} data-reveal>
            <div className={styles.fieldRow}>
              <label className={styles.field}>
                <span className="eyebrow-mono">
                  {t(copy.form.nameLabel, locale)}
                </span>
                <input
                  type="text"
                  id="brief-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t(copy.form.namePlaceholder, locale)}
                  className={styles.input}
                />
              </label>

              <label className={styles.field}>
                <span className="eyebrow-mono">
                  {t(copy.form.emailLabel, locale)}
                </span>
                <input
                  type="email"
                  id="brief-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t(copy.form.emailPlaceholder, locale)}
                  className={styles.input}
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className="eyebrow-mono">
                {t(copy.form.serviceLabel, locale)}
              </span>
              <select
                id="brief-scope"
                value={scope}
                onChange={(e) => onScopeChange(e.target.value)}
                className={styles.select}
              >
                {scopeOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {t(opt.label, locale)}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span className="eyebrow-mono">
                {t(copy.form.notesLabel, locale)}
              </span>
              <textarea
                id="brief-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t(copy.form.notesPlaceholder, locale)}
                className={styles.textarea}
              />
            </label>

            <div className={styles.formActions}>
              <button
                type="button"
                id="brief-whatsapp-btn"
                onClick={handleWhatsApp}
                className="btn-primary"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t(copy.form.sendWhatsapp, locale)}</span>
              </button>
              <button
                type="submit"
                id="brief-email-btn"
                className="btn-secondary"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{t(copy.form.sendEmail, locale)}</span>
              </button>
            </div>

            {feedback && (
              <div className={styles.feedbackNote} role="status">
                <Check size={14} aria-hidden="true" />
                <span>{t(copy.form.copiedFeedback, locale)}</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div>
              <div className={styles.footerBrand}>
                <BrandMark showRegistered />
              </div>
              <p className={styles.footerTagline}>
                {t(copy.footer.tagline, locale)}
              </p>
            </div>

            <div>
              <span className="eyebrow-mono-light">INDEX</span>
              <ul className={styles.footerList}>
                <li>
                  <a href="#objects" className={styles.footerLink}>
                    {t(UI_COPY.nav.objects, locale)}
                  </a>
                </li>
                <li>
                  <a href="#collections" className={styles.footerLink}>
                    {t(UI_COPY.nav.collections, locale)}
                  </a>
                </li>
                <li>
                  <a href="#process" className={styles.footerLink}>
                    {t(UI_COPY.nav.process, locale)}
                  </a>
                </li>
                <li>
                  <a href="#custom" className={styles.footerLink}>
                    {t(UI_COPY.nav.custom, locale)}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_LINKS.configurator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerLink}
                  >
                    <span>3D Kendin Yap</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="eyebrow-mono-light">ATELIER</span>
              <ul className={styles.footerList}>
                <li>
                  <span className={styles.footerLink}>
                    {t(copy.footer.location, locale)}
                  </span>
                </li>
                <li>
                  <a
                    href={SITE_LINKS.store}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerLink}
                  >
                    <span>store.100kraft.com</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerLink}
                  >
                    <span>@100kraft</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_LINKS.email}`}
                    className={styles.footerLink}
                  >
                    {SITE_LINKS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span className="eyebrow-mono-light">
              © 2026 100KRAFT · ANTALYA
            </span>
            <a href="#top" className={styles.footerLink}>
              <span>{t(copy.footer.backToTop, locale)}</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
