export interface Scroll3DKeyframe {
  progress: number;
  xPercent: number;
  yPx: number;
  zPx: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  sheenXPercent: number;
  shadowScale: number;
  shadowOffsetX: number;
  stageIndex: 0 | 1 | 2;
}

export interface Scroll3DPose {
  progress: number;
  xPercent: number;
  yPx: number;
  zPx: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  sheenXPercent: number;
  sheenOpacity: number;
  shadowScale: number;
  shadowOffsetX: number;
  haloRotateDeg: number;
  foregroundDepthX: number;
  foregroundDepthY: number;
  stageIndex: 0 | 1 | 2;
}

export const DESKTOP_SCROLL_KEYFRAMES: readonly Scroll3DKeyframe[] = [
  // Stage 0: Hero (Right pedestal)
  {
    progress: 0.0,
    xPercent: 25,
    yPx: -8,
    zPx: 0,
    rotateX: 6,
    rotateY: -13,
    rotateZ: -2,
    scale: 0.96,
    sheenXPercent: -42,
    shadowScale: 1.0,
    shadowOffsetX: 12,
    stageIndex: 0,
  },
  // Transition leaving Hero into CSS 3D Showcase
  {
    progress: 0.24,
    xPercent: 16,
    yPx: 6,
    zPx: 18,
    rotateX: 9,
    rotateY: -4,
    rotateZ: -0.5,
    scale: 1.03,
    sheenXPercent: -15,
    shadowScale: 0.95,
    shadowOffsetX: 4,
    stageIndex: 0,
  },
  // Stage 1: CSS 3D Spatial Showcase (Centered spotlight)
  {
    progress: 0.5,
    xPercent: 0,
    yPx: 20,
    zPx: 36,
    rotateX: 11,
    rotateY: 15,
    rotateZ: 2,
    scale: 1.12,
    sheenXPercent: 24,
    shadowScale: 0.88,
    shadowOffsetX: -14,
    stageIndex: 1,
  },
  // Transition leaving Showcase toward Story
  {
    progress: 0.72,
    xPercent: -15,
    yPx: 10,
    zPx: 22,
    rotateX: 8,
    rotateY: 1,
    rotateZ: -0.4,
    scale: 1.02,
    sheenXPercent: -4,
    shadowScale: 0.94,
    shadowOffsetX: 2,
    stageIndex: 1,
  },
  // Stage 2: Product Story (Left 5-column pedestal)
  {
    progress: 1.0,
    xPercent: -29,
    yPx: 0,
    zPx: 14,
    rotateX: 5,
    rotateY: -14,
    rotateZ: -2.2,
    scale: 0.94,
    sheenXPercent: -32,
    shadowScale: 0.98,
    shadowOffsetX: 14,
    stageIndex: 2,
  },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function cosineEase(t: number): number {
  const clamped = clamp01(t);
  return 0.5 - 0.5 * Math.cos(Math.PI * clamped);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * คำนวณค่า CSS 3D (translate3d, rotateX, rotateY, rotateZ, scale, เงา และไฮไลต์)
 * จากระยะการเลื่อน 0..1 สำหรับการเล่าเรื่องแบบต่อเนื่อง 3 จุด: Hero -> 3D Showcase -> Story
 */
export function computeScroll3DTransform(
  rawProgress: number,
  reducedMotion: boolean,
): Scroll3DPose {
  const progress = clamp01(rawProgress);

  if (reducedMotion) {
    const stageIndex: 0 | 1 | 2 =
      progress < 0.34 ? 0 : progress < 0.74 ? 1 : 2;

    return {
      progress,
      xPercent: stageIndex === 0 ? 25 : stageIndex === 1 ? 0 : -29,
      yPx: 0,
      zPx: 0,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      scale: 1,
      sheenXPercent: 0,
      sheenOpacity: 0.14,
      shadowScale: 1,
      shadowOffsetX: 0,
      haloRotateDeg: 0,
      foregroundDepthX: 0,
      foregroundDepthY: 0,
      stageIndex,
    };
  }

  let from = DESKTOP_SCROLL_KEYFRAMES[0];
  let to = DESKTOP_SCROLL_KEYFRAMES[DESKTOP_SCROLL_KEYFRAMES.length - 1];

  for (let i = 0; i < DESKTOP_SCROLL_KEYFRAMES.length - 1; i++) {
    const current = DESKTOP_SCROLL_KEYFRAMES[i];
    const next = DESKTOP_SCROLL_KEYFRAMES[i + 1];
    if (progress >= current.progress && progress <= next.progress) {
      from = current;
      to = next;
      break;
    }
  }

  const span = Math.max(1e-5, to.progress - from.progress);
  const eased = cosineEase((progress - from.progress) / span);

  const rotateX = lerp(from.rotateX, to.rotateX, eased);
  const rotateY = lerp(from.rotateY, to.rotateY, eased);
  const stageIndex = eased < 0.5 ? from.stageIndex : to.stageIndex;

  return {
    progress,
    xPercent: lerp(from.xPercent, to.xPercent, eased),
    yPx: lerp(from.yPx, to.yPx, eased),
    zPx: lerp(from.zPx, to.zPx, eased),
    rotateX,
    rotateY,
    rotateZ: lerp(from.rotateZ, to.rotateZ, eased),
    scale: lerp(from.scale, to.scale, eased),
    sheenXPercent: lerp(from.sheenXPercent, to.sheenXPercent, eased),
    sheenOpacity: 0.22 + Math.min(0.28, Math.abs(rotateY) * 0.015),
    shadowScale: lerp(from.shadowScale, to.shadowScale, eased),
    shadowOffsetX: lerp(from.shadowOffsetX, to.shadowOffsetX, eased),
    haloRotateDeg: progress * 32,
    foregroundDepthX: -rotateY * 1.15,
    foregroundDepthY: rotateX * 0.85,
    stageIndex,
  };
}

/**
 * คำนวณค่า CSS 3D สำหรับการ์ดสินค้าบน Mobile / Section-local view
 */
export function computeSectionCss3DPose(
  rawProgress: number,
  reducedMotion: boolean,
  variant: 'hero' | 'showcase' | 'story',
): {
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  translateY: number;
  translateZ: number;
  scale: number;
  sheenXPercent: number;
  shadowScale: number;
} {
  const progress = clamp01(rawProgress);

  if (reducedMotion) {
    return {
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      translateY: 0,
      translateZ: 0,
      scale: 1,
      sheenXPercent: 0,
      shadowScale: 1,
    };
  }

  const centered = (progress - 0.5) * 2; // -1 .. +1
  const arch = Math.sin(progress * Math.PI); // 0 -> 1 -> 0

  switch (variant) {
    case 'hero':
      return {
        rotateX: 5 + arch * 5,
        rotateY: -10 + progress * 20,
        rotateZ: -1.5 + progress * 3,
        translateY: -6 * arch,
        translateZ: 18 * arch,
        scale: 0.96 + arch * 0.06,
        sheenXPercent: -35 + progress * 70,
        shadowScale: 1 - arch * 0.08,
      };
    case 'showcase':
      return {
        rotateX: 7 + arch * 6,
        rotateY: centered * 16,
        rotateZ: centered * 2,
        translateY: -10 * arch,
        translateZ: 30 * arch,
        scale: 0.98 + arch * 0.1,
        sheenXPercent: centered * 45,
        shadowScale: 0.96 - arch * 0.08,
      };
    case 'story':
      return {
        rotateX: 6 + arch * 4,
        rotateY: -12 * centered,
        rotateZ: -2 * centered,
        translateY: -6 * arch,
        translateZ: 16 * arch,
        scale: 0.96 + arch * 0.06,
        sheenXPercent: -centered * 38,
        shadowScale: 0.98 - arch * 0.06,
      };
  }
}

export function formatPerspectiveTransform(pose: {
  xPx?: number;
  yPx?: number;
  zPx?: number;
  rotateX: number;
  rotateY: number;
  rotateZ?: number;
  scale: number;
}): string {
  const x = (pose.xPx ?? 0).toFixed(2);
  const y = (pose.yPx ?? 0).toFixed(2);
  const z = (pose.zPx ?? 0).toFixed(2);
  const rx = pose.rotateX.toFixed(2);
  const ry = pose.rotateY.toFixed(2);
  const rz = (pose.rotateZ ?? 0).toFixed(2);
  const s = pose.scale.toFixed(4);

  return `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`;
}
