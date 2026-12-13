import React, { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BRAND_CONTENT,
  PRODUCT_ASSETS,
  TEXTURE_HIGHLIGHTS,
  type TextureHighlight,
} from '../config/brandConfig';
import { SparkleStar } from './Doodles';

export const TextureSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<TextureHighlight['id']>('whipped');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [showcaseImgErr, setShowcaseImgErr] = useState(false);
  const [textureImgErr, setTextureImgErr] = useState(false);
  const [expImgErr, setExpImgErr] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  const activeHighlight =
    TEXTURE_HIGHLIGHTS.find((item) => item.id === activeTabId) ?? TEXTURE_HIGHLIGHTS[0];

  return (
    <section
      id="texture"
      className="texture_section py-16 sm:py-24 bg-white border-b border-[#482719]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Open-Jar Product Photo (Left on Desktop) + Interactive Texture Controls (Right on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <p className="text-xs sm:text-sm font-medium text-[#C82E6F] tracking-wide">
                Texture & Experience · เนื้อสัมผัสและประสบการณ์การใช้
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
                {BRAND_CONTENT.textureHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#704938] leading-relaxed">
                สำรวจรายละเอียดของเนื้อวิปครีม เม็ดสครับละเอียด และภาพการใช้งานจริงจากผลิตภัณฑ์
              </p>
            </motion.div>

            {/* Interactive Texture Highlights Switcher */}
            <div>
              <div
                role="tablist"
                aria-label="เลือกดูคุณสมบัติเนื้อสัมผัส"
                className="flex flex-wrap gap-2 p-1.5 bg-[#FFF7D6] rounded-2xl border border-[#482719]/8 w-full"
              >
                {TEXTURE_HIGHLIGHTS.map((item) => {
                  const isActive = item.id === activeTabId;
                  return (
                    <button
                      key={item.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(item.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F15B98] ${
                        isActive
                          ? 'bg-[#D63B7B] text-white shadow-sm'
                          : 'text-[#482719]/80 hover:text-[#482719] hover:bg-white/70'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="mt-5 rounded-3xl bg-[#FFFBEB] border border-[#482719]/8 p-6 sm:p-7"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#C82E6F]">
                    <SparkleStar className="w-3.5 h-3.5" color="#F6BE45" />
                    <span>{activeHighlight.englishSubtitle}</span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#482719]">
                    {activeHighlight.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#704938] leading-relaxed">
                    {activeHighlight.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Left Product Photo Card (Replacing 4th CSS 3D slot with user-provided image) */}
          <div className="lg:col-span-6 lg:order-1">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              data-testid="texture-product-photo-card"
              className="relative rounded-[2.25rem] bg-[#FFF7D6]/65 border border-[#F15B98]/18 p-3 sm:p-4 overflow-hidden shadow-sm"
            >
              <div className="relative aspect-square rounded-[1.75rem] overflow-hidden bg-white">
                {!showcaseImgErr ? (
                  <img
                    src={PRODUCT_ASSETS.heroProduct}
                    alt="ภาพผลิตภัณฑ์เปิดกระปุก ChuMill Mochi Honey Vanilla Scrub เนื้อวิปครีมสีทอง"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setShowcaseImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#704938]">
                    ChuMill Mochi Honey Vanilla Scrub
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom 2-Column Real Photography Showcase (Sticky jar already docked above) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#FFF7D6]/70 border border-[#482719]/8 p-5 sm:p-6 gap-4 group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
              {!textureImgErr ? (
                <img
                  src={PRODUCT_ASSETS.ingredientsTexture}
                  alt="ภาพโคลสอัพเนื้อสครับวิปครีมสีทองและกระปุก ChuMill Mochi Honey Vanilla Scrub"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setTextureImgErr(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#704938]">
                  ภาพเนื้อสครับ ChuMill
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: PRODUCT_ASSETS.ingredientsTexture,
                    alt: 'ภาพโคลสอัพเนื้อสครับวิปครีม ChuMill Mochi Honey Vanilla Scrub',
                  })
                }
                aria-label="ขยายภาพเนื้อสครับวิปครีม"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white text-[#482719] text-xs font-medium px-3.5 py-2 min-h-[36px] shadow-sm border border-[#482719]/10 cursor-pointer transition-colors"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ขยายภาพ</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#C82E6F]">
                Product Texture Close-up · เนื้อวิปครีม
              </p>
              <p className="text-sm text-[#482719] leading-relaxed">
                เนื้อครีมวิปละเอียดผสานเม็ดสครับเกลือในกระปุก ChuMill ให้ความรู้สึกนุ่มละมุนตั้งแต่แรกสัมผัส
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#FFF7D6]/70 border border-[#482719]/8 p-5 sm:p-6 gap-4 group"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
              {!expImgErr ? (
                <img
                  src={PRODUCT_ASSETS.experienceVisual}
                  alt="ภาพการใช้งานสครับ ChuMill บนผิวแขนแสดงเนื้อวิปครีมละเอียดพร้อมภาพอ้างอิงก่อนใช้และหลังใช้"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setExpImgErr(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#704938]">
                  ภาพประสบการณ์การใช้ ChuMill
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: PRODUCT_ASSETS.experienceVisual,
                    alt: 'ภาพการใช้งานสครับ ChuMill บนผิวแขนแสดงเนื้อวิปครีมละเอียด',
                  })
                }
                aria-label="ขยายภาพประสบการณ์การใช้ผลิตภัณฑ์"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white text-[#482719] text-xs font-medium px-3.5 py-2 min-h-[36px] shadow-sm border border-[#482719]/10 cursor-pointer transition-colors"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ขยายภาพ</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#C82E6F]">
                Before / After Reference · ภาพอ้างอิงจากสื่อผลิตภัณฑ์
              </p>
              <p className="text-sm text-[#482719] leading-relaxed">
                ภาพถ่ายจริงขณะเกลี่ยเนื้อวิปครีมและเม็ดสครับละเอียดบนผิว พร้อมภาพอ้างอิงก่อนใช้และหลังใช้
              </p>
              <p className="text-xs text-[#704938]/90 leading-relaxed">
                หมายเหตุ: ภาพอ้างอิงใช้เพื่อแสดงประสบการณ์การใช้ผลิตภัณฑ์เท่านั้น ผลลัพธ์ขึ้นอยู่กับสภาพผิวของแต่ละบุคคล
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="มุมมองภาพขยาย"
          className="fixed inset-0 z-50 bg-[#482719]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="ปิดมุมมองภาพขยาย"
              className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/95 text-[#482719] flex items-center justify-center shadow-md hover:bg-[#FFF7D6] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};
