import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BRAND_CONTENT,
  SALES_CHANNELS,
  type SalesChannelConfig,
} from '../config/brandConfig';
import { getChannelStatus } from '../utils/channels';
import { HoneycombCluster, SparkleStar, VanillaBlossom } from './Doodles';

interface ContactSectionProps {
  onOpenInquiry: (channel?: SalesChannelConfig) => void;
}

const SocialIcon: React.FC<{ id: SalesChannelConfig['id'] }> = ({ id }) => {
  if (id === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-[#D63B7B]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z" />
      </svg>
    );
  }

  if (id === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-[#D63B7B]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 text-[#D63B7B]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.2c0-4.2-4-7.7-9-7.7s-9 3.5-9 7.7c0 3.8 3.3 6.9 7.8 7.5.3.1.7.2.8.5.1.3 0 .8 0 1.1l-.2 1.2c0 .3.2.6.6.4 2.4-1.1 5.6-3.4 7.3-5.8 1.2-1.4 1.7-3.1 1.7-4.9Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </svg>
  );
};

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenInquiry }) => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="contact"
      className="contact_section relative overflow-hidden py-16 sm:py-24 bg-[#FFF7D6]"
    >
      <HoneycombCluster className="hidden md:block absolute -bottom-6 -left-8 w-40 h-40 opacity-60 pointer-events-none" />
      <VanillaBlossom className="hidden md:block absolute top-10 right-10 w-16 h-16 opacity-90 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2.5rem] bg-white border border-[#F15B98]/25 p-8 sm:p-12 lg:p-14 shadow-sm"
        >
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#C82E6F]">
              <SparkleStar className="w-4 h-4" color="#F6BE45" />
              <span>Contact & Social Media</span>
              <span aria-hidden="true">·</span>
              <span>ติดต่อแบรนด์ ChuMill</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#482719] leading-tight">
              {BRAND_CONTENT.contactHeading}
            </h2>

            <p className="text-sm sm:text-base text-[#704938] leading-relaxed max-w-2xl mx-auto">
              {BRAND_CONTENT.contactSupportingText}
            </p>
          </div>

          {/* 3 Social Contact Cards (Facebook, Instagram, LINE Official) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SALES_CHANNELS.map((channel, idx) => {
              const status = getChannelStatus(channel);

              return (
                <motion.div
                  key={channel.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="social_card rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-7 flex flex-col gap-6 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="space-y-4 flex-1">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-[#F15B98]/20 flex items-center justify-center">
                      <SocialIcon id={channel.id} />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-heading text-xl font-semibold text-[#482719]">
                        {channel.name}
                      </h3>
                      <p className="text-sm text-[#704938] leading-relaxed">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  {status.isReady && status.href ? (
                    <a
                      href={status.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#D63B7B] hover:bg-[#C02E6B] text-white text-sm font-medium px-6 py-3 min-h-[44px] whitespace-nowrap shadow-sm hover:shadow transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#482719]"
                    >
                      <span>{channel.buttonLabel}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="mt-auto space-y-3 pt-4 border-t border-[#482719]/10">
                      <p className="text-xs text-[#704938] leading-relaxed min-h-[2.25rem]">
                        {status.statusText}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(channel)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FFF7D6] text-[#482719] border border-[#482719]/15 text-xs sm:text-sm font-medium px-4 py-2.5 min-h-[42px] whitespace-nowrap transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
                        <span>เตรียมข้อความสอบถาม</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
