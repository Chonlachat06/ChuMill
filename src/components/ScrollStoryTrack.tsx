import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useReducedMotion } from 'motion/react';
import { clamp01, cosineEase } from '../utils/scroll3d';
import { Css3DJarLayers } from './Css3DJarLayers';

export interface ScrollStoryContextValue {
  reducedMotion: boolean;
  desktopFloatingActive: boolean;
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  heroPedestalRef: React.RefObject<HTMLDivElement | null>;
  showcasePedestalRef: React.RefObject<HTMLDivElement | null>;
  storyPedestalRef: React.RefObject<HTMLDivElement | null>;
  activeStageIndex: 0 | 1 | 2;
}

const ScrollStoryContext = createContext<ScrollStoryContextValue | null>(null);

export function useScrollStory(): ScrollStoryContextValue {
  const ctx = useContext(ScrollStoryContext);
  if (!ctx) {
    throw new Error('useScrollStory must be used within ScrollStoryTrack');
  }
  return ctx;
}

interface StagePoseSpec {
  xPercent: number;
  zPx: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  sheenX: number;
  shadowScale: number;
}

const STAGE_SPECS: readonly [StagePoseSpec, StagePoseSpec, StagePoseSpec] = [
  // 0: Hero (Right pedestal)
  {
    xPercent: 25,
    zPx: 0,
    rotateX: 6,
    rotateY: -13,
    rotateZ: -2,
    scale: 0.96,
    sheenX: -40,
    shadowScale: 1.0,
  },
  // 1: CSS 3D Showcase (Center spotlight)
  {
    xPercent: 0,
    zPx: 36,
    rotateX: 10,
    rotateY: 14,
    rotateZ: 1.8,
    scale: 1.12,
    sheenX: 22,
    shadowScale: 0.88,
  },
  // 2: Product Story (Left 5-col pedestal)
  {
    xPercent: -29,
    zPx: 14,
    rotateX: 5,
    rotateY: -14,
    rotateZ: -2.2,
    scale: 0.94,
    sheenX: -32,
    shadowScale: 0.98,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const ScrollStoryTrack: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const motionReduced = useReducedMotion() ?? false;
  const [mediaReduced, setMediaReduced] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const reducedMotion = Boolean(motionReduced || mediaReduced);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );
  const [activeStageIndex, setActiveStageIndex] = useState<0 | 1 | 2>(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const heroPedestalRef = useRef<HTMLDivElement | null>(null);
  const showcasePedestalRef = useRef<HTMLDivElement | null>(null);
  const storyPedestalRef = useRef<HTMLDivElement | null>(null);

  const slotRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const preserveRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const fgTopRef = useRef<HTMLDivElement | null>(null);
  const fgBottomRef = useRef<HTMLDivElement | null>(null);

  const pointerOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncDesktop = () => setIsDesktop(mqDesktop.matches);
    const syncReduced = () => setMediaReduced(mqReduced.matches);
    syncDesktop();
    syncReduced();
    mqDesktop.addEventListener('change', syncDesktop);
    mqReduced.addEventListener('change', syncReduced);
    return () => {
      mqDesktop.removeEventListener('change', syncDesktop);
      mqReduced.removeEventListener('change', syncReduced);
    };
  }, []);

  const desktopFloatingActive = isDesktop && !reducedMotion;

  useEffect(() => {
    if (!desktopFloatingActive) return;

    let rafId = 0;
    let metrics = {
      trackTop: 64,
      stickyCenterOffset: 418,
      centerX: [272, 0, -310] as [number, number, number],
      centers: [310, 960, 1620] as [number, number, number],
      milestones: [418, 960, 1620] as [number, number, number],
    };

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const trackRect = track.getBoundingClientRect();
      const scrollY = window.scrollY;
      const trackTop = trackRect.top + scrollY;
      const trackCenterX = trackRect.left + trackRect.width / 2;
      const stickyViewportCenter = 64 + Math.max(window.innerHeight - 64, 320) / 2;
      const stickyCenterOffset = stickyViewportCenter - trackTop;

      const getCenter = (
        el: HTMLDivElement | null,
        fallbackX: number,
        fallbackY: number,
      ): { x: number; y: number } => {
        if (!el) return { x: fallbackX, y: fallbackY };
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - trackCenterX,
          y: r.top + scrollY - trackTop + r.height / 2,
        };
      };

      const p0 = getCenter(heroPedestalRef.current, 272, 310);
      const p1 = getCenter(showcasePedestalRef.current, 0, p0.y + 650);
      const p2 = getCenter(storyPedestalRef.current, -310, p1.y + 650);

      const m0 = stickyCenterOffset;
      const m1 = Math.max(m0 + 180, p1.y);
      const m2 = Math.max(m1 + 180, p2.y);

      metrics = {
        trackTop,
        stickyCenterOffset,
        centerX: [p0.x, p1.x, p2.x],
        centers: [p0.y, p1.y, p2.y],
        milestones: [m0, m1, m2],
      };
    };

    const renderFrame = () => {
      rafId = 0;
      const stickyCenterInTrack = window.scrollY + metrics.stickyCenterOffset;
      const [m0, m1, m2] = metrics.milestones;
      const [c0, c1, c2] = metrics.centers;
      const [x0, x1, x2] = metrics.centerX;

      let segIndex: 0 | 1 = 0;
      let linearT = 0;
      let segT = 0;
      let resolvedStage: 0 | 1 | 2 = 0;

      if (stickyCenterInTrack <= m0) {
        segIndex = 0;
        linearT = 0;
        segT = 0;
        resolvedStage = 0;
      } else if (stickyCenterInTrack <= m1) {
        segIndex = 0;
        linearT = clamp01((stickyCenterInTrack - m0) / Math.max(1, m1 - m0));
        segT = cosineEase(linearT);
        resolvedStage = segT < 0.5 ? 0 : 1;
      } else if (stickyCenterInTrack <= m2) {
        segIndex = 1;
        linearT = clamp01((stickyCenterInTrack - m1) / Math.max(1, m2 - m1));
        segT = cosineEase(linearT);
        resolvedStage = segT < 0.5 ? 1 : 2;
      } else {
        segIndex = 1;
        linearT = 1;
        segT = 1;
        resolvedStage = 2;
      }

      setActiveStageIndex((prev) => (prev === resolvedStage ? prev : resolvedStage));

      const fromSpec = STAGE_SPECS[segIndex];
      const toSpec = STAGE_SPECS[segIndex + 1];
      const fromCenterY = [c0, c1][segIndex];
      const toCenterY = [c1, c2][segIndex];
      const fromCenterX = [x0, x1][segIndex];
      const toCenterX = [x1, x2][segIndex];

      // Hero->Showcase stays right until past the left-aligned heading, then sweeps cleanly to center
      const xT =
        segIndex === 0
          ? cosineEase(clamp01((linearT - 0.45) / 0.55))
          : segT;

      const targetXpx = lerp(fromCenterX, toCenterX, xT);
      const targetTrackY = lerp(fromCenterY, toCenterY, segT);
      const deltaY = targetTrackY - stickyCenterInTrack;

      const zPx = lerp(fromSpec.zPx, toSpec.zPx, segT);
      let rotateX = lerp(fromSpec.rotateX, toSpec.rotateX, segT);
      let rotateY = lerp(fromSpec.rotateY, toSpec.rotateY, segT);
      const rotateZ = lerp(fromSpec.rotateZ, toSpec.rotateZ, segT);
      const scale = lerp(fromSpec.scale, toSpec.scale, segT);
      const sheenX = lerp(fromSpec.sheenX, toSpec.sheenX, segT);
      const shadowScale = lerp(fromSpec.shadowScale, toSpec.shadowScale, segT);

      const stage1Weight =
        segIndex === 0
          ? clamp01((segT - 0.55) / 0.45)
          : clamp01(1 - segT / 0.45);

      const px = pointerOffset.current.x * stage1Weight;
      const py = pointerOffset.current.y * stage1Weight;
      rotateY += px * 7;
      rotateX -= py * 5;

      if (slotRef.current) {
        slotRef.current.style.transform = `translate3d(${targetXpx.toFixed(2)}px, ${deltaY.toFixed(2)}px, 0px)`;
      }

      if (preserveRef.current) {
        preserveRef.current.style.transform = `translate3d(0px, 0px, ${zPx.toFixed(2)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (haloRef.current) {
        const totalSpin = clamp01((stickyCenterInTrack - m0) / Math.max(1, m2 - m0)) * 28;
        haloRef.current.style.transform = `translate3d(0, 0, -62px) rotate(${totalSpin.toFixed(2)}deg)`;
      }

      if (shadowRef.current) {
        const sx = (-rotateY * 0.85).toFixed(1);
        shadowRef.current.style.transform = `translate3d(calc(-50% + ${sx}px), 0, -28px) scale(${shadowScale.toFixed(3)})`;
      }

      if (sheenRef.current) {
        const effectiveSheen = sheenX + px * 24;
        const sheenOpacity = 0.22 + Math.min(0.26, Math.abs(rotateY) * 0.014);
        sheenRef.current.style.transform = `translate3d(${effectiveSheen.toFixed(1)}%, 0, 0)`;
        sheenRef.current.style.opacity = sheenOpacity.toFixed(3);
      }

      if (fgTopRef.current) {
        fgTopRef.current.style.transform = `translate3d(${(-rotateY * 1.05).toFixed(1)}px, ${(rotateX * 0.7).toFixed(1)}px, 64px)`;
      }

      if (fgBottomRef.current) {
        fgBottomRef.current.style.transform = `translate3d(${(rotateY * 0.85).toFixed(1)}px, ${(-rotateX * 0.6).toFixed(1)}px, 54px)`;
      }
    };

    const scheduleFrame = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleResizeOrMeasure = () => {
      measure();
      scheduleFrame();
    };

    const handleCustomKick = () => {
      scheduleFrame();
    };

    measure();
    renderFrame();
    const t1 = window.setTimeout(handleResizeOrMeasure, 180);
    const t2 = window.setTimeout(handleResizeOrMeasure, 700);

    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', handleResizeOrMeasure, { passive: true });
    window.addEventListener('chumill:story-update', handleCustomKick);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', handleResizeOrMeasure);
      window.removeEventListener('chumill:story-update', handleCustomKick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [desktopFloatingActive]);

  const contextValue = useMemo<ScrollStoryContextValue>(
    () => ({
      reducedMotion,
      desktopFloatingActive,
      pointerOffset,
      heroPedestalRef,
      showcasePedestalRef,
      storyPedestalRef,
      activeStageIndex,
    }),
    [reducedMotion, desktopFloatingActive, activeStageIndex],
  );

  return (
    <ScrollStoryContext.Provider value={contextValue}>
      <div ref={trackRef} className="relative">
        {desktopFloatingActive && (
          <div
            aria-hidden="true"
            data-testid="scroll-3d-desktop-layer"
            data-active-stage={activeStageIndex}
            className="hidden lg:block absolute inset-0 pointer-events-none z-20"
          >
            <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-x-clip flex items-center justify-center">
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                <div
                  ref={slotRef}
                  className="w-full flex items-center justify-center will-change-transform"
                >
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
                    sizeClassName="w-[370px] xl:w-[435px] aspect-[3/2]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {children}
      </div>
    </ScrollStoryContext.Provider>
  );
};
