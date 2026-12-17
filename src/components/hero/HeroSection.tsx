"use client";

import React, { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight, Layers } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLocale } from "@/context/LocaleContext";
import { SITE_LINKS, t, UI_COPY } from "@/data/content";
import type { GlazeFinishId, TableModelId } from "./tileGeometry";
import styles from "./HeroSection.module.css";

const TileFurnitureScene = dynamic(() => import("./TileFurnitureScene"), {
  ssr: false,
});

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot() {
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(
      testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HeroSection() {
  const { locale } = useLocale();
  const [model, setModel] = useState<TableModelId>("y");
  const [finish, setFinish] = useState<GlazeFinishId>("cobalt");
  const [exploded, setExploded] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    () => true
  );

  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setHeroInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const passed = Math.min(Math.max(-rect.top / total, 0), 1);
      scrollProgressRef.current = passed;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleModelChange = (nextModel: TableModelId) => {
    setModel(nextModel);
    if (nextModel === "y" && finish === "taupe") setFinish("cobalt");
    if (nextModel === "h" && finish === "cobalt") setFinish("taupe");
  };

  const posterSrc =
    model === "y"
      ? "/media/objects/y-table-main.webp"
      : "/media/objects/h-table-main.webp";

  const canRender3D = webglSupported && !webglFailed && !reduceMotion;
  const copy = UI_COPY.hero;
  const finishes = copy.controls.finishes;
  const activeFinish = finishes.find((f) => f.id === finish) ?? finishes[0];

  return (
    <>
      <section ref={heroRef} id="top" className={styles.heroSection}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <div className={styles.brandSignature}>
              <BrandMark className={styles.brandMarkHero} showRegistered />
              <span className="eyebrow-mono">{t(copy.eyebrow, locale)}</span>
            </div>

            <h1 className={styles.headline}>
              <span className={styles.headlineLine}>
                {t(copy.headlineLine1, locale)}
              </span>
              <span className={styles.headlineLine}>
                {t(copy.headlineLine2, locale)}
              </span>
            </h1>

            <p className={styles.subline}>{t(copy.subline, locale)}</p>

            <div className={styles.ctaRow}>
              <a href="#objects" className="btn-primary">
                <span>{t(copy.ctaPrimary, locale)}</span>
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary">
                <span>{t(copy.ctaSecondary, locale)}</span>
              </a>
            </div>
          </div>

          <div
            className={styles.stageWrap}
            aria-label={t(copy.controls.specNote[model], locale)}
          >
            <div
              className={`${styles.fallbackPoster} ${
                sceneReady && canRender3D ? styles.fallbackPosterHidden : ""
              }`}
            >
              <img
                src={posterSrc}
                alt={t(copy.controls.specNote[model], locale)}
                className={styles.fallbackImg}
                width={1080}
                height={1440}
                loading="eager"
                decoding="sync"
              />
            </div>

            {canRender3D && (
              <div className={styles.canvasHost}>
                <SceneErrorBoundary onError={() => setWebglFailed(true)}>
                  <TileFurnitureScene
                    model={model}
                    finish={finish}
                    exploded={exploded}
                    paused={!heroInView}
                    scrollProgressRef={scrollProgressRef}
                    onReady={() => setSceneReady(true)}
                    onWebGLError={() => setWebglFailed(true)}
                  />
                </SceneErrorBoundary>
              </div>
            )}

            {sceneReady && canRender3D && (
              <div className={`${styles.dragBadge} eyebrow-mono`}>
                {t(copy.controls.dragHint, locale)}
              </div>
            )}
          </div>
        </div>

        <div className={styles.instrumentBar}>
          <div className={`container ${styles.instrumentGrid}`}>
            <div className={styles.controlGroup}>
              <div
                className={styles.modelSwitch}
                role="group"
                aria-label="Object selection"
              >
                <button
                  type="button"
                  id="hero-select-y"
                  onClick={() => handleModelChange("y")}
                  className={`${styles.modelBtn} ${
                    model === "y" ? styles.modelBtnActive : ""
                  }`}
                >
                  {t(copy.controls.yTable, locale)}
                </button>
                <button
                  type="button"
                  id="hero-select-h"
                  onClick={() => handleModelChange("h")}
                  className={`${styles.modelBtn} ${
                    model === "h" ? styles.modelBtnActive : ""
                  }`}
                >
                  {t(copy.controls.hTable, locale)}
                </button>
              </div>

              <div
                className={styles.swatchRow}
                role="group"
                aria-label="Ceramic glaze swatches"
              >
                {finishes.map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    id={`hero-swatch-${sw.id}`}
                    title={t(sw.label, locale)}
                    aria-label={t(sw.label, locale)}
                    aria-pressed={finish === sw.id}
                    onClick={() => setFinish(sw.id)}
                    className={`${styles.swatchBtn} ${
                      finish === sw.id ? styles.swatchBtnActive : ""
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>

              {canRender3D && (
                <button
                  type="button"
                  id="hero-toggle-explode"
                  aria-pressed={exploded}
                  onClick={() => setExploded((v) => !v)}
                  className={`${styles.explodeBtn} ${
                    exploded ? styles.explodeBtnActive : ""
                  }`}
                >
                  <Layers size={14} aria-hidden="true" />
                  <span>
                    {exploded
                      ? t(copy.controls.assemble, locale)
                      : t(copy.controls.explode, locale)}
                  </span>
                </button>
              )}
            </div>

            <div className={styles.specReadout}>
              {t(copy.controls.specNote[model], locale)} ·{" "}
              {t(activeFinish.label, locale).toUpperCase()}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.bridgeSection} aria-label="Material Philosophy">
        <div className={`container ${styles.bridgeGrid}`}>
          <div className={styles.bridgeMediaFrame} data-parallax>
            <img
              src="/media/objects/y-h-duo.webp"
              alt="100KRAFT Cobalt Y-Table and Warm Sandstone H-Table in sunlight"
              className={styles.bridgeMediaImg}
              loading="lazy"
            />
            <div className={styles.bridgeCaptionBar}>
              <span className="eyebrow-mono-light">
                100 TILES · Y + H DUO · ANTALYA SUNLIGHT
              </span>
              <span className="eyebrow-mono-light">40×40×50 / 80×80×40 CM</span>
            </div>
          </div>

          <div data-reveal>
            <span className="eyebrow-mono">{t(copy.bridge.eyebrow, locale)}</span>
            <h2 className={styles.bridgeTitle}>{t(copy.bridge.title, locale)}</h2>
            <p className={styles.bridgeBody}>{t(copy.bridge.body, locale)}</p>
            <div className={styles.bridgeActions}>
              <a
                href={SITE_LINKS.configurator}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{t(copy.bridge.ctaConfigurator, locale)}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="#process" className="btn-secondary">
                <span>
                  {locale === "tr" ? "Üretim Sürecini Gör" : "See Production Process"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
