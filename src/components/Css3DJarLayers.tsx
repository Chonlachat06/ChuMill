import React, { useEffect, useRef, useState } from 'react';
import { BRAND_CONTENT, PRODUCT_3D_CONFIG } from '../config/brandConfig';
import { computeSectionCss3DPose } from '../utils/scroll3d';
import { ChuMillBee, HoneycombCluster, HoneyDrop, SparkleStar, VanillaBlossom } from './Doodles';

export interface Css3DJarRigHandles {
  outerRef: React.RefObject<HTMLDivElement | null>;
  preserveRef: React.RefObject<HTMLDivElement | null>;
  haloRef: React.RefObject<HTMLDivElement | null>;
  shadowRef: React.RefObject<HTMLDivElement | null>;
  sheenRef: React.RefObject<HTMLDivElement | null>;
  fgTopRef: React.RefObject<HTMLDivElement | null>;
  fgBottomRef: React.RefObject<HTMLDivElement | null>;
}

interface Css3DJarLayersProps {
  handles?: Css3DJarRigHandles;
  sizeClassName?: string;
  showDoodles?: boolean;
  priority?: boolean;
}

/**
 * โครงสร้าง CSS 3D แบบหลายเลเยอร์ลึก (preserve-3d) ที่ใช้ภาพกระปุกจริง ChuMill Mochi Honey Vanilla Scrub
 * แยกเลเยอร์แสงสะท้อน เงาพื้น แสงโอบหลัง และภาพประกอบด้านหน้าในแกน Z จริง
 */
export const Css3DJarLayers: React.FC<Css3DJarLayersProps> = ({
  handles,
  sizeClassName = 'w-[360px] xl:w-[440px] aspect-[3/2]',
  showDoodles = true,
  priority = false,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div
      ref={handles?.outerRef}
      className={`chumill-css3d-perspective relative select-none pointer-events-none ${sizeClassName}`}
    >
      <div
        ref={handles?.preserveRef}
        className="chumill-css3d-preserve relative w-full h-full flex items-center justify-center"
      >
        {/* Layer 1 (Back Z = -100px): Soft Honey-Rose Studio Backlight */}
        <div
          aria-hidden="true"
          className="chumill-css3d-layer absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(246,190,69,0.28)_0%,rgba(241,91,152,0.16)_48%,transparent_74%)] [transform:translate3d(0,0,-100px)]"
        />

        {/* Layer 2 (Back Z = -62px): Rotating Botanical Ring & Honeycomb Depth Anchor */}
        <div
          ref={handles?.haloRef}
          aria-hidden="true"
          className="chumill-css3d-layer absolute inset-3 flex items-center justify-center [transform:translate3d(0,0,-62px)]"
        >
          <div className="w-[74%] aspect-square rounded-full border border-[#F6BE45]/45 bg-[#FFFBEB]/40 shadow-[inset_0_0_32px_rgba(255,255,255,0.75)]" />
          {showDoodles && (
            <HoneycombCluster className="absolute -top-2 -left-1 w-24 h-24 opacity-65" />
          )}
        </div>

        {/* Layer 3 (Ground Z = -28px): Dynamic Ground Contact Shadow */}
        <div
          ref={handles?.shadowRef}
          aria-hidden="true"
          className="chumill-css3d-layer absolute bottom-[7%] left-1/2 -translate-x-1/2 w-[62%] h-[13%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,39,25,0.30)_0%,rgba(241,91,152,0.16)_48%,transparent_75%)] blur-md [transform:translate3d(-50%,0,-28px)]"
        />

        {/* Layer 4 (Primary Subject Z = 0px): Real Isolated ChuMill Jar PNG */}
        <div className="chumill-css3d-layer relative w-full h-full flex items-center justify-center [transform:translate3d(0,0,0px)]">
          {!imgErr ? (
            <img
              src={PRODUCT_3D_CONFIG.primaryImage}
              alt={PRODUCT_3D_CONFIG.primaryAlt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(72,39,25,0.14)]"
            />
          ) : (
            <div className="w-[72%] aspect-square rounded-3xl bg-white border border-[#F15B98]/25 flex flex-col items-center justify-center gap-2 p-6 text-center shadow-sm">
              <ChuMillBee className="w-12 h-12" />
              <p className="font-heading text-base font-medium text-[#482719]">
                {BRAND_CONTENT.brandName} — {BRAND_CONTENT.productNameEn}
              </p>
            </div>
          )}
        </div>

        {/* Layer 5 (Front Specular Z = +28px): Scroll-Driven Studio Rim/Gloss Highlight */}
        <div
          aria-hidden="true"
          className="chumill-css3d-layer pointer-events-none absolute inset-y-[12%] inset-x-[20%] overflow-hidden rounded-[38%] [transform:translate3d(0,0,28px)]"
        >
          <div
            ref={handles?.sheenRef}
            className="w-[75%] h-full mx-auto bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.44)_48%,rgba(255,247,214,0.22)_58%,transparent_76%)] opacity-25"
          />
        </div>

        {/* Layer 6 (Foreground Z = +58px / +74px): Floating Parallax Brand Accents */}
        {showDoodles && (
          <>
            <div
              ref={handles?.fgTopRef}
              aria-hidden="true"
              className="chumill-css3d-layer absolute -top-2 right-[8%] flex items-center gap-1.5 [transform:translate3d(0,0,64px)]"
            >
              <SparkleStar className="w-5 h-5" color="#F15B98" />
              <ChuMillBee className="w-14 h-12 sm:w-16 sm:h-14" />
            </div>

            <div
              ref={handles?.fgBottomRef}
              aria-hidden="true"
              className="chumill-css3d-layer absolute bottom-[4%] left-[9%] flex items-end gap-1.5 [transform:translate3d(0,0,54px)]"
            >
              <VanillaBlossom className="w-12 h-12 sm:w-14 sm:h-14" />
              <HoneyDrop className="w-4 h-5 mb-2" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

interface SectionCss3DJarProps {
  variant: 'hero' | 'showcase' | 'story';
  reducedMotion: boolean;
  className?: string;
  sizeClassName?: string;
  priority?: boolean;
}

/**
 * คอมโพเนนต์ CSS 3D เฉพาะส่วน (ใช้บน Mobile/Tablet และโหมด reduced-motion)
 * ผูกกับการเลื่อนในกรอบของตัวเองโดยไม่ลอยทับข้อความหรือปุ่มใช้งาน
 */
export const SectionCss3DJar: React.FC<SectionCss3DJarProps> = ({
  variant,
  reducedMotion,
  className = '',
  sizeClassName = 'w-full max-w-[360px] aspect-[3/2] mx-auto',
  priority = false,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const preserveRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const fgTopRef = useRef<HTMLDivElement | null>(null);
  const fgBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const applyNeutral = () => {
      if (preserveRef.current) {
        preserveRef.current.style.transform =
          'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)';
      }
      if (haloRef.current) {
        haloRef.current.style.transform = 'translate3d(0, 0, -62px) rotate(0deg)';
      }
      if (shadowRef.current) {
        shadowRef.current.style.transform = 'translate3d(-50%, 0, -28px) scale(1)';
      }
      if (sheenRef.current) {
        sheenRef.current.style.transform = 'translate3d(0%, 0, 0)';
        sheenRef.current.style.opacity = '0.16';
      }
      if (fgTopRef.current) {
        fgTopRef.current.style.transform = 'translate3d(0px, 0px, 64px)';
      }
      if (fgBottomRef.current) {
        fgBottomRef.current.style.transform = 'translate3d(0px, 0px, 54px)';
      }
    };

    if (reducedMotion) {
      applyNeutral();
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const host = hostRef.current;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      const totalTravel = vh + rect.height;
      const rawProgress = totalTravel > 0 ? (vh - rect.top) / totalTravel : 0.5;
      const pose = computeSectionCss3DPose(rawProgress, false, variant);

      if (preserveRef.current) {
        preserveRef.current.style.transform = `translate3d(0px, ${pose.translateY.toFixed(2)}px, ${pose.translateZ.toFixed(2)}px) rotateX(${pose.rotateX.toFixed(2)}deg) rotateY(${pose.rotateY.toFixed(2)}deg) rotateZ(${pose.rotateZ.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(0, 0, -62px) rotate(${(rawProgress * 28).toFixed(1)}deg)`;
      }
      if (shadowRef.current) {
        const sx = (-pose.rotateY * 0.7).toFixed(1);
        shadowRef.current.style.transform = `translate3d(calc(-50% + ${sx}px), 0, -28px) scale(${pose.shadowScale.toFixed(3)})`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.transform = `translate3d(${pose.sheenXPercent.toFixed(1)}%, 0, 0)`;
        sheenRef.current.style.opacity = `${(0.2 + Math.abs(pose.rotateY) * 0.012).toFixed(2)}`;
      }
      if (fgTopRef.current) {
        fgTopRef.current.style.transform = `translate3d(${(-pose.rotateY * 0.9).toFixed(1)}px, ${(pose.rotateX * 0.6).toFixed(1)}px, 64px)`;
      }
      if (fgBottomRef.current) {
        fgBottomRef.current.style.transform = `translate3d(${(pose.rotateY * 0.7).toFixed(1)}px, ${(-pose.rotateX * 0.5).toFixed(1)}px, 54px)`;
      }
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant, reducedMotion]);

  return (
    <div ref={hostRef} className={className}>
      <Css3DJarLayers
        handles={{
          outerRef,
          preserveRef,
          haloRef,
          shadowRef,
          sheenRef,
          fgTopRef,
          fgBottomRef,
        }}
        sizeClassName={sizeClassName}
        priority={priority}
      />
    </div>
  );
};
