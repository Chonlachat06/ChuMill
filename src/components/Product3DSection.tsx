import React from 'react';
import { motion } from 'motion/react';
import { SectionCss3DJar } from './Css3DJarLayers';
import { SparkleStar } from './Doodles';
import { useScrollStory } from './ScrollStoryTrack';

export const Product3DSection: React.FC = () => {
  const {
    reducedMotion,
    desktopFloatingActive,
    pointerOffset,
    showcasePedestalRef,
  } = useScrollStory();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    pointerOffset.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
    window.dispatchEvent(new CustomEvent('chumill:story-update'));
  };

  const handlePointerLeave = () => {
    pointerOffset.current = { x: 0, y: 0 };
    window.dispatchEvent(new CustomEvent('chumill:story-update'));
  };

  return (
    <section
      id="product-3d"
      className="product_3d_section py-16 sm:py-24 bg-[#FFF7D6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:text-left max-w-xl lg:max-w-lg mx-auto lg:mx-0 space-y-3 mb-10"
        >
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-medium text-[#C82E6F]">
            <SparkleStar className="w-4 h-4" color="#F6BE45" />
            <span>Scroll-Linked CSS 3D</span>
            <span aria-hidden="true">·</span>
            <span>มุมมองผลิตภัณฑ์จริงในมิติ 3 มิติ</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
            สำรวจกระปุก ChuMill ในมิติ 3D
          </h2>
          <p className="text-sm sm:text-base text-[#704938] leading-relaxed">
            เลื่อนหน้าจอเพื่อสัมผัสมุมหมุน แสงสะท้อน และความลึกของบรรจุภัณฑ์จริงอย่างต่อเนื่อง
          </p>
        </motion.div>

        {/* Scroll-Linked CSS 3D Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          data-testid="product-3d-stage"
          className="product_3d_viewer relative rounded-[2.5rem] bg-[#FFFDF5] border border-[#482719]/10 shadow-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-0 sm:min-h-[420px] lg:min-h-[440px] py-8 sm:py-10 px-4 sm:px-8 gap-4">
            {/* Left Unboxed Editorial Packaging Annotations (Desktop) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-8 text-left pr-2">
              <div className="space-y-1 border-b border-[#482719]/10 pb-4">
                <p className="text-xs font-medium text-[#C82E6F]">01 · ฝาชมพูซิกเนเจอร์</p>
                <p className="text-sm font-medium text-[#482719]">ฝาปิดสีชมพูเงางาม</p>
                <p className="text-xs text-[#704938] leading-relaxed">
                  สะท้อนแสงเงาอย่างนุ่มนวลพร้อมดีไซน์ขอบโค้งมนตามบรรจุภัณฑ์จริง
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#C82E6F]">02 · เอกลักษณ์ฉลากหน้า</p>
                <p className="text-sm font-medium text-[#482719]">ChuMill Honey Vanilla</p>
                <p className="text-xs text-[#704938] leading-relaxed">
                  คงสีครีมละมุน ลายผึ้ง และตัวอักษรคมชัดในทุกมุมเอียง
                </p>
              </div>
            </div>

            {/* Center Open Spatial Stage Pedestal */}
            <div
              ref={showcasePedestalRef}
              data-testid="showcase-3d-pedestal"
              className="lg:col-span-6 relative h-[270px] sm:h-[340px] lg:h-[380px] flex items-center justify-center"
            >
              {!desktopFloatingActive && (
                <SectionCss3DJar
                  variant="showcase"
                  reducedMotion={reducedMotion}
                  sizeClassName="w-full max-w-[350px] sm:max-w-[420px] aspect-[3/2] mx-auto"
                />
              )}
            </div>

            {/* Right Unboxed Editorial Packaging Annotations (Desktop) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-8 text-right pl-2">
              <div className="space-y-1 border-b border-[#482719]/10 pb-4">
                <p className="text-xs font-medium text-[#C82E6F]">03 · เลเยอร์ความลึก 3D</p>
                <p className="text-sm font-medium text-[#482719]">เงาพื้นและแสงโอบหลัง</p>
                <p className="text-xs text-[#704938] leading-relaxed">
                  ขยับตอบรับกับระยะการเลื่อนเพื่อสร้างมิติความตื้นลึกแบบหลายชั้น
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#C82E6F]">04 · ภาพสินค้าจริง</p>
                <p className="text-sm font-medium text-[#482719]">300 ml จริงทุกสัดส่วน</p>
                <p className="text-xs text-[#704938] leading-relaxed">
                  ไม่บิดเบี้ยวรูปทรงหรือดัดแปลงรายละเอียดบนฉลากบรรจุภัณฑ์
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
