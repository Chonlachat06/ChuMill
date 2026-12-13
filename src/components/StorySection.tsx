import React from 'react';
import { motion } from 'motion/react';
import { BRAND_CONTENT } from '../config/brandConfig';
import { SectionCss3DJar } from './Css3DJarLayers';
import { HeartDoodle, HoneyDrop, SparkleStar } from './Doodles';
import { useScrollStory } from './ScrollStoryTrack';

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
  const { reducedMotion, desktopFloatingActive, storyPedestalRef } = useScrollStory();

  return (
    <section
      id="story"
      className="product_story_section relative py-16 sm:py-24 bg-white border-y border-[#482719]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left CSS 3D Pedestal Receiver */}
          <div className="lg:col-span-5">
            <div
              ref={storyPedestalRef}
              data-testid="story-3d-pedestal"
              className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] rounded-[2.25rem] bg-[#FFFBEB] p-5 border border-[#482719]/10 shadow-sm flex flex-col items-center justify-center overflow-visible"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#FFF7D6_75%,rgba(246,190,69,0.12)_100%)]"
              />

              {!desktopFloatingActive && (
                <SectionCss3DJar
                  variant="story"
                  reducedMotion={reducedMotion}
                  sizeClassName="w-full max-w-[340px] sm:max-w-[380px] aspect-[3/2] mx-auto"
                />
              )}

              <p className="relative z-10 mt-auto pt-3 text-xs font-medium text-[#704938]/90 text-center">
                {BRAND_CONTENT.brandName} · {BRAND_CONTENT.productNameTh}
              </p>
            </div>
          </div>

          {/* Right Editorial Copy & Highlights */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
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
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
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
