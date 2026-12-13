export interface SalesChannelConfig {
  id: 'facebook' | 'instagram' | 'line';
  name: string;
  description: string;
  buttonLabel: string;
  /**
   * ใส่ URL จริงของช่องทางทางการ (เช่น https://facebook.com/... หรือ https://lin.ee/...)
   * ปล่อยว่าง "" หากแบรนด์ยังไม่พร้อมเปิดเผยลิงก์ทางการ (ห้ามใส่ URL ปลอม)
   */
  url: string;
  placeholderKey: string;
  placeholderNote: string;
}

export interface IngredientItem {
  number: string;
  id: 'manuka-honey' | 'avocado-oil' | 'salt-scrub';
  englishName: string;
  thaiName: string;
  subtitle: string;
  description: string;
}

export interface TextureHighlight {
  id: 'whipped' | 'fine-particles' | 'soft-touch' | 'gentle-feel';
  title: string;
  englishSubtitle: string;
  detail: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
  category: 'experience' | 'formula';
}

export interface ProductInfoField {
  id: string;
  label: string;
  englishLabel: string;
  value: string;
  pendingVerification?: boolean;
}

export const PRODUCT_ASSETS = {
  heroProduct:
    '/assets/aistudio/957157041_2229505791783845_8142252763045451619_n_ea9fb092.jpg',
  ingredientsTexture:
    '/assets/aistudio/957929463_1667812468357345_5999518596772355051_n_d0de1995.jpg',
  experienceVisual:
    '/assets/aistudio/957154581_1630699245767425_505824721112288316_n_b18c24ce.jpg',
} as const;

/**
 * การกำหนดค่าโมเดล 3D (GLB Configuration Placeholder)
 * ใส่ URL จริงของไฟล์ .glb เมื่อพร้อมใช้งาน (ระบบจะโหลดเมื่อใกล้ถึงหน้าจอ)
 * หากยังเป็นค่าว่าง "" ระบบจะแสดงโมเดล 3D ตัวอย่างเชิงโต้ตอบที่อิงรูปทรงและสีของกระปุกจริง
 * พร้อมตัวเลือกสลับชมภาพถ่ายสินค้าจริงได้ทันที
 */
export const PRODUCT_3D_CONFIG = {
  glbUrl: '',
  glbPlaceholderNote:
    'กำลังแสดงกระปุก 3 มิติเชิงโต้ตอบตามรูปทรงและฉลากด้านหน้าจริง (พร้อมรองรับไฟล์โมเดล 3D ทางการของแบรนด์)',
  fallbackImage: PRODUCT_ASSETS.heroProduct,
  fallbackAlt:
    'ChuMill Mochi Honey Vanilla Scrub ภาพถ่ายผลิตภัณฑ์จริงสำหรับโหมดภาพนิ่ง',
} as const;

export const BRAND_CONTENT = {
  brandName: 'ChuMill',
  productNameEn: 'Mochi Honey Vanilla Scrub',
  productNameTh: 'โมจิ ฮันนี่ วานิลลา สครับ',
  heroHeadline: 'ความละมุนที่อยากให้ผิวได้สัมผัส',
  heroSupportingText:
    'สครับน้ำผึ้งวานิลลา เนื้อวิปครีม พร้อมเม็ดสครับละเอียด เติมเต็มช่วงเวลาดูแลผิวให้เป็นช่วงเวลาแห่งความละมุน',
  heroPrimaryCta: 'ค้นพบความละมุน',
  heroSecondaryCta: 'ดูรายละเอียดสินค้า',
  storyHeading: 'รู้จักความละมุนจาก ChuMill',
  storySubtitle: 'Sweetness Meets Skincare',
  storyCopy:
    'เติมความละมุนให้ช่วงเวลาดูแลผิว ด้วยสครับเนื้อวิปครีม กลิ่นอายของน้ำผึ้งและวานิลลา',
  storyNote:
    'ออกแบบมาเพื่อให้ทุกขั้นตอนการสครับผิวรู้สึกอ่อนโยน นุ่มเด้ง และน่าหลงใหลในแบบของ ChuMill',
  ingredientsHeading: '3 ส่วนผสมสำคัญ',
  textureHeading: 'สัมผัสความนุ่มละมุน',
  highlightsHeading: 'ดูแลผิวในทุกช่วงเวลา',
  contactHeading: 'มาพูดคุยกับ ChuMill กันนะ',
  contactSupportingText:
    'ติดตามข่าวสาร สอบถามรายละเอียดผลิตภัณฑ์ และพูดคุยกับเราได้ผ่านช่องทางต่าง ๆ',
  copyright: '© 2026 ChuMill Brand. สงวนลิขสิทธิ์ตามกฎหมาย',
  footerBrandDescription:
    'Mochi Honey Vanilla Scrub · สครับน้ำผึ้งวานิลลา เนื้อวิปครีม ความละมุนที่อยากให้ผิวได้สัมผัส',
  footerBusinessNote:
    'ข้อมูลผู้ผลิต ผู้จัดจำหน่าย และเลขที่จดแจ้งทางการ อยู่ระหว่างการตรวจสอบความถูกต้องก่อนเผยแพร่',
} as const;

export const KEY_INGREDIENTS: IngredientItem[] = [
  {
    number: '01',
    id: 'manuka-honey',
    englishName: 'MANUKA HONEY',
    thaiName: 'น้ำผึ้งมานูก้า',
    subtitle: 'ความชุ่มชื้นจากธรรมชาติ',
    description:
      'ผสานกลิ่นอายความหอมหวานละมุนของน้ำผึ้งมานูก้า ช่วยโอบอุ้มผิวให้รู้สึกนุ่มนวลและชุ่มชื้นระหว่างการปรนนิบัติผิว',
  },
  {
    number: '02',
    id: 'avocado-oil',
    englishName: 'AVOCADO OIL',
    thaiName: 'น้ำมันอะโวคาโด',
    subtitle: 'เนื้อสัมผัสเนียนลื่นนุ่มนวล',
    description:
      'ช่วยเสริมสัมผัสนุ่มลื่นให้เนื้อวิปครีมเกลี่ยง่ายบนผิว เติมความรู้สึกชุ่มชื้นหลังการล้างออกโดยไม่ทิ้งความรู้สึกแห้งตึง',
  },
  {
    number: '03',
    id: 'salt-scrub',
    englishName: 'SALT SCRUB',
    thaiName: 'เม็ดสครับเกลือ',
    subtitle: 'อนุภาคเกลือขัดผิวเนื้อละเอียด',
    description:
      'เม็ดสครับเกลือขนาดละเอียดที่ผสานอยู่ในเนื้อครีมนุ่มเด้ง ช่วยขจัดสิ่งสกปรกอย่างอ่อนโยนในสัมผัสที่ไม่บาดผิว',
  },
];

export const TEXTURE_HIGHLIGHTS: TextureHighlight[] = [
  {
    id: 'whipped',
    title: 'Whipped Cream Texture',
    englishSubtitle: 'เนื้อวิปครีมนุ่มเด้ง',
    detail:
      'เนื้อสครับวิปครีมนุ่มฟูสีทองละมุน ตักง่าย เกลี่ยลื่นไปกับผิว พร้อมกลิ่นอายความหอมของน้ำผึ้งและวานิลลา',
  },
  {
    id: 'fine-particles',
    title: 'Fine Scrub Particles',
    englishSubtitle: 'เม็ดสครับเกลือละเอียด',
    detail:
      'อนุภาคสครับเกลือละเอียดสม่ำเสมอ กระจายตัวทั่วเนื้อวิปครีม เพื่อประสบการณ์การขัดผิวที่นุ่มนวล',
  },
  {
    id: 'soft-touch',
    title: 'สัมผัสนุ่มละมุน',
    englishSubtitle: 'Soft & Creamy Feel',
    detail:
      'สัมผัสครีมนุ่มเด้งดุจโมจิ ช่วยให้ช่วงเวลาสครับผิวในห้องน้ำกลายเป็นช่วงเวลาแห่งความผ่อนคลาย',
  },
  {
    id: 'gentle-feel',
    title: 'ละเอียด ไม่บาดผิว',
    englishSubtitle: 'Gentle Exfoliation Experience',
    detail:
      'เนื้อสครับที่ออกแบบมาให้ละเอียดและนุ่มนวลต่อผิวสัมผัส ตามรายละเอียดที่ระบุในสื่อผลิตภัณฑ์ของแบรนด์',
  },
];

export const PRODUCT_BENEFITS: BenefitItem[] = [
  {
    id: 'soft',
    title: 'นุ่มละมุน',
    englishTitle: 'Soft Touch',
    description:
      'สัมผัสนุ่มนวลจากเนื้อวิปครีมและน้ำมันอะโวคาโด มอบความรู้สึกสบายผิวขณะใช้',
    category: 'experience',
  },
  {
    id: 'moisture',
    title: 'เติมความชุ่มชื้น',
    englishTitle: 'Hydrating Care',
    description: 'ช่วยให้ผิวรู้สึกชุ่มชื้น ไม่แห้งกร้านหลังการสครับทำความสะอาดผิว',
    category: 'experience',
  },
  {
    id: 'smooth',
    title: 'ผิวเนียนใส',
    englishTitle: 'Smooth Radiance',
    description:
      'ช่วยดูแลผิวให้แลดูเนียนนุ่มและสดใสขึ้นเมื่อใช้อย่างต่อเนื่องตามขั้นตอนปกติ',
    category: 'experience',
  },
  {
    id: 'paraben-free',
    title: 'Paraben Free',
    englishTitle: 'ปราศจากพาราเบน',
    description: 'สูตรที่ระบุในสื่อผลิตภัณฑ์ว่าปราศจากสารกันเสียกลุ่มพาราเบน',
    category: 'formula',
  },
  {
    id: 'alcohol-free',
    title: 'Alcohol Free',
    englishTitle: 'ปราศจากแอลกอฮอล์',
    description:
      'สูตรที่ระบุในสื่อผลิตภัณฑ์ว่าปราศจากแอลกอฮอล์ เพื่อสัมผัสที่อ่อนโยนยิ่งขึ้น',
    category: 'formula',
  },
];

export const PRODUCT_INFO_FIELDS: ProductInfoField[] = [
  {
    id: 'name',
    label: 'ชื่อผลิตภัณฑ์',
    englishLabel: 'Product Name',
    value: 'ChuMill Mochi Honey Vanilla Scrub',
  },
  {
    id: 'category',
    label: 'หมวดหมู่สินค้า',
    englishLabel: 'Product Category',
    value: 'Body Scrub / Skincare',
  },
  {
    id: 'size',
    label: 'ขนาดบรรจุ',
    englishLabel: 'Product Size',
    value: 'รอตรวจสอบข้อมูลก่อนเผยแพร่',
    pendingVerification: true,
  },
  {
    id: 'description',
    label: 'รายละเอียดสินค้า',
    englishLabel: 'Product Description',
    value: 'สครับน้ำผึ้งวานิลลา เนื้อวิปครีม (รอการยืนยันข้อความทางการจากแบรนด์)',
    pendingVerification: true,
  },
  {
    id: 'notification-number',
    label: 'เลขที่ใบรับจดแจ้ง',
    englishLabel: 'Notification Number',
    value: 'รอตรวจสอบข้อมูลทางการก่อนเผยแพร่',
    pendingVerification: true,
  },
];

/**
 * ช่องทางติดต่อแบรนด์ ChuMill อย่างเป็นทางการ (Facebook, Instagram, LINE Official)
 * ใส่ URL จริงของแบรนด์ในช่อง url เพื่อเปิดใช้งานปุ่มลิงก์ภายนอกอัตโนมัติ
 */
export const SALES_CHANNELS: SalesChannelConfig[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'ติดตามข่าวสารและผลิตภัณฑ์จาก ChuMill',
    buttonLabel: 'ไปที่ Facebook',
    url: '',
    placeholderKey: '[FACEBOOK_PAGE_URL]',
    placeholderNote: 'รออัปเดตลิงก์ทางการ ([FACEBOOK_PAGE_URL])',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'ชมภาพผลิตภัณฑ์และเรื่องราวจาก ChuMill',
    buttonLabel: 'ไปที่ Instagram',
    url: '',
    placeholderKey: '[INSTAGRAM_PROFILE_URL]',
    placeholderNote: 'รออัปเดตลิงก์ทางการ ([INSTAGRAM_PROFILE_URL])',
  },
  {
    id: 'line',
    name: 'LINE Official',
    description: 'ติดต่อสอบถามข้อมูลผลิตภัณฑ์กับเรา',
    buttonLabel: 'เพิ่มเพื่อน LINE',
    url: '',
    placeholderKey: '[LINE_OFFICIAL_URL]',
    placeholderNote: 'รออัปเดตลิงก์ทางการ ([LINE_OFFICIAL_URL])',
  },
];
