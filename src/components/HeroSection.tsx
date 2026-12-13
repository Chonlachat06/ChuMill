import React, { useRef, useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_CONTENT, PRODUCT_ASSETS } from '../config/brandConfig';
import { ChuMillBee, HoneycombCluster, SparkleStar, VanillaBlossom } from './Doodles';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle parallax only on capable desktop viewports (GPU transform only)
  const imageY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);
  const auraY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -24]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero_section relative overflow-hidden pt-5 pb-14 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Subtle organic background washes */}
      <motion.div
        style={{ y: auraY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F15B98]/14 blur-3xl"
      />
      <motion.div
        style={{ y: auraY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#F6BE45]/24 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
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
                href="#product-info"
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
              <span>มุมมอง 3 มิติ 360°</span>
            </div>
          </motion.div>

          {/* Right Product Showcase Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: imageY }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-[490px] aspect-square">
              <HoneycombCluster className="hidden sm:block absolute -top-6 -left-8 w-28 h-28 opacity-80 pointer-events-none" />
              <div className="hidden sm:block absolute -top-4 right-3 sm:right-6 z-20 animate-float-gentle pointer-events-none">
                <ChuMillBee className="w-16 h-14 sm:w-20 sm:h-16" />
              </div>
              <div className="sm:hidden absolute -top-3 right-2 z-20 pointer-events-none">
                <ChuMillBee className="w-14 h-12" />
              </div>
              <div className="absolute -bottom-4 left-0 sm:-left-3 z-20 animate-sparkle-gentle pointer-events-none">
                <VanillaBlossom className="w-13 h-13 sm:w-16 sm:h-16" />
              </div>
              <SparkleStar
                className="hidden sm:block absolute top-12 -left-4 z-20 w-6 h-6 animate-sparkle-gentle pointer-events-none"
                color="#F15B98"
              />
              <SparkleStar
                className="hidden sm:block absolute bottom-8 -right-3 z-20 w-7 h-7 animate-sparkle-gentle pointer-events-none"
                color="#F6BE45"
              />

              {/* Product Image Frame */}
              <div className="relative w-full h-full rounded-[2.5rem] bg-white p-3 shadow-lg border border-[#F15B98]/20">
                <div className="w-full h-full rounded-[2rem] overflow-hidden bg-[#FFFBEB] flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src={PRODUCT_ASSETS.heroProduct}
                      alt="ChuMill Mochi Honey Vanilla Scrub กระปุกฝาสีชมพูเปิดฝาแสดงเนื้อสครับวิปครีมสีทอง"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 text-center gap-3">
                      <ChuMillBee className="w-16 h-16" />
                      <p className="font-heading text-lg font-medium text-[#482719]">
                        {BRAND_CONTENT.brandName} — {BRAND_CONTENT.productNameEn}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
