import React from 'react';
import { Building2, Check, Package, ShieldCheck, Sparkles, Store, Tag } from 'lucide-react';
import {
  DISTRIBUTOR_INFO,
  KEY_INGREDIENTS,
  MANUFACTURER_INFO,
  PRODUCT_FREE_FROM_ITEMS,
  PRODUCT_OVERVIEW_FIELDS,
  PRODUCT_PRICE_WEIGHT_FIELDS,
  PRODUCT_SPECIFICATION_FIELDS,
} from '../config/brandConfig';
import { ChuMillBee } from './Doodles';

export const ProductInfoSection: React.FC = () => {
  return (
    <section
      id="product-info"
      className="py-16 sm:py-24 bg-white border-y border-[#482719]/8"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

        {/* 1. Product Overview & 2. Product Price & Weight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 1. Product Overview */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-white border border-[#F15B98]/25 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#C82E6F]">01 · Product Overview</p>
                  <h3 className="font-heading text-lg font-semibold text-[#482719]">
                    ข้อมูลภาพรวมผลิตภัณฑ์
                  </h3>
                </div>
              </div>

              <dl className="divide-y divide-[#482719]/10">
                {PRODUCT_OVERVIEW_FIELDS.map((field) => (
                  <div
                    key={field.id}
                    className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-5">
                      <span className="block text-xs sm:text-sm font-semibold text-[#482719]">
                        {field.label}
                      </span>
                      <span className="block text-xs text-[#704938]/75">
                        {field.englishLabel}
                      </span>
                    </dt>
                    <dd className="sm:col-span-7 text-sm sm:text-base font-medium text-[#482719] leading-relaxed">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 2. Product Price & Weight */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FFF7D6] border border-[#F15B98]/25 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white border border-[#F15B98]/25 flex items-center justify-center shrink-0">
                <Tag className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#C82E6F]">02 · Product Price & Weight</p>
                <h3 className="font-heading text-lg font-semibold text-[#482719]">
                  ราคาและปริมาณสุทธิ
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 flex-1">
              {PRODUCT_PRICE_WEIGHT_FIELDS.map((field) => (
                <div
                  key={field.id}
                  className="rounded-2xl bg-white border border-[#482719]/10 p-5 flex flex-col justify-center gap-1"
                >
                  <p className="text-xs font-medium text-[#704938]">
                    {field.label} · {field.englishLabel}
                  </p>
                  <p className="font-heading text-2xl sm:text-3xl font-semibold text-[#D63B7B]">
                    {field.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Key Ingredients & 4. Product Free From */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3. Key Ingredients */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white border border-[#F6BE45]/60 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#C82E6F]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#C82E6F]">03 · Key Ingredients</p>
                <h3 className="font-heading text-lg font-semibold text-[#482719]">
                  ส่วนผสมสำคัญ (6 รายการ)
                </h3>
              </div>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KEY_INGREDIENTS.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#482719]/8 px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="w-7 h-7 rounded-full bg-[#FFF7D6] text-[#C82E6F] text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.number}
                  </span>
                  <span className="text-sm font-medium text-[#482719] leading-snug">
                    {item.displayLabel}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* 4. Product Free From */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white border border-[#F15B98]/25 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#C82E6F]">04 · Product Free From</p>
                <h3 className="font-heading text-lg font-semibold text-[#482719]">
                  ข้อมูลสูตรปราศจากสารที่กำหนด
                </h3>
              </div>
            </div>

            <ul className="space-y-3">
              {PRODUCT_FREE_FROM_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#482719]/8 px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F15B98]/15 text-[#D63B7B] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#482719]">
                    {item.englishTitle} — {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. Product Specifications */}
        <div className="rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white border border-[#F15B98]/25 flex items-center justify-center shrink-0">
              <Package className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#C82E6F]">05 · Product Specifications</p>
              <h3 className="font-heading text-lg font-semibold text-[#482719]">
                ข้อมูลจำเพาะและเลขที่ใบรับจดแจ้ง
              </h3>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_SPECIFICATION_FIELDS.map((field) => (
              <div
                key={field.id}
                className="rounded-2xl bg-white border border-[#482719]/8 p-4 space-y-1.5"
              >
                <dt className="space-y-0.5">
                  <span className="block text-xs font-medium text-[#704938]">
                    {field.label}
                  </span>
                  <span className="block text-[11px] text-[#704938]/75">
                    {field.englishLabel}
                  </span>
                </dt>
                <dd
                  className={`text-sm sm:text-base font-semibold leading-snug ${
                    field.highlight ? 'text-[#C82E6F]' : 'text-[#482719]'
                  }`}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 6. Manufacturer & Distributor */}
        <div className="rounded-3xl bg-[#FFFBEB] border border-[#482719]/10 p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#C82E6F]">
              06 · Manufacturer & Distributor
            </p>
            <h3 className="font-heading text-lg font-semibold text-[#482719]">
              ข้อมูลผู้ผลิตและผู้จัดจำหน่าย
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[MANUFACTURER_INFO, DISTRIBUTOR_INFO].map((org, idx) => (
              <div
                key={org.roleLabel}
                className="rounded-2xl bg-white border border-[#482719]/10 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-[#FFF7D6] flex items-center justify-center shrink-0">
                    {idx === 0 ? (
                      <Building2 className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
                    ) : (
                      <Store className="w-4 h-4 text-[#D63B7B]" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#C82E6F]">
                      {org.roleLabel} · {org.englishRoleLabel}
                    </p>
                    <h4 className="font-heading text-base font-semibold text-[#482719]">
                      {org.name}
                    </h4>
                  </div>
                </div>

                <div className="text-sm text-[#704938] leading-relaxed pl-0.5">
                  <p className="text-xs font-medium text-[#482719]/80 mb-0.5">ที่อยู่:</p>
                  {org.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
