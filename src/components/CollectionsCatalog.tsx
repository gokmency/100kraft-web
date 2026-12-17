"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { COLLECTIONS, t, UI_COPY } from "@/data/content";
import styles from "./CollectionsCatalog.module.css";

export function CollectionsCatalog() {
  const { locale } = useLocale();
  const [activeId, setActiveId] = useState(COLLECTIONS[0].id);

  const active =
    COLLECTIONS.find((c) => c.id === activeId) ?? COLLECTIONS[0];
  const copy = UI_COPY.sections.collections;

  return (
    <section id="collections" className={styles.section}>
      <div className="container">
        <header className="section-header" data-reveal>
          <div>
            <span className="eyebrow-mono">
              {copy.index} — {t(copy.eyebrow, locale)}
            </span>
          </div>
          <div>
            <h2 className="section-title">{t(copy.title, locale)}</h2>
            <p className="section-lead">{t(copy.lead, locale)}</p>
          </div>
        </header>

        <div className={styles.catalogLayout}>
          <div
            className={styles.indexList}
            role="tablist"
            aria-label={t(copy.eyebrow, locale)}
          >
            {COLLECTIONS.map((col) => {
              const isActive = col.id === active.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  id={`collection-tab-${col.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveId(col.id)}
                  className={`${styles.indexBtn} ${
                    isActive ? styles.indexBtnActive : ""
                  }`}
                >
                  <span className={styles.indexNum}>{col.index}</span>
                  <div>
                    <span className={styles.indexTitle}>
                      {t(col.title, locale)}
                    </span>
                    <span className={styles.indexSub}>
                      {t(col.countLabel, locale)}
                    </span>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div
            className={styles.plate}
            role="tabpanel"
            aria-labelledby={`collection-tab-${active.id}`}
          >
            <div className={styles.plateHeroGrid}>
              <div className={styles.leadFrame}>
                <img
                  src={active.leadImage}
                  alt={t(active.title, locale)}
                  className={styles.leadImg}
                  loading="lazy"
                />
              </div>
              <div className={styles.thumbCol}>
                {active.thumbImages.map((src, i) => (
                  <div key={src} className={styles.thumbFrame}>
                    <img
                      src={src}
                      alt={`${t(active.title, locale)} detail ${i + 1}`}
                      className={styles.thumbImg}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.plateInfo}>
              <div>
                <span className="eyebrow-mono">
                  {active.index} · {t(active.subtitle, locale)}
                </span>
                <p className={styles.plateDesc} style={{ marginTop: "0.75rem" }}>
                  {t(active.description, locale)}
                </p>

                <div className={styles.swatchBlock}>
                  <span className="eyebrow-mono">
                    {t(copy.materialsLabel, locale)}
                  </span>
                  <div className={styles.swatchRow}>
                    {active.swatches.map((sw) => (
                      <div key={sw.hex} className={styles.swatchItem}>
                        <span
                          className={styles.swatchChip}
                          style={{ backgroundColor: sw.hex }}
                        />
                        <span>{t(sw.name, locale)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <span className="eyebrow-mono">
                  {t(copy.piecesLabel, locale)}
                </span>
                <ul className={styles.pieceList}>
                  {active.featuredPieces.map((piece) => (
                    <li key={piece.en} className={styles.pieceItem}>
                      {t(piece, locale)}
                    </li>
                  ))}
                </ul>

                <div className={styles.plateCta}>
                  <a
                    href={active.ctaUrl}
                    target={active.ctaExternal ? "_blank" : undefined}
                    rel={active.ctaExternal ? "noopener noreferrer" : undefined}
                    className="btn-primary"
                  >
                    <span>{t(active.ctaLabel, locale)}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
