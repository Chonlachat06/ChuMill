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

test('default SALES_CHANNELS include Facebook, Instagram, LINE with zero fake links', () => {
  assert.deepEqual(
    SALES_CHANNELS.map((c) => c.id),
    ['facebook', 'instagram', 'line'],
  );
  assert.equal(countConfiguredChannels(SALES_CHANNELS), 0);
});

test('PRODUCT_3D_CONFIG keeps glbUrl unpopulated placeholder and valid fallback image', () => {
  assert.equal(isConfiguredChannelUrl(PRODUCT_3D_CONFIG.glbUrl), false);
  assert.ok(PRODUCT_3D_CONFIG.fallbackImage.startsWith('/assets/aistudio/'));
});

test('buildInquiryMessage constructs Thai inquiry text with optional custom note', () => {
  const baseMessage = buildInquiryMessage('order-channels');
  assert.match(baseMessage, /ChuMill Mochi Honey Vanilla Scrub/);
  assert.match(baseMessage, /สั่งซื้อผ่านช่องทาง/);

  const withNote = buildInquiryMessage('product-details', 'ขอทราบช่องทางจัดจำหน่ายค่ะ');
  assert.match(withNote, /เพิ่มเติม: ขอทราบช่องทางจัดจำหน่ายค่ะ/);
});
