import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONTENT } from '../config/brandConfig';
import { SectionCss3DJar } from './Css3DJarLayers';
import { HoneycombCluster, SparkleStar } from './Doodles';
import { useScrollStory } from './ScrollStoryTrack';

export const HeroSection: React.FC = () => {
  const { reducedMotion, desktopFloatingActive, heroPedestalRef } = useScrollStory();

  return (
    <section
      id="hero"
      className="hero_section relative overflow-hidden pt-5 pb-14 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Subtle organic background washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F15B98]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#F6BE45]/24 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-medium text-[#704938]">
              <span className="text-[#F15B98] font-semibold">{BRAND_CONTENT.brandName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-editorial italic">{BRAND_CONTENT.productNameEn}</span>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.1rem] font-semibold leading-[1.15] text-[#482719]">
                {BRAND_CONTENT.heroHeadline}
              </h1>
              <p className="font-editorial text-xl sm:text-2xl font-medium text-[#D63B7B]">
                <span>{BRAND_CONTENT.productNameEn}</span>{' '}
                <span className="block sm:inline mt-0.5 sm:mt-0 font-heading text-base sm:text-lg text-[#704938] not-italic whitespace-nowrap">
                  <span className="hidden sm:inline" aria-hidden="true">· </span>
                  {BRAND_CONTENT.productNameTh}
                </span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#482719]/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {BRAND_CONTENT.heroSupportingText}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="#product-3d"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D63B7B] hover:bg-[#C02E6B] text-white font-medium text-base px-7 py-3 min-h-[46px] whitespace-nowrap shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#482719]"
              >
                <span>{BRAND_CONTENT.heroPrimaryCta}</span>
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#texture"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FFFBEB] text-[#482719] border border-[#482719]/15 font-medium text-base px-7 py-3 min-h-[46px] whitespace-nowrap hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B98]"
              >
                <span>{BRAND_CONTENT.heroSecondaryCta}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-1 sm:pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#704938]">
              <span>เนื้อวิปครีม</span>
              <span aria-hidden="true">·</span>
              <span>เม็ดสครับละเอียด</span>
              <span aria-hidden="true">·</span>
              <span>มิติ 3D ตามการเลื่อน</span>
            </div>
          </motion.div>

          {/* Right CSS 3D Product Showcase Pedestal */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div
              ref={heroPedestalRef}
              data-testid="hero-3d-pedestal"
              className="relative w-full max-w-[500px] min-h-[300px] sm:min-h-[400px] lg:min-h-[450px] rounded-[2.5rem] bg-white/85 border border-[#F15B98]/20 shadow-sm flex items-center justify-center p-4 sm:p-6 overflow-visible"
            >
              {/* Soft background radial studio disk inside pedestal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_46%,#FFFBEB_0%,#FFF7D6_65%,rgba(241,91,152,0.08)_100%)]"
              />
              <HoneycombCluster className="hidden sm:block absolute -top-5 -left-6 w-24 h-24 opacity-65 pointer-events-none" />
              <SparkleStar
                className="hidden sm:block absolute bottom-6 -right-3 w-6 h-6 animate-sparkle-gentle pointer-events-none"
                color="#F6BE45"
              />

              {/* Mobile & reduced-motion render inline jar; desktop continuous sticky track anchors over this pedestal */}
              {!desktopFloatingActive && (
                <SectionCss3DJar
                  variant="hero"
                  reducedMotion={reducedMotion}
                  sizeClassName="w-full max-w-[360px] sm:max-w-[410px] aspect-[3/2] mx-auto"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
