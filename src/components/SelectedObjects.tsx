"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import {
  ARCHIVE_ITEMS,
  SELECTED_OBJECTS,
  SITE_LINKS,
  t,
  UI_COPY,
  type ObjectItem,
} from "@/data/content";
import { ObjectDossierModal } from "./ObjectDossierModal";
import styles from "./SelectedObjects.module.css";

export function SelectedObjects() {
  const { locale } = useLocale();
  const [selectedItem, setSelectedItem] = useState<ObjectItem | null>(null);
  const copy = UI_COPY.sections.selectedObjects;

  const spanClassMap: Record<ObjectItem["span"], string> = {
    lead: styles.spanLead,
    tall: styles.spanTall,
    wide: styles.spanWide,
    square: styles.spanSquare,
  };

  const ratioClassMap: Record<ObjectItem["span"], string> = {
    lead: styles.ratioLead,
    tall: styles.ratioTall,
    wide: styles.ratioWide,
    square: styles.ratioSquare,
  };

  return (
    <section id="objects" className={styles.section}>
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

        <div className={styles.asymmetricGrid}>
          {SELECTED_OBJECTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              id={`object-card-${item.id}`}
              onClick={() => setSelectedItem(item)}
              className={`${styles.card} ${spanClassMap[item.span]} ${
                idx === 1 ? styles.offsetTop : ""
              }`}
              data-reveal
            >
              <div className={`${styles.mediaBox} ${ratioClassMap[item.span]}`}>
                <img
                  src={item.primaryImage}
                  alt={t(item.name, locale)}
                  className={styles.imgBase}
                  loading={idx < 2 ? "eager" : "lazy"}
                />
                <img
                  src={item.hoverImage}
                  alt={`${t(item.name, locale)} alternate angle`}
                  className={styles.imgHover}
                  loading="lazy"
                />

                <div className={styles.cardTag}>
                  <span
                    className={styles.accentSwatch}
                    style={{ backgroundColor: item.accent }}
                  />
                  <span className="eyebrow-mono">
                    {item.code} · {t(item.category, locale)}
                  </span>
                </div>

                <span className={styles.inspectPill}>
                  <span>{t(copy.inspectObject, locale)}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </span>
              </div>

              <div className={styles.cardMeta}>
                <h3 className={styles.cardTitle}>{t(item.name, locale)}</h3>
                <span className={styles.cardDim}>{item.dimensions}</span>
              </div>
              <p className={styles.cardSummary}>{t(item.summary, locale)}</p>
            </button>
          ))}
        </div>

        {/* Quiet secondary archive shelf for legacy store.100kraft.com editions */}
        <div className={styles.archiveBlock} data-reveal>
          <div className={styles.archiveHead}>
            <div>
              <h3 className={styles.archiveTitle}>
                {t(copy.archiveTitle, locale)}
              </h3>
              <p className={styles.archiveSubtitle}>
                {t(copy.archiveSubtitle, locale)}
              </p>
            </div>
            <a
              href={SITE_LINKS.store}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>{t(copy.visitStore, locale)}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.archiveGrid}>
            {ARCHIVE_ITEMS.map((arch) => (
              <a
                key={arch.id}
                href={arch.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.archiveCard}
              >
                <div className={styles.archiveMedia}>
                  <img
                    src={arch.image}
                    alt={t(arch.title, locale)}
                    className={styles.archiveImg}
                    loading="lazy"
                  />
                </div>
                <div className={styles.archiveBody}>
                  <div className={styles.archiveName}>
                    <span>{t(arch.title, locale)}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                  <span className={styles.archiveCat}>
                    {t(arch.category, locale)}
                    {arch.price ? ` · ${arch.price}` : ""}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <ObjectDossierModal
        key={selectedItem?.id ?? "closed"}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
