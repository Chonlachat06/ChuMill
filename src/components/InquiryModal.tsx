import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { BRAND_CONTENT, SALES_CHANNELS, type SalesChannelConfig } from '../config/brandConfig';
import {
  INQUIRY_TOPICS,
  buildInquiryMessage,
  getChannelStatus,
  type InquiryTopicId,
} from '../utils/channels';

interface InquiryModalProps {
  isOpen: boolean;
  initialMode: 'inquiry' | 'channels';
  selectedChannel?: SalesChannelConfig;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  initialMode,
  selectedChannel,
  onClose,
}) => {
  const [topicId, setTopicId] = useState<InquiryTopicId>(
    initialMode === 'channels' ? 'order-channels' : 'product-details',
  );
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTopicId(initialMode === 'channels' ? 'order-channels' : 'product-details');
      setCopied(false);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const preparedMessage = buildInquiryMessage(topicId, customNote);

  const handleCopyMessage = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(preparedMessage);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 bg-[#482719]/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-[#FFFBEB] border border-[#F15B98]/25 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#482719]/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#C82E6F]">
              {BRAND_CONTENT.brandName} · {BRAND_CONTENT.productNameEn}
            </p>
            <h2
              id="inquiry-modal-title"
              className="font-heading text-xl font-semibold text-[#482719]"
            >
              {selectedChannel
                ? `ช่องทาง ${selectedChannel.name}`
                : initialMode === 'channels'
                  ? 'ช่องทางสั่งซื้อและติดต่อทางการ'
                  : 'สอบถามข้อมูลผลิตภัณฑ์'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างติดต่อสอบถาม"
            className="w-10 h-10 rounded-full hover:bg-[#FFF7D6] text-[#482719] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {selectedChannel && !getChannelStatus(selectedChannel).isReady && (
            <div className="rounded-2xl bg-white border border-[#F6BE45] p-4 text-sm text-[#482719] leading-relaxed">
              <p className="font-medium">
                {selectedChannel.name}: {selectedChannel.placeholderNote}
              </p>
              <p className="mt-1 text-xs text-[#704938]">
                สามารถคัดลอกข้อความสอบถามด้านล่างเพื่อส่งถึงทีมงานทาง Facebook หรือ Instagram ได้ทันทีค่ะ
              </p>
            </div>
          )}

          {/* Inquiry Topic Builder */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#482719]">
              เลือกหัวข้อที่ต้องการสอบถาม
            </p>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_TOPICS.map((topic) => {
                const active = topic.id === topicId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicId(topic.id)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D63B7B] text-white'
                        : 'bg-white text-[#482719] border border-[#482719]/12 hover:bg-[#FFF7D6]'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="custom-inquiry-note"
                className="block text-xs font-medium text-[#704938] mb-1.5"
              >
                ข้อความเพิ่มเติม (ไม่บังคับ)
              </label>
              <input
                id="custom-inquiry-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="เช่น สอบถามโปรโมชั่นหรือรายละเอียดการจัดส่ง..."
                className="w-full rounded-2xl bg-white border border-[#482719]/15 px-4 py-2.5 text-sm text-[#482719] placeholder:text-[#704938]/55 focus:outline-2 focus:outline-[#F15B98]"
              />
            </div>

            <div className="rounded-2xl bg-white border border-[#482719]/10 p-4 space-y-3">
              <p className="text-xs font-medium text-[#C82E6F]">
                ข้อความตัวอย่างสำหรับส่งสอบถาม
              </p>
              <p className="text-sm text-[#482719] whitespace-pre-line leading-relaxed">
                {preparedMessage}
              </p>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-2 rounded-full bg-[#F6BE45] hover:bg-[#EBB031] text-[#482719] text-xs sm:text-sm font-medium px-4 py-2 min-h-[38px] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>คัดลอกข้อความเรียบร้อยแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>คัดลอกข้อความสอบถาม</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Official Channels Status List */}
          <div className="space-y-2.5">
            <p className="text-sm font-medium text-[#482719]">
              สถานะช่องทางติดต่อและสั่งซื้อ
            </p>
            <div className="divide-y divide-[#482719]/10 rounded-2xl bg-white border border-[#482719]/10">
              {SALES_CHANNELS.map((channel) => {
                const status = getChannelStatus(channel);
                return (
                  <div
                    key={channel.id}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#482719]">
                        {channel.name}
                      </p>
                      <p className="text-xs text-[#704938]">
                        {status.statusText}
                      </p>
                    </div>
                    {status.isReady && status.href ? (
                      <a
                        href={status.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#C82E6F] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>เปิดลิงก์</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#704938]/80 whitespace-nowrap shrink-0">
                        ยังไม่มีช่องทาง
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
