import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryMessage,
  countConfiguredChannels,
  getChannelStatus,
  isConfiguredChannelUrl,
} from './channels';
import {
  PRODUCT_3D_CONFIG,
  SALES_CHANNELS,
  type SalesChannelConfig,
} from '../config/brandConfig';

test('isConfiguredChannelUrl accepts valid http and https URLs only', () => {
  assert.equal(isConfiguredChannelUrl('https://lin.ee/chumill'), true);
  assert.equal(isConfiguredChannelUrl('http://example.com/shop'), true);
  assert.equal(isConfiguredChannelUrl('  https://instagram.com/chumill  '), true);

  assert.equal(isConfiguredChannelUrl(''), false);
  assert.equal(isConfiguredChannelUrl('   '), false);
  assert.equal(isConfiguredChannelUrl('#'), false);
  assert.equal(isConfiguredChannelUrl('[FACEBOOK_PAGE_URL]'), false);
  assert.equal(isConfiguredChannelUrl('javascript:alert(1)'), false);
  assert.equal(isConfiguredChannelUrl('not-a-url'), false);
});

test('getChannelStatus keeps placeholder channels unlinked without fake URLs', () => {
  const placeholderChannel: SalesChannelConfig = {
    id: 'line',
    name: 'LINE Official',
    description: 'ติดต่อสอบถามข้อมูลผลิตภัณฑ์กับเรา',
    buttonLabel: 'เพิ่มเพื่อน LINE',
    url: '',
    placeholderKey: '[LINE_OFFICIAL_URL]',
    placeholderNote: 'รออัปเดตลิงก์ทางการ ([LINE_OFFICIAL_URL])',
  };

  const status = getChannelStatus(placeholderChannel);
  assert.equal(status.isReady, false);
  assert.equal(status.href, null);
  assert.equal(status.statusText, 'รออัปเดตลิงก์ทางการ ([LINE_OFFICIAL_URL])');
});

test('getChannelStatus returns trimmed href when configured', () => {
  const readyChannel: SalesChannelConfig = {
    id: 'facebook',
    name: 'Facebook',
    description: 'ติดตามข่าวสารและผลิตภัณฑ์จาก ChuMill',
    buttonLabel: 'ไปที่ Facebook',
    url: ' https://facebook.com/chumill.official ',
    placeholderKey: '[FACEBOOK_PAGE_URL]',
    placeholderNote: 'pending',
  };

  const status = getChannelStatus(readyChannel);
  assert.equal(status.isReady, true);
  assert.equal(status.href, 'https://facebook.com/chumill.official');
});

test('SALES_CHANNELS configure official Facebook and Instagram links while LINE stays unlinked', () => {
  assert.deepEqual(
    SALES_CHANNELS.map((c) => c.id),
    ['facebook', 'instagram', 'line'],
  );
  assert.equal(countConfiguredChannels(SALES_CHANNELS), 2);
  const facebook = SALES_CHANNELS.find((c) => c.id === 'facebook')!;
  const instagram = SALES_CHANNELS.find((c) => c.id === 'instagram')!;
  const line = SALES_CHANNELS.find((c) => c.id === 'line')!;
  assert.equal(
    facebook.url,
    'https://web.facebook.com/profile.php?id=61581927284967&locale=th_TH',
  );
  assert.equal(instagram.url, 'https://www.instagram.com/chumill.store/');
  assert.equal(getChannelStatus(line).isReady, false);
});

test('PRODUCT_3D_CONFIG references real isolated product jar PNG and valid fallback image', () => {
  assert.ok(PRODUCT_3D_CONFIG.primaryImage.startsWith('/assets/aistudio/'));
  assert.ok(PRODUCT_3D_CONFIG.primaryImage.endsWith('.png'));
  assert.ok(PRODUCT_3D_CONFIG.fallbackImage.startsWith('/assets/aistudio/'));
});

test('buildInquiryMessage constructs Thai inquiry text with optional custom note', () => {
  const baseMessage = buildInquiryMessage('order-channels');
  assert.match(baseMessage, /ChuMill Mochi Honey Vanilla Scrub/);
  assert.match(baseMessage, /สั่งซื้อผ่านช่องทาง/);

  const withNote = buildInquiryMessage('product-details', 'ขอทราบช่องทางจัดจำหน่ายค่ะ');
  assert.match(withNote, /เพิ่มเติม: ขอทราบช่องทางจัดจำหน่ายค่ะ/);
});
