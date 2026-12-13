import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveActiveNavId } from './navigation';

test('resolveActiveNavId returns hero at top of page', () => {
  const sections = [
    { id: 'hero', top: 0, bottom: 700 },
    { id: 'product-3d', top: 700, bottom: 1400 },
    { id: 'story', top: 1400, bottom: 2000 },
    { id: 'ingredients', top: 2000, bottom: 2800 },
    { id: 'contact', top: 2800, bottom: 3500 },
  ];

  assert.equal(resolveActiveNavId(sections, 140), 'hero');
});

test('resolveActiveNavId maps sub-sections to parent nav group', () => {
  const sections = [
    { id: 'hero', top: -1500, bottom: -800 },
    { id: 'product-3d', top: -800, bottom: -100 },
    { id: 'story', top: -100, bottom: 500 },
    { id: 'ingredients', top: 500, bottom: 1200 },
    { id: 'highlights', top: 1200, bottom: 1900 },
    { id: 'product-info', top: 1900, bottom: 2400 },
    { id: 'contact', top: 2400, bottom: 3000 },
  ];

  assert.equal(resolveActiveNavId(sections, 140), 'product-3d');

  const scrolledToInfo = sections.map((s) => ({
    ...s,
    top: s.top - 1800,
    bottom: s.bottom - 1800,
  }));
  assert.equal(resolveActiveNavId(scrolledToInfo, 140), 'highlights');

  const scrolledToContact = sections.map((s) => ({
    ...s,
    top: s.top - 2350,
    bottom: s.bottom - 2350,
  }));
  assert.equal(resolveActiveNavId(scrolledToContact, 140), 'contact');
});
