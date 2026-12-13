import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BRAND_CONTENT,
  KEY_INGREDIENTS,
  PRODUCT_ASSETS,
  type IngredientItem,
} from '../config/brandConfig';

const IngredientIllustration: React.FC<{ id: IngredientItem['id'] }> = ({ id }) => {
  if (id === 'manuka-honey') {
    return (
      <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
        <path
          d="M28 40C28 33 34 29 48 29C62 29 68 33 68 40V64C68 71 61 75 48 75C35 75 28 71 28 64V40Z"
          fill="#F6BE45"
          stroke="#482719"
          strokeWidth="2.4"
        />
        <rect
          x="33"
          y="22"
          width="30"
          height="9"
          rx="4.5"
          fill="#F15B98"
          stroke="#482719"
          strokeWidth="2.2"
        />
        <path
          d="M37 31V42C37 44.5 40 46 42 43.5C44 41 44 37 47 37C50 37 51 45 54 45C57 45 58 40 58 31"
          fill="#FFF7D6"
          fillOpacity="0.6"
        />
        <circle cx="48" cy="57" r="7" fill="#FFF7D6" stroke="#482719" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'avocado-oil') {
    return (
      <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
        <path
          d="M48 18C57 18 67 37 67 53C67 66 58.5 75 48 75C37.5 75 29 66 29 53C29 37 39 18 48 18Z"
          fill="#C9DF8A"
          stroke="#482719"
          strokeWidth="2.4"
        />
        <ellipse cx="48" cy="54" rx="9" ry="10" fill="#A66A38" stroke="#482719" strokeWidth="2.2" />
        <path
          d="M72 22C72 22 79 30.5 79 35C79 38.9 75.9 42 72 42C68.1 42 65 38.9 65 35C65 30.5 72 22 72 22Z"
          fill="#F6BE45"
          stroke="#482719"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (id === 'salt-scrub') {
    return (
      <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
        <polygon
          points="48,20 64,34 58,56 38,56 32,34"
          fill="#FFFFFF"
          stroke="#482719"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="27,48 39,54 36,68 23,66 20,56"
          fill="#FFF7D6"
          stroke="#482719"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="68,46 78,54 74,69 61,67 59,55"
          fill="#FFFFFF"
          stroke="#482719"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="39" r="3" fill="#F15B98" />
      </svg>
    );
  }

  if (id === 'vitamin-b3') {
    return (
      <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
        <circle cx="48" cy="48" r="24" fill="#FFE6F0" stroke="#482719" strokeWidth="2.4" />
        <text
          x="48"
          y="54"
          textAnchor="middle"
          fill="#D63B7B"
          fontSize="18"
          fontWeight="700"
          fontFamily="Prompt, sans-serif"
        >
          B3
        </text>
        <circle cx="71" cy="27" r="4.5" fill="#F6BE45" stroke="#482719" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'vitamin-e') {
    return (
      <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
        <path
          d="M48 22C48 22 68 41 68 56C68 67 59 75 48 75C37 75 28 67 28 56C28 41 48 22 48 22Z"
          fill="#F6BE45"
          fillOpacity="0.88"
          stroke="#482719"
          strokeWidth="2.4"
        />
        <text
          x="48"
          y="60"
          textAnchor="middle"
          fill="#482719"
          fontSize="19"
          fontWeight="700"
          fontFamily="Prompt, sans-serif"
        >
          E
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" className="w-24 h-24" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="44" fill="#FFF7D6" />
      <circle cx="48" cy="48" r="23" fill="#FFFBEB" stroke="#482719" strokeWidth="2.4" />
      <circle cx="48" cy="48" r="17" fill="#F6BE45" fillOpacity="0.45" />
      <text
        x="48"
        y="55"
        textAnchor="middle"
        fill="#D63B7B"
        fontSize="20"
        fontWeight="700"
        fontFamily="Prompt, sans-serif"
      >
        C
      </text>
      <path d="M24 28L27 21L30 28L37 31L30 34L27 41L24 34L17 31L24 28Z" fill="#F15B98" />
    </svg>
  );
};

export const IngredientsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<IngredientItem['id']>('manuka-honey');
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const selectedIngredient =
    KEY_INGREDIENTS.find((item) => item.id === selectedId) ?? KEY_INGREDIENTS[0];

  return (
    <section id="ingredients" className="py-16 sm:py-24 bg-[#FFF7D6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#C82E6F] tracking-wide">
              Key Ingredients · ส่วนผสมสำคัญ
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
              {BRAND_CONTENT.ingredientsHeading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#704938] max-w-md">
            คัดสรร 6 ส่วนผสมสำคัญที่ผสานกันอย่างลงตัวในเนื้อวิปครีมสีทองของ ChuMill
          </p>
        </motion.div>

        {/* 6 Ingredient Cards */}
        <div className="ingredients_grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {KEY_INGREDIENTS.map((item, idx) => {
            const isSelected = item.id === selectedId;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className={`ingredient_card text-left rounded-3xl p-7 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B98] ${
                  isSelected
                    ? 'bg-white shadow-md border-2 border-[#F15B98] -translate-y-1'
                    : 'bg-white/90 hover:bg-white border border-[#482719]/10 hover:-translate-y-0.5'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <IngredientIllustration id={item.id} />
                    <span className="text-xs font-medium text-[#C82E6F] tracking-wider whitespace-nowrap shrink-0">
                      {item.number} — {item.englishName}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-heading text-xl font-semibold text-[#482719]">
                      {item.thaiName}
                    </h3>
                    <p className="text-sm font-medium text-[#C82E6F]">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#704938] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#482719]/8 flex items-center justify-between text-xs font-medium text-[#482719]/75">
                  <span>{isSelected ? 'กำลังเลือกดูรายละเอียด' : 'คลิกเพื่อดูจุดเด่น'}</span>
                  <span aria-hidden="true" className="text-[#F15B98]">
                    {isSelected ? '●' : '○'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Supporting Editorial Product Visual */}
        <div className="mt-10 rounded-3xl bg-white border border-[#482719]/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#FFFBEB] flex items-center justify-center">
              {!imgError ? (
                <img
                  src={PRODUCT_ASSETS.ingredientsTexture}
                  alt="กระปุก ChuMill Mochi Honey Vanilla Scrub ท่ามกลางเนื้อสครับวิปครีมสีทองและส่วนผสมสำคัญ"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <IngredientIllustration id={selectedIngredient.id} />
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C82E6F]">
              <span>จุดเด่นส่วนผสมที่เลือก</span>
              <span aria-hidden="true">·</span>
              <span>
                {selectedIngredient.number} — {selectedIngredient.englishName}
              </span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[#482719]">
              {selectedIngredient.thaiName}
            </h3>
            <p className="text-base text-[#704938] leading-relaxed">
              {selectedIngredient.description}
            </p>
            <div className="pt-2 border-t border-[#482719]/10 text-sm text-[#482719]/80">
              ผสานทั้ง 6 ส่วนผสมสำคัญในเนื้อวิปครีมสีทองนุ่มเด้ง เพื่อให้สัมผัสการสครับผิวที่อ่อนโยนและน่าประทับใจ
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
