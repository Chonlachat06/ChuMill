import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Loader2, Pause, Play, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PRODUCT_3D_CONFIG } from '../config/brandConfig';
import {
  createChuMillJarViewer,
  type ChuMillJarViewerController,
} from '../three/chuMillJarScene';
import { SparkleStar } from './Doodles';

export const Product3DSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ChuMillJarViewerController | null>(null);

  const shouldReduceMotion = useReducedMotion() ?? false;
  const [inView, setInView] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'static'>('3d');
  const [isLoading, setIsLoading] = useState(true);
  const [modelSource, setModelSource] = useState<'glb' | 'procedural' | null>(null);
  const [autoRotate, setAutoRotate] = useState(!shouldReduceMotion);
  const [loadError, setLoadError] = useState(false);

  // Lazy load 3D viewer when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mount Three.js scene once when inView and in 3D mode
  useEffect(() => {
    if (!inView || viewMode !== '3d') return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    setIsLoading(true);
    setLoadError(false);

    const controller = createChuMillJarViewer({
      container: mount,
      glbUrl: PRODUCT_3D_CONFIG.glbUrl,
      initialAutoRotate: autoRotate,
      prefersReducedMotion: shouldReduceMotion,
      onReady: (source) => {
        setModelSource(source);
        setIsLoading(false);
      },
      onError: () => {
        setLoadError(true);
        setIsLoading(false);
        setViewMode('static');
      },
    });

    controllerRef.current = controller;

    return () => {
      controller?.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, viewMode, shouldReduceMotion]);

  const handleToggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    controllerRef.current?.setAutoRotate(next);
  };

  const handleResetCamera = () => {
    controllerRef.current?.resetCamera();
  };

  const handleToggleFallback = () => {
    setViewMode((prev) => (prev === '3d' ? 'static' : '3d'));
  };

  return (
    <section
      id="product-3d"
      ref={sectionRef}
      className="product_3d_section py-16 sm:py-24 bg-[#FFF7D6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#C82E6F]">
            <SparkleStar className="w-4 h-4" color="#F6BE45" />
            <span>Interactive 3D Product</span>
            <span aria-hidden="true">·</span>
            <span>มุมมองผลิตภัณฑ์ 360 องศา</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
            สำรวจกระปุก ChuMill แบบ 3 มิติ
          </h2>
          <p className="text-sm sm:text-base text-[#704938] leading-relaxed">
            ลากเพื่อหมุนชมรอบด้าน 360 องศา เลื่อนเมาส์หรือใช้นิ้วเพื่อซูม และปรับมุมมองได้ตามต้องการ
          </p>
        </motion.div>

        {/* 3D Viewport Stage */}
        <div
          className="product_3d_viewer relative rounded-[2.5rem] bg-[#FFFDF5] border border-[#482719]/10 shadow-sm overflow-hidden"
          data-testid="product-3d-stage"
          data-view-mode={viewMode}
          data-model-source={modelSource ?? 'pending'}
        >
          <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[520px]">
            {viewMode === '3d' ? (
              <>
                <div
                  ref={canvasMountRef}
                  data-testid="product-3d-canvas-mount"
                  className="w-full h-full cursor-grab active:cursor-grabbing"
                />

                {isLoading && (
                  <div
                    role="status"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#FFFDF5] z-10"
                  >
                    <Loader2
                      className="w-8 h-8 text-[#D63B7B] animate-spin"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[#482719]">
                      กำลังเตรียมโมเดล 3D ChuMill...
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 bg-[#FFFDF5]">
                <img
                  src={PRODUCT_3D_CONFIG.fallbackImage}
                  alt={PRODUCT_3D_CONFIG.fallbackAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-full w-auto max-w-full rounded-3xl object-contain shadow-sm"
                />
              </div>
            )}

            {/* Unified Compact Bottom Control Dock (Zero backdrop-blur over WebGL) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] sm:w-auto">
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/95 border border-[#482719]/12 px-3 py-2 shadow-md">
                {viewMode === '3d' && (
                  <>
                    <button
                      type="button"
                      onClick={handleToggleAutoRotate}
                      aria-pressed={autoRotate}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        autoRotate
                          ? 'bg-[#D63B7B] text-white'
                          : 'bg-[#FFF7D6] text-[#482719] hover:bg-[#F6BE45]/35'
                      }`}
                    >
                      {autoRotate ? (
                        <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>หมุนอัตโนมัติ: {autoRotate ? 'เปิด' : 'ปิด'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetCamera}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] hover:bg-[#FFF7D6] text-[#482719] border border-[#482719]/12 px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Reset Camera</span>
                    </button>
                  </>
                )}

                {!loadError && (
                  <button
                    type="button"
                    onClick={handleToggleFallback}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] hover:bg-[#FFF7D6] text-[#482719] border border-[#482719]/12 px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{viewMode === '3d' ? 'ดูภาพถ่ายสินค้า' : 'กลับสู่มุมมอง 3D'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Helpful Interaction & GLB Placeholder Note */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#704938] px-2">
          <p>
            วิธีใช้งาน: ลากเพื่อหมุน 360° · เลื่อน Scroll หรือจีบนิ้วเพื่อซูมเข้า-ออก
          </p>
          <p className="text-[#704938]/90">
            {loadError
              ? 'กำลังแสดงภาพถ่ายผลิตภัณฑ์จริง (Fallback Mode)'
              : modelSource === 'glb'
                ? 'กำลังแสดงโมเดล 3D จากไฟล์ GLB ทางการ'
                : PRODUCT_3D_CONFIG.glbPlaceholderNote}
          </p>
        </div>
      </div>
    </section>
  );
};
