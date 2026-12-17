"use client";

import React, { useState } from "react";
import { ArrowDownRight, Minus, Plus } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { CUSTOM_SERVICES, t, UI_COPY } from "@/data/content";
import styles from "./CustomCreations.module.css";

interface CustomCreationsProps {
  onSelectService: (serviceId: string) => void;
}

export function CustomCreations({ onSelectService }: CustomCreationsProps) {
  const { locale } = useLocale();
  const [openId, setOpenId] = useState<string>(CUSTOM_SERVICES[0].id);
  const copy = UI_COPY.sections.customCreations;

  return (
    <section id="custom" className={styles.section}>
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

        <div className={styles.accordionList}>
          {CUSTOM_SERVICES.map((svc) => {
            const isOpen = openId === svc.id;
            return (
              <div key={svc.id} className={styles.row} data-reveal>
                <button
                  type="button"
                  id={`service-toggle-${svc.id}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : svc.id)}
                  className={styles.rowTrigger}
                >
                  <span className={styles.rowIndex}>{svc.index}</span>
                  <span className={styles.rowTitle}>
                    {t(svc.title, locale)}
                  </span>
                  <span className={styles.rowTaglineDesktop}>
                    {t(svc.tagline, locale)}
                  </span>
                  <span className={styles.iconBox} aria-hidden="true">
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.rowBody}>
                    <div>
                      <p className={styles.rowDesc}>
                        {t(svc.description, locale)}
                      </p>
                    </div>

                    <div className={styles.metaCol}>
                      <div>
                        <span className="eyebrow-mono">
                          {t(copy.deliverablesLabel, locale)}
                        </span>
                        <div className={styles.chips}>
                          {svc.deliverables.map((del) => (
                            <span key={del.en} className={styles.chip}>
                              {t(del, locale)}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="eyebrow-mono">
                          {t(copy.leadTimeLabel, locale)}
                        </span>
                        <div className={styles.leadTimeVal}>
                          {t(svc.leadTime, locale)}
                        </div>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectService(svc.id)}
                        className="btn-primary"
                      >
                        <span>{t(copy.startWithService, locale)}</span>
                        <ArrowDownRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
