import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_CONTENT, PRODUCT_ASSETS } from '../config/brandConfig';
import { HeartDoodle, HoneyDrop, SparkleStar } from './Doodles';

const STORY_SENSORY_NOTES = [
  {
    index: '01',
    title: 'Mochi Honey Vanilla Scrub',
    thaiLabel: 'ความละมุนจากเนื้อวิปครีม',
    description:
      'เนื้อสัมผัสฟูนุ่มคล้ายโมจิและวิปครีม ตักง่ายและเกลี่ยลงบนผิวได้อย่างนุ่มนวล',
  },
  {
    index: '02',
    title: 'Fine Salt Particles',
    thaiLabel: 'เม็ดสครับละเอียด',
    description:
      'ผสานอนุภาคสครับเกลือขนาดละเอียดลงตัวในเนื้อครีม เพื่อให้การสครับผิวเป็นไปอย่างละมุน',
  },
  {
    index: '03',
    title: 'Honey & Vanilla Experience',
    thaiLabel: 'กลิ่นอายน้ำผึ้งและวานิลลา',
    description:
      'มอบบรรยากาศความหอมหวานละมุนชวนผ่อนคลาย เติมความสุขให้ช่วงเวลาดูแลผิวในทุกวัน',
  },
] as const;

export const StorySection: React.FC = () => {
  const [imgErr, setImgErr] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="story"
      className="product_story_section relative py-16 sm:py-24 bg-white border-y border-[#482719]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Product Image Reveal */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2.25rem] bg-[#FFFBEB] p-3 border border-[#482719]/10 shadow-sm overflow-hidden group">
              <div className="aspect-square rounded-[1.75rem] overflow-hidden bg-white">
                {!imgErr ? (
                  <img
                    src={PRODUCT_ASSETS.ingredientsTexture}
                    alt="กระปุก ChuMill Mochi Honey Vanilla Scrub ท่ามกลางเนื้อสครับวิปครีมสีทอง"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErr(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-sm text-[#704938]">
                    {BRAND_CONTENT.brandName} — {BRAND_CONTENT.productNameEn}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy & Highlights */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C82E6F]">
                <SparkleStar className="w-4 h-4" color="#F6BE45" />
                <span>Product Story</span>
                <span aria-hidden="true">·</span>
                <span className="font-editorial italic">{BRAND_CONTENT.storySubtitle}</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719] leading-tight">
                {BRAND_CONTENT.storyHeading}
              </h2>

              <p className="font-heading text-lg sm:text-xl text-[#482719] leading-relaxed">
                “{BRAND_CONTENT.storyCopy}”
              </p>

              <p className="text-sm sm:text-base text-[#704938] leading-relaxed">
                {BRAND_CONTENT.storyNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {STORY_SENSORY_NOTES.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-3xl bg-[#FFFBEB] p-5 border border-[#482719]/8 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[#C82E6F]">
                      <span>{item.index}</span>
                      {item.index === '03' ? (
                        <HoneyDrop className="w-4 h-5" />
                      ) : (
                        <HeartDoodle className="w-4 h-4" />
                      )}
                    </div>
                    <h3 className="font-heading text-base font-medium text-[#482719]">
                      {item.thaiLabel}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#704938] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
