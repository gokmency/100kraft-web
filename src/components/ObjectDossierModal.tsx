"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Film, Image as ImageIcon, MessageCircle, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { t, UI_COPY, type ObjectItem } from "@/data/content";
import styles from "./ObjectDossierModal.module.css";

interface ObjectDossierModalProps {
  item: ObjectItem | null;
  onClose: () => void;
}

export function ObjectDossierModal({ item, onClose }: ObjectDossierModalProps) {
  const { locale } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showReel, setShowReel] = useState(false);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  const activePhoto = item.gallery[activeIndex] ?? item.primaryImage;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div className={styles.dialog}>
        <div className={styles.mediaCol}>
          <div className={styles.mainFrame}>
            {showReel && item.reel ? (
              <video
                src={item.reel}
                controls
                autoPlay
                muted
                loop
                playsInline
                className={styles.mainMedia}
              />
            ) : (
              <img
                src={activePhoto}
                alt={t(item.name, locale)}
                className={styles.mainMedia}
              />
            )}

            {item.reel && (
              <div className={styles.modeTabs}>
                <button
                  type="button"
                  onClick={() => setShowReel(false)}
                  className={`${styles.modeBtn} ${
                    !showReel ? styles.modeBtnActive : ""
                  }`}
                >
                  <ImageIcon size={12} aria-hidden="true" />
                  <span>{t(UI_COPY.modal.viewPhotos, locale)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReel(true)}
                  className={`${styles.modeBtn} ${
                    showReel ? styles.modeBtnActive : ""
                  }`}
                >
                  <Film size={12} aria-hidden="true" />
                  <span>{t(UI_COPY.modal.watchReel, locale)}</span>
                </button>
              </div>
            )}
          </div>

          {!showReel && item.gallery.length > 1 && (
            <div className={styles.thumbStrip}>
              {item.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`${styles.thumbBtn} ${
                    i === activeIndex ? styles.thumbBtnActive : ""
                  }`}
                  aria-label={`View angle ${i + 1}`}
                >
                  <img
                    src={img}
                    alt={`${t(item.name, locale)} ${i + 1}`}
                    className={styles.thumbImg}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.infoCol}>
          <div>
            <div className={styles.topRow}>
              <span className="eyebrow-mono">
                {item.code} · {t(item.category, locale)}
              </span>
              <button
                type="button"
                id="dossier-close-btn"
                onClick={onClose}
                className={styles.closeBtn}
                aria-label={t(UI_COPY.nav.close, locale)}
              >
                <X size={13} aria-hidden="true" />
                <span>{t(UI_COPY.nav.close, locale)}</span>
              </button>
            </div>

            <h3 id="dossier-title" className={styles.title}>
              {t(item.name, locale)}
            </h3>
            <p className={styles.description}>{t(item.details, locale)}</p>

            <div className={styles.specTable}>
              <div className={styles.specRow}>
                <span className={styles.specKey}>
                  {t(UI_COPY.modal.dimensions, locale)}
                </span>
                <span>{item.dimensions}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specKey}>
                  {t(UI_COPY.modal.material, locale)}
                </span>
                <span>{t(item.material, locale)}</span>
              </div>
              <div className={styles.specRow}>
                <span className={styles.specKey}>
                  {t(UI_COPY.modal.finish, locale)}
                </span>
                <span>{t(item.finish, locale)}</span>
              </div>
            </div>
          </div>

          <div className={styles.ctaGroup}>
            {item.actionType === "configurator" && (
              <a
                href={item.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{t(UI_COPY.modal.openConfigurator, locale)}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            {item.actionType === "store" && (
              <a
                href={item.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{t(UI_COPY.modal.openStore, locale)}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            {item.actionType === "dm" && (
              <a
                href={item.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t(UI_COPY.modal.orderDm, locale)}</span>
              </a>
            )}

            {item.secondaryActionUrl && (
              <a
                href={item.secondaryActionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>
                  {item.actionType === "configurator"
                    ? t(UI_COPY.modal.orderDm, locale)
                    : t(UI_COPY.modal.openStore, locale)}
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
