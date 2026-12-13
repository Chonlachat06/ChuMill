import type { SalesChannelConfig } from '../config/brandConfig';

export type InquiryTopicId = 'product-details' | 'texture-usage' | 'order-channels';

export interface InquiryTopic {
  id: InquiryTopicId;
  label: string;
  template: string;
}

export const INQUIRY_TOPICS: InquiryTopic[] = [
  {
    id: 'product-details',
    label: 'สอบถามรายละเอียดสินค้า',
    template:
      'สวัสดีค่ะ สนใจผลิตภัณฑ์ ChuMill Mochi Honey Vanilla Scrub รบกวนขอทราบรายละเอียดเพิ่มเติมค่ะ',
  },
  {
    id: 'texture-usage',
    label: 'สอบถามวิธีใช้และเนื้อสัมผัส',
    template:
      'สวัสดีค่ะ อยากสอบถามข้อมูลเกี่ยวกับเนื้อวิปครีมและวิธีการใช้ ChuMill Mochi Honey Vanilla Scrub ค่ะ',
  },
  {
    id: 'order-channels',
    label: 'สอบถามช่องทางสั่งซื้อ',
    template:
      'สวัสดีค่ะ สนใจสั่งซื้อ ChuMill Mochi Honey Vanilla Scrub ไม่ทราบว่าสามารถสั่งซื้อผ่านช่องทางไหนได้บ้างคะ',
  },
];

/**
 * ตรวจสอบว่า URL ของช่องทางถูกตั้งค่าเป็นลิงก์ HTTP/HTTPS จริงหรือไม่
 */
export function isConfiguredChannelUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getChannelStatus(channel: SalesChannelConfig): {
  isReady: boolean;
  href: string | null;
  statusText: string;
} {
  if (isConfiguredChannelUrl(channel.url)) {
    return {
      isReady: true,
      href: channel.url.trim(),
      statusText: 'พร้อมเข้าชมช่องทางทางการ',
    };
  }
  return {
    isReady: false,
    href: null,
    statusText: channel.placeholderNote,
  };
}

export function countConfiguredChannels(channels: SalesChannelConfig[]): number {
  return channels.filter((channel) => isConfiguredChannelUrl(channel.url)).length;
}

export function buildInquiryMessage(
  topicId: InquiryTopicId,
  customNote?: string,
): string {
  const topic =
    INQUIRY_TOPICS.find((item) => item.id === topicId) ?? INQUIRY_TOPICS[0];
  const note = customNote?.trim();
  if (!note) {
    return topic.template;
  }
  return `${topic.template}\nเพิ่มเติม: ${note}`;
}
