/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { SalesChannelConfig } from './config/brandConfig';
import { resolveActiveNavId, type SectionRect } from './utils/navigation';
import { ScrollStoryTrack } from './components/ScrollStoryTrack';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Product3DSection } from './components/Product3DSection';
import { StorySection } from './components/StorySection';
import { IngredientsSection } from './components/IngredientsSection';
import { TextureSection } from './components/TextureSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ProductInfoSection } from './components/ProductInfoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';

const TRACKED_SECTION_IDS = [
  'hero',
  'product-3d',
  'story',
  'texture',
  'ingredients',
  'highlights',
  'product-info',
  'contact',
] as const;

export default function App() {
  const [activeNavId, setActiveNavId] = useState<string>('hero');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'inquiry' | 'channels'>('inquiry');
  const [selectedChannel, setSelectedChannel] = useState<SalesChannelConfig | undefined>(
    undefined,
  );

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const rects: SectionRect[] = [];
      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        rects.push({ id, top: rect.top, bottom: rect.bottom });
      }

      const nextActive = resolveActiveNavId(rects, 160);
      setActiveNavId((prev) => (prev === nextActive ? prev : nextActive));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const openModal = (mode: 'inquiry' | 'channels', channel?: SalesChannelConfig) => {
    setModalMode(mode);
    setSelectedChannel(channel);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF7D6] text-[#482719]">
        <Header activeNavId={activeNavId} onOpenInquiry={() => openModal('inquiry')} />

        <main className="flex-1">
          <ScrollStoryTrack>
            <HeroSection />
            <Product3DSection />
            <StorySection />
          </ScrollStoryTrack>
          <TextureSection />
          <IngredientsSection />
          <BenefitsSection />
          <ProductInfoSection />
          <ContactSection onOpenInquiry={(channel) => openModal('channels', channel)} />
        </main>

        <Footer />

        <InquiryModal
          isOpen={modalOpen}
          initialMode={modalMode}
          selectedChannel={selectedChannel}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
