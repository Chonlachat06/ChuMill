export interface NavItem {
  id: string;
  href: string;
  label: string;
  matchesIds: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', href: '#hero', label: 'หน้าแรก', matchesIds: ['hero'] },
  {
    id: 'product-3d',
    href: '#product-3d',
    label: 'ผลิตภัณฑ์',
    matchesIds: ['product-3d', 'story', 'texture'],
  },
  {
    id: 'ingredients',
    href: '#ingredients',
    label: 'ส่วนผสม',
    matchesIds: ['ingredients'],
  },
  {
    id: 'highlights',
    href: '#highlights',
    label: 'จุดเด่น',
    matchesIds: ['highlights', 'product-info'],
  },
  { id: 'contact', href: '#contact', label: 'ติดต่อเรา', matchesIds: ['contact'] },
];

export interface SectionRect {
  id: string;
  top: number;
  bottom: number;
}

/**
 * คำนวณ section ที่กำลัง active ตามตำแหน่งการเลื่อนหน้าจอ
 */
export function resolveActiveNavId(
  sections: SectionRect[],
  activationOffset = 140,
): string {
  if (sections.length === 0) return 'hero';

  let currentSectionId = sections[0].id;
  for (const section of sections) {
    if (section.top <= activationOffset) {
      currentSectionId = section.id;
    }
  }

  const matchedNav = NAV_ITEMS.find((item) =>
    item.matchesIds.includes(currentSectionId),
  );
  return matchedNav ? matchedNav.id : 'hero';
}
