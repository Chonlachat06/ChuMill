import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeScroll3DTransform,
  computeSectionCss3DPose,
  cosineEase,
  formatPerspectiveTransform,
} from './scroll3d';

test('clamp01 and cosineEase bound values smoothly inside [0, 1]', () => {
  assert.equal(clamp01(-0.4), 0);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
  assert.equal(cosineEase(0), 0);
  assert.ok(Math.abs(cosineEase(0.5) - 0.5) < 1e-12);
  assert.equal(cosineEase(1), 1);
});

test('computeScroll3DTransform interpolates smoothly across Hero, 3D Showcase, and Story stages', () => {
  const hero = computeScroll3DTransform(0, false);
  const showcase = computeScroll3DTransform(0.5, false);
  const story = computeScroll3DTransform(1, false);

  assert.equal(hero.stageIndex, 0);
  assert.equal(hero.xPercent, 25);

  assert.equal(showcase.stageIndex, 1);
  assert.equal(showcase.xPercent, 0);
  assert.ok(showcase.scale > hero.scale, 'Showcase scales up the jar for inspection');
  assert.ok(showcase.rotateY > 0, 'Showcase turns positively across Y axis');

  assert.equal(story.stageIndex, 2);
  assert.equal(story.xPercent, -29);
  assert.ok(story.rotateY < 0, 'Story tilts cleanly toward copy');
});

test('computeScroll3DTransform disables rotation, tilt, and float when prefers-reduced-motion is active', () => {
  for (const p of [0, 0.24, 0.5, 0.72, 1]) {
    const pose = computeScroll3DTransform(p, true);
    assert.equal(pose.rotateX, 0);
    assert.equal(pose.rotateY, 0);
    assert.equal(pose.rotateZ, 0);
    assert.equal(pose.yPx, 0);
    assert.equal(pose.zPx, 0);
    assert.equal(pose.scale, 1);
  }
});

test('computeSectionCss3DPose respects reducedMotion and formats GPU CSS 3D transform strings', () => {
  const active = computeSectionCss3DPose(0.5, false, 'showcase');
  assert.ok(active.scale > 1);
  assert.ok(active.translateZ > 0);

  const reduced = computeSectionCss3DPose(0.5, true, 'showcase');
  assert.equal(reduced.rotateX, 0);
  assert.equal(reduced.rotateY, 0);
  assert.equal(reduced.scale, 1);

  const css = formatPerspectiveTransform({
    xPx: 12,
    yPx: -8,
    zPx: 24,
    rotateX: 7.5,
    rotateY: -12,
    rotateZ: 1.5,
    scale: 1.05,
  });
  assert.match(css, /^translate3d\(12\.00px, -8\.00px, 24\.00px\)/);
  assert.match(css, /rotateX\(7\.50deg\) rotateY\(-12\.00deg\) rotateZ\(1\.50deg\) scale\(1\.0500\)$/);
});
