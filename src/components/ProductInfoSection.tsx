import React from 'react';
import { PRODUCT_INFO_FIELDS } from '../config/brandConfig';
import { ChuMillBee } from './Doodles';

export const ProductInfoSection: React.FC = () => {
  return (
    <section
      id="product-info"
      className="py-16 sm:py-24 bg-white border-y border-[#482719]/8"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-medium text-[#C82E6F] tracking-wide">
              Product Information · ข้อมูลผลิตภัณฑ์
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
              รายละเอียดสินค้า ChuMill
            </h2>
          </div>
          <ChuMillBee className="w-14 h-12 shrink-0 hidden sm:block" />
        </div>

        <div className="rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 overflow-hidden">
          <dl className="divide-y divide-[#482719]/10">
            {PRODUCT_INFO_FIELDS.map((field) => (
              <div
                key={field.id}
                className="px-6 py-5 sm:px-8 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <dt className="sm:col-span-5 space-y-0.5">
                  <span className="block text-sm font-semibold text-[#482719]">
                    {field.label}
                  </span>
                  <span className="block text-xs text-[#704938]/80">
                    {field.englishLabel}
                  </span>
                </dt>
                <dd
                  className={`sm:col-span-7 text-sm sm:text-base leading-relaxed ${
                    field.pendingVerification
                      ? 'text-[#704938] italic'
                      : 'text-[#482719] font-medium'
                  }`}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-5 text-xs sm:text-sm text-[#704938] text-center sm:text-left leading-relaxed">
          ข้อมูลบางรายการ เช่น ขนาดบรรจุ รายละเอียดทางการ และเลขที่ใบรับจดแจ้ง อยู่ระหว่างการตรวจสอบความถูกต้องจากแบรนด์ก่อนเผยแพร่อย่างเป็นทางการ
        </p>
      </div>
    </section>
  );
};
