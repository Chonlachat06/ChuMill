import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_CONTENT,
  DISTRIBUTOR_INFO,
  KEY_INGREDIENTS,
  MANUFACTURER_INFO,
  PRODUCT_FREE_FROM_ITEMS,
  PRODUCT_PRICE_WEIGHT_FIELDS,
  PRODUCT_SPECIFICATION_FIELDS,
} from './brandConfig';

test('ChuMill verified product details match brand specification exactly', () => {
  assert.equal(BRAND_CONTENT.brandName, 'ChuMill');
  assert.equal(BRAND_CONTENT.productNameEn, 'Mochi Honey Vanilla Scrub');
  assert.equal(BRAND_CONTENT.productNameTh, 'โมจิ ฮันนี่ วานิลลา สครับ');
  assert.equal(
    BRAND_CONTENT.productDescription,
    'สครับน้ำผึ้งวานิลลา เนื้อวิปครีม พร้อมเม็ดสครับละเอียด',
  );
  assert.equal(BRAND_CONTENT.productPrice, '390 บาท');
  assert.equal(BRAND_CONTENT.netWeight, '300 กรัม');
  assert.equal(BRAND_CONTENT.skinType, 'ทุกสภาพผิว');
  assert.equal(BRAND_CONTENT.shelfLife, '24 เดือน นับจากวันผลิต');
  assert.equal(BRAND_CONTENT.packagingQuantity, '1 ชิ้น');
  assert.equal(BRAND_CONTENT.notificationNumber, '73-1-6900027137');

  assert.deepEqual(
    PRODUCT_PRICE_WEIGHT_FIELDS.map((f) => f.value),
    ['390 บาท', '300 กรัม'],
  );
  assert.deepEqual(
    PRODUCT_SPECIFICATION_FIELDS.map((f) => f.value),
    ['ทุกสภาพผิว', '24 เดือน นับจากวันผลิต', '1 ชิ้น', '73-1-6900027137'],
  );
});

test('ChuMill key ingredients, free-from claims, manufacturer, and distributor match exact list', () => {
  assert.deepEqual(
    KEY_INGREDIENTS.map((item) => item.displayLabel),
    [
      'Manuka Honey — น้ำผึ้งมานูก้า',
      'Avocado Oil — น้ำมันอะโวคาโด',
      'Salt Scrub — เม็ดสครับเกลือ',
      'Vitamin B3',
      'Vitamin E',
      'Vitamin C',
    ],
  );

  assert.deepEqual(
    PRODUCT_FREE_FROM_ITEMS.map((item) => `${item.englishTitle} — ${item.title}`),
    [
      'Fragrance Free — ปราศจากน้ำหอม',
      'Silicone Free — ปราศจากซิลิโคน',
      'Paraben Free — ปราศจากพาราเบน',
      'Alcohol Free — ปราศจากแอลกอฮอล์',
    ],
  );

  assert.equal(MANUFACTURER_INFO.name, 'บริษัท เลิร์นนิ่ง คอสไซน์ จำกัด');
  assert.equal(
    MANUFACTURER_INFO.addressLines.join(' '),
    'เลขที่ 9/66 ถนนเพชรเกษม ตำบลขุนแก้ว อำเภอนครชัยศรี จังหวัดนครปฐม 73120',
  );
  assert.equal(DISTRIBUTOR_INFO.name, 'CHUMILL BRAND');
  assert.equal(
    DISTRIBUTOR_INFO.addressLines.join(' '),
    'เลขที่ 70/248 หมู่ 5 ตำบลบึงคำพร้อย อำเภอลำลูกกา จังหวัดปทุมธานี 12150',
  );
});
