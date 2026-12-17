"use client";

import React, { useRef, useState } from "react";
import { Play } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { PROCESS_STEPS, t, UI_COPY } from "@/data/content";
import styles from "./BehindTheObject.module.css";

function ProcessCard({
  item,
  locale,
}: {
  item: (typeof PROCESS_STEPS)[number];
  locale: "tr" | "en";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handleEnter = () => {
    if (!item.reel || !videoRef.current) return;
    setPlaying(true);
    videoRef.current.play().catch(() => {});
  };

  const handleLeave = () => {
    if (!item.reel || !videoRef.current) return;
    setPlaying(false);
    videoRef.current.pause();
  };

  return (
    <article
      className={styles.stepCard}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-reveal
    >
      <div className={styles.mediaWrap}>
        <img
          src={item.image}
          alt={t(item.title, locale)}
          className={styles.stepImg}
          loading="lazy"
        />
        {item.reel && (
          <video
            ref={videoRef}
            src={item.reel}
            muted
            loop
            playsInline
            preload="none"
            className={`${styles.stepVideo} ${
              playing ? styles.stepVideoActive : ""
            }`}
          />
        )}
        <span className={`${styles.stepBadge} eyebrow-mono-light`}>
          {item.step} · {t(item.subtitle, locale)}
        </span>
        {item.reel && (
          <span className={styles.reelPill} aria-hidden="true">
            <Play size={10} fill="currentColor" />
            <span>REEL</span>
          </span>
        )}
      </div>

      <div className={styles.stepBody}>
        <h3 className={styles.stepTitle}>{t(item.title, locale)}</h3>
        <p className={styles.stepDesc}>{t(item.description, locale)}</p>
        <div className={styles.stepMat}>{t(item.materials, locale)}</div>
      </div>
    </article>
  );
}

export function BehindTheObject() {
  const { locale } = useLocale();
  const copy = UI_COPY.sections.behindObject;

  const founders = [
    {
      name: "Burak Yüzgüç",
      role:
        locale === "tr"
          ? "Endüstriyel Tasarımcı · Yeditepe Ünv."
          : "Industrial Designer · Yeditepe Univ.",
      handle: "@burakyuzguc",
      img: "/media/process/founder-burak.webp",
    },
    {
      name: "Selin Minta",
      role:
        locale === "tr"
          ? "Endüstriyel Tasarımcı · Selçuk Ünv."
          : "Industrial Designer · Selçuk Univ.",
      handle: "@selinminta",
      img: "/media/process/founder-selin.webp",
    },
  ];

  return (
    <section id="process" className={styles.section}>
      <div className="container">
        <header className="section-header section-header-dark" data-reveal>
          <div>
            <span className="eyebrow-mono-light">
              {copy.index} — {t(copy.eyebrow, locale)}
            </span>
          </div>
          <div>
            <h2 className="section-title">{t(copy.title, locale)}</h2>
            <p className="section-lead section-lead-dark">
              {t(copy.lead, locale)}
            </p>
          </div>
        </header>

        <div className={styles.stepsGrid}>
          {PROCESS_STEPS.map((step) => (
            <ProcessCard key={step.step} item={step} locale={locale} />
          ))}
        </div>

        <div className={styles.foundersBand} data-reveal>
          <div>
            <span className="eyebrow-mono-light">
              {t(copy.foundersLabel, locale)}
            </span>
            <p className={styles.foundersLead}>{t(copy.foundersBio, locale)}</p>
          </div>

          <div className={styles.foundersList}>
            {founders.map((f) => (
              <div key={f.name} className={styles.founderCard}>
                <img
                  src={f.img}
                  alt={f.name}
                  className={styles.founderPortrait}
                  width={150}
                  height={150}
                  loading="lazy"
                />
                <div>
                  <div className={styles.founderName}>{f.name}</div>
                  <div className={styles.founderRole}>{f.role}</div>
                  <div className={styles.founderRole}>{f.handle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
