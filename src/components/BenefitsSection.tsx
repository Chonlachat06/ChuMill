import React from 'react';
import { Droplets, Feather, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_CONTENT, PRODUCT_BENEFITS } from '../config/brandConfig';

const BenefitIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'soft':
      return <Feather className="w-5 h-5 text-[#D63B7B]" aria-hidden="true" />;
    case 'moisture':
      return <Droplets className="w-5 h-5 text-[#D63B7B]" aria-hidden="true" />;
    case 'smooth':
      return <Sun className="w-5 h-5 text-[#D63B7B]" aria-hidden="true" />;
    case 'fragrance-free':
    case 'silicone-free':
    case 'paraben-free':
    case 'alcohol-free':
      return <ShieldCheck className="w-5 h-5 text-[#D63B7B]" aria-hidden="true" />;
    default:
      return <Sparkles className="w-5 h-5 text-[#D63B7B]" aria-hidden="true" />;
  }
};

export const BenefitsSection: React.FC = () => {
  const experienceBenefits = PRODUCT_BENEFITS.filter((b) => b.category === 'experience');
  const formulaBenefits = PRODUCT_BENEFITS.filter((b) => b.category === 'formula');
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section id="highlights" className="py-16 sm:py-24 bg-[#FFF7D6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-[#C82E6F] tracking-wide">
            Product Highlights · จุดเด่นของผลิตภัณฑ์
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#482719]">
            {BRAND_CONTENT.highlightsHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#704938]">
            คุณสมบัติและสูตรปราศจากสารที่กำหนดอย่างเป็นทางการของแบรนด์ ChuMill
          </p>
        </motion.div>

        {/* Top 3 Experience Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experienceBenefits.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-3xl bg-white p-7 border border-[#482719]/8 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#FFF7D6] flex items-center justify-center">
                <BenefitIcon id={benefit.id} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#C82E6F]">
                  {benefit.englishTitle}
                </p>
                <h3 className="font-heading text-xl font-semibold text-[#482719]">
                  {benefit.title}
                </h3>
              </div>
              <p className="text-sm text-[#704938] leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Product Free From Grid (4 Verified Free-From Claims) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {formulaBenefits.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-3xl bg-[#FFFBEB] p-6 border border-[#F15B98]/22 flex flex-col gap-3.5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-white border border-[#482719]/8 flex items-center justify-center shrink-0">
                <BenefitIcon id={benefit.id} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#C82E6F]">
                  {benefit.englishTitle}
                </p>
                <h3 className="font-heading text-lg font-semibold text-[#482719]">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#704938] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
