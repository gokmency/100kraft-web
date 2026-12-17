"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { JOURNAL_POSTS, SITE_LINKS, t, UI_COPY } from "@/data/content";
import styles from "./StudioJournal.module.css";

function JournalCard({
  post,
  locale,
}: {
  post: (typeof JOURNAL_POSTS)[number];
  locale: "tr" | "en";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handleEnter = () => {
    if (!post.reel || !videoRef.current) return;
    setPlaying(true);
    videoRef.current.play().catch(() => {});
  };

  const handleLeave = () => {
    if (!post.reel || !videoRef.current) return;
    setPlaying(false);
    videoRef.current.pause();
  };

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.post}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-reveal
    >
      <div className={styles.mediaFrame}>
        <img
          src={post.image}
          alt={t(post.caption, locale)}
          className={styles.postImg}
          loading="lazy"
        />
        {post.reel && (
          <>
            <video
              ref={videoRef}
              src={post.reel}
              muted
              loop
              playsInline
              preload="none"
              className={`${styles.postVideo} ${
                playing ? styles.postVideoActive : ""
              }`}
            />
            <span className={styles.reelBadge} aria-hidden="true">
              <Play size={10} fill="currentColor" />
              <span>REEL</span>
            </span>
          </>
        )}
      </div>

      <div className={styles.postBody}>
        <div className={styles.postTop}>
          <span className="eyebrow-mono">{t(post.tag, locale)}</span>
          <span className="eyebrow-mono">{post.date}</span>
        </div>
        <p className={styles.postCaption}>{t(post.caption, locale)}</p>
      </div>
    </a>
  );
}

export function StudioJournal() {
  const { locale } = useLocale();
  const copy = UI_COPY.sections.journal;

  return (
    <section id="journal" className={styles.section}>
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

            <div className={styles.topActions}>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{t(copy.followIg, locale)}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <span className="eyebrow-mono">
                {t(copy.hoverPlayHint, locale)}
              </span>
            </div>
          </div>
        </header>

        <div className={styles.grid}>
          {JOURNAL_POSTS.map((post) => (
            <JournalCard key={post.id} post={post} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
