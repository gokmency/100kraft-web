"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { SelectedObjects } from "@/components/SelectedObjects";
import { CollectionsCatalog } from "@/components/CollectionsCatalog";
import { BehindTheObject } from "@/components/BehindTheObject";
import { CustomCreations } from "@/components/CustomCreations";
import { StudioJournal } from "@/components/StudioJournal";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { ScrollAnimator } from "@/components/ScrollAnimator";

export default function HomePage() {
  const [selectedServiceId, setSelectedServiceId] = useState("tile-furniture");

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <main>
        <HeroSection />
        <SelectedObjects />
        <CollectionsCatalog />
        <BehindTheObject />
        <CustomCreations onSelectService={handleSelectService} />
        <StudioJournal />
      </main>
      <FinalCtaFooter
        selectedServiceId={selectedServiceId}
        onScopeChange={setSelectedServiceId}
      />
    </>
  );
}
