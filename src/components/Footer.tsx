import React from 'react';
import { BRAND_CONTENT, SALES_CHANNELS } from '../config/brandConfig';
import { getChannelStatus } from '../utils/channels';

interface FooterProps {
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry }) => {
  return (
    <footer className="footer_component bg-white border-t border-[#482719]/10 py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#482719]/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-2.5">
            <p className="font-heading text-2xl font-semibold text-[#F15B98]">
              {BRAND_CONTENT.brandName}
            </p>
            <p className="text-sm font-medium text-[#482719]">
              {BRAND_CONTENT.productNameEn} ({BRAND_CONTENT.productNameTh})
            </p>
            <p className="text-xs sm:text-sm text-[#704938] leading-relaxed">
              {BRAND_CONTENT.footerBrandDescription}
            </p>
          </div>

          {/* Section Links */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#482719] tracking-wide">
              สำรวจหน้าเว็บ
            </p>
            <ul className="space-y-1.5 text-sm text-[#704938]">
              <li>
                <a href="#hero" className="hover:text-[#C82E6F] transition-colors">
                  หน้าแรก
                </a>
              </li>
              <li>
                <a href="#product-3d" className="hover:text-[#C82E6F] transition-colors">
                  ผลิตภัณฑ์ 3D
                </a>
              </li>
              <li>
                <a href="#ingredients" className="hover:text-[#C82E6F] transition-colors">
                  ส่วนผสมสำคัญ
                </a>
              </li>
              <li>
                <a href="#highlights" className="hover:text-[#C82E6F] transition-colors">
                  จุดเด่นสินค้า
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Channels (Facebook, Instagram, LINE) */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#482719] tracking-wide">
              ช่องทางติดต่อ ChuMill
            </p>
            <ul className="space-y-1.5 text-sm text-[#704938]">
              {SALES_CHANNELS.map((channel) => {
                const status = getChannelStatus(channel);
                return (
                  <li key={channel.id} className="flex items-center justify-between gap-2">
                    <span>{channel.name}</span>
                    {status.isReady && status.href ? (
                      <a
                        href={status.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#C82E6F] hover:underline"
                      >
                        {channel.buttonLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenInquiry}
                        className="text-xs text-[#704938]/80 hover:text-[#C82E6F] underline decoration-dotted cursor-pointer"
                      >
                        รออัปเดตลิงก์ทางการ
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#704938]">
          <p>{BRAND_CONTENT.footerBusinessNote}</p>
          <p className="whitespace-nowrap shrink-0">{BRAND_CONTENT.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
