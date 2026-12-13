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
  id:
    | 'manuka-honey'
    | 'avocado-oil'
    | 'salt-scrub'
    | 'vitamin-b3'
    | 'vitamin-e'
    | 'vitamin-c';
  englishName: string;
  thaiName: string;
  displayLabel: string;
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
  highlight?: boolean;
}

export interface OrganizationAddress {
  roleLabel: string;
  englishRoleLabel: string;
  name: string;
  addressLines: readonly string[];
}

export const PRODUCT_ASSETS = {
  isolatedJar: '/assets/aistudio/______________________________50aeef62.png',
  heroProduct:
    '/assets/aistudio/957157041_2229505791783845_8142252763045451619_n_ea9fb092.jpg',
  ingredientsTexture:
    '/assets/aistudio/957929463_1667812468357345_5999518596772355051_n_d0de1995.jpg',
  experienceVisual:
    '/assets/aistudio/957154581_1630699245767425_505824721112288316_n_b18c24ce.jpg',
} as const;

/**
 * การกำหนดค่าภาพสินค้าจริงสำหรับ Scroll-Linked CSS 3D Showcase
 */
export const PRODUCT_3D_CONFIG = {
  primaryImage: PRODUCT_ASSETS.isolatedJar,
  primaryAlt:
    'กระปุก ChuMill Mochi Honey Vanilla Scrub ภาพผลิตภัณฑ์จริงพร้อมฝาชมพูและฉลากสีครีม 300 ml',
  fallbackImage: PRODUCT_ASSETS.heroProduct,
  fallbackAlt:
    'ChuMill Mochi Honey Vanilla Scrub ภาพถ่ายผลิตภัณฑ์จริงสำหรับโหมดภาพนิ่ง',
  stageNote:
    'จัดแสดงด้วยภาพถ่ายกระปุก ChuMill จริงพร้อมเอฟเฟกต์ CSS 3D ตามระยะการเลื่อน (Scroll-Linked Perspective)',
} as const;

export const BRAND_CONTENT = {
  brandName: 'ChuMill',
  productNameEn: 'Mochi Honey Vanilla Scrub',
  productNameTh: 'โมจิ ฮันนี่ วานิลลา สครับ',
  productDescription: 'สครับน้ำผึ้งวานิลลา เนื้อวิปครีม พร้อมเม็ดสครับละเอียด',
  productPrice: '390 บาท',
  netWeight: '300 กรัม',
  skinType: 'ทุกสภาพผิว',
  shelfLife: '24 เดือน นับจากวันผลิต',
  packagingQuantity: '1 ชิ้น',
  notificationNumber: '73-1-6900027137',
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
  ingredientsHeading: '6 ส่วนผสมสำคัญ',
  textureHeading: 'สัมผัสความนุ่มละมุน',
  highlightsHeading: 'ดูแลผิวในทุกช่วงเวลา',
  contactHeading: 'มาพูดคุยกับ ChuMill กันนะ',
  contactSupportingText:
    'ติดตามข่าวสาร สอบถามรายละเอียดผลิตภัณฑ์ และพูดคุยกับเราได้ผ่านช่องทางต่าง ๆ',
  copyright: '© 2026 ChuMill Brand. สงวนลิขสิทธิ์ตามกฎหมาย',
  footerBrandDescription:
    'Mochi Honey Vanilla Scrub · สครับน้ำผึ้งวานิลลา เนื้อวิปครีม พร้อมเม็ดสครับละเอียด',
  footerBusinessNote:
    'เลขที่ใบรับจดแจ้ง 73-1-6900027137 · จัดจำหน่ายโดย CHUMILL BRAND',
} as const;

export const KEY_INGREDIENTS: IngredientItem[] = [
  {
    number: '01',
    id: 'manuka-honey',
    englishName: 'MANUKA HONEY',
    thaiName: 'น้ำผึ้งมานูก้า',
    displayLabel: 'Manuka Honey — น้ำผึ้งมานูก้า',
    subtitle: 'ความชุ่มชื้นจากธรรมชาติ',
    description:
      'ผสานกลิ่นอายความหอมหวานละมุนของน้ำผึ้งมานูก้า ช่วยโอบอุ้มผิวให้รู้สึกนุ่มนวลและชุ่มชื้นระหว่างการปรนนิบัติผิว',
  },
  {
    number: '02',
    id: 'avocado-oil',
    englishName: 'AVOCADO OIL',
    thaiName: 'น้ำมันอะโวคาโด',
    displayLabel: 'Avocado Oil — น้ำมันอะโวคาโด',
    subtitle: 'เนื้อสัมผัสเนียนลื่นนุ่มนวล',
    description:
      'ช่วยเสริมสัมผัสนุ่มลื่นให้เนื้อวิปครีมเกลี่ยง่ายบนผิว เติมความรู้สึกชุ่มชื้นหลังการล้างออกโดยไม่ทิ้งความรู้สึกแห้งตึง',
  },
  {
    number: '03',
    id: 'salt-scrub',
    englishName: 'SALT SCRUB',
    thaiName: 'เม็ดสครับเกลือ',
    displayLabel: 'Salt Scrub — เม็ดสครับเกลือ',
    subtitle: 'อนุภาคเกลือขัดผิวเนื้อละเอียด',
    description:
      'เม็ดสครับเกลือขนาดละเอียดที่ผสานอยู่ในเนื้อครีมนุ่มเด้ง ช่วยขจัดสิ่งสกปรกอย่างอ่อนโยนในสัมผัสที่ไม่บาดผิว',
  },
  {
    number: '04',
    id: 'vitamin-b3',
    englishName: 'VITAMIN B3',
    thaiName: 'Vitamin B3',
    displayLabel: 'Vitamin B3',
    subtitle: 'ส่วนผสมบำรุงผิวในสูตรวิปครีม',
    description:
      'ส่วนผสมบำรุงผิวที่ผสานอยู่ในเนื้อสครับวิปครีมของ ChuMill เพื่อการดูแลผิวให้นุ่มนวลและน่าสัมผัสในขั้นตอนการสครับ',
  },
  {
    number: '05',
    id: 'vitamin-e',
    englishName: 'VITAMIN E',
    thaiName: 'Vitamin E',
    displayLabel: 'Vitamin E',
    subtitle: 'ช่วยเติมความชุ่มชื้นให้ผิว',
    description:
      'ส่วนผสมบำรุงผิวที่ช่วยเสริมความรู้สึกชุ่มชื้นและนุ่มละมุน ให้ผิวไม่รู้สึกแห้งตึงหลังการทำความสะอาดผิว',
  },
  {
    number: '06',
    id: 'vitamin-c',
    englishName: 'VITAMIN C',
    thaiName: 'Vitamin C',
    displayLabel: 'Vitamin C',
    subtitle: 'ดูแลผิวให้แลดูสดใส',
    description:
      'ส่วนผสมบำรุงผิวที่ร่วมผสานในสูตรสครับน้ำผึ้งวานิลลา เพื่อการดูแลผิวให้แลดูเนียนนุ่มและสดใสอย่างเป็นธรรมชาติ',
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
    id: 'fragrance-free',
    title: 'ปราศจากน้ำหอม',
    englishTitle: 'Fragrance Free',
    description: 'สูตรผลิตภัณฑ์ที่ระบุว่าปราศจากน้ำหอม',
    category: 'formula',
  },
  {
    id: 'silicone-free',
    title: 'ปราศจากซิลิโคน',
    englishTitle: 'Silicone Free',
    description: 'สูตรผลิตภัณฑ์ที่ระบุว่าปราศจากซิลิโคน',
    category: 'formula',
  },
  {
    id: 'paraben-free',
    title: 'ปราศจากพาราเบน',
    englishTitle: 'Paraben Free',
    description: 'สูตรผลิตภัณฑ์ที่ระบุว่าปราศจากพาราเบน',
    category: 'formula',
  },
  {
    id: 'alcohol-free',
    title: 'ปราศจากแอลกอฮอล์',
    englishTitle: 'Alcohol Free',
    description: 'สูตรผลิตภัณฑ์ที่ระบุว่าปราศจากแอลกอฮอล์',
    category: 'formula',
  },
];

export const PRODUCT_OVERVIEW_FIELDS: ProductInfoField[] = [
  {
    id: 'brand',
    label: 'แบรนด์',
    englishLabel: 'Brand',
    value: BRAND_CONTENT.brandName,
  },
  {
    id: 'name-en',
    label: 'ชื่อผลิตภัณฑ์',
    englishLabel: 'Product Name',
    value: BRAND_CONTENT.productNameEn,
  },
  {
    id: 'name-th',
    label: 'ชื่อภาษาไทย',
    englishLabel: 'Thai Product Name',
    value: BRAND_CONTENT.productNameTh,
  },
  {
    id: 'description',
    label: 'รายละเอียดสินค้า',
    englishLabel: 'Product Description',
    value: BRAND_CONTENT.productDescription,
  },
];

export const PRODUCT_PRICE_WEIGHT_FIELDS: ProductInfoField[] = [
  {
    id: 'price',
    label: 'ราคาสินค้า',
    englishLabel: 'Product Price',
    value: BRAND_CONTENT.productPrice,
    highlight: true,
  },
  {
    id: 'net-weight',
    label: 'น้ำหนักสุทธิ',
    englishLabel: 'Net Weight',
    value: BRAND_CONTENT.netWeight,
    highlight: true,
  },
];

export const PRODUCT_SPECIFICATION_FIELDS: ProductInfoField[] = [
  {
    id: 'skin-type',
    label: 'สภาพผิวที่แนะนำ',
    englishLabel: 'Skin Type',
    value: BRAND_CONTENT.skinType,
  },
  {
    id: 'shelf-life',
    label: 'อายุสินค้า',
    englishLabel: 'Shelf Life',
    value: BRAND_CONTENT.shelfLife,
  },
  {
    id: 'packaging-quantity',
    label: 'ปริมาณบรรจุ',
    englishLabel: 'Packaging Quantity',
    value: BRAND_CONTENT.packagingQuantity,
  },
  {
    id: 'notification-number',
    label: 'เลขที่ใบรับจดแจ้ง',
    englishLabel: 'Cosmetic Notification Number',
    value: BRAND_CONTENT.notificationNumber,
    highlight: true,
  },
];

export const PRODUCT_FREE_FROM_ITEMS = PRODUCT_BENEFITS.filter(
  (item) => item.category === 'formula',
);

export const MANUFACTURER_INFO: OrganizationAddress = {
  roleLabel: 'ผู้ผลิต',
  englishRoleLabel: 'Manufacturer',
  name: 'บริษัท เลิร์นนิ่ง คอสไซน์ จำกัด',
  addressLines: [
    'เลขที่ 9/66 ถนนเพชรเกษม',
    'ตำบลขุนแก้ว อำเภอนครชัยศรี',
    'จังหวัดนครปฐม 73120',
  ],
};

export const DISTRIBUTOR_INFO: OrganizationAddress = {
  roleLabel: 'ผู้จัดจำหน่าย',
  englishRoleLabel: 'Distributor',
  name: 'CHUMILL BRAND',
  addressLines: [
    'เลขที่ 70/248 หมู่ 5',
    'ตำบลบึงคำพร้อย อำเภอลำลูกกา',
    'จังหวัดปทุมธานี 12150',
  ],
};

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
    url: 'https://web.facebook.com/profile.php?id=61581927284967&locale=th_TH',
    placeholderKey: '[FACEBOOK_PAGE_URL]',
    placeholderNote: 'พร้อมเข้าชมเพจทางการของ ChuMill',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'ชมภาพผลิตภัณฑ์และเรื่องราวจาก ChuMill',
    buttonLabel: 'ไปที่ Instagram',
    url: 'https://www.instagram.com/chumill.store/',
    placeholderKey: '[INSTAGRAM_PROFILE_URL]',
    placeholderNote: 'พร้อมเข้าชม Instagram ทางการของ ChuMill',
  },
  {
    id: 'line',
    name: 'LINE Official',
    description: 'ติดต่อสอบถามข้อมูลผลิตภัณฑ์กับเรา',
    buttonLabel: 'เพิ่มเพื่อน LINE',
    url: '',
    placeholderKey: '[LINE_OFFICIAL_URL]',
    placeholderNote: 'ยังไม่มีช่องทาง LINE Official ในขณะนี้',
  },
];
