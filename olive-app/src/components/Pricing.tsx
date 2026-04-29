"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 px-4 md:px-8 bg-white relative">
      <div className="max-w-7xl xl:max-w-screen-xl 2xl:max-w-screen-2xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-pall font-[600] text-[#1F3824] leading-[1.1] mb-4 tracking-tight">
            Healthy Choices<br />Honest Pricing
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto">
          {/* Monthly Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#F0F7F2] rounded-[2rem] p-10 flex flex-col"
          >
            <div className="mb-8">
              <h3 className="text-xl font-pall font-bold text-[#1F3824] mb-4">monthly</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-pall font-bold text-[#1F3824]">$14.99</span>
                <span className="text-[#1F3824]/60 font-medium">/monthly</span>
              </div>
            </div>

            <ul className="space-y-5 mb-10 flex-1">
              <li className="flex items-center gap-3 text-[#1F3824] font-medium text-[15px]">
                <div className="w-5 h-5 rounded-full bg-[#386641]/10 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-[#386641] stroke-[3]" />
                </div>
                Unlimited Scans
              </li>
              <li className="flex items-center gap-3 text-[#1F3824] font-medium text-[15px]">
                <div className="w-5 h-5 rounded-full bg-[#386641]/10 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-[#386641] stroke-[3]" />
                </div>
                Unlimited Database Searches
              </li>
              <li className="flex items-center gap-3 text-[#1F3824] font-medium text-[15px]">
                <div className="w-5 h-5 rounded-full bg-[#386641]/10 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-[#386641] stroke-[3]" />
                </div>
                Comprehensive Lab-Testing Data
              </li>
            </ul>

            <button className="w-full bg-[#1F3824] text-white py-4 rounded-full font-bold text-[15px] hover:bg-[#1F3824]/90 active:scale-[0.98] transition-all shadow-sm">
              Subscribe
            </button>
          </motion.div>

          {/* Yearly Plan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#386641] rounded-[2rem] p-10 flex flex-col relative overflow-hidden"
          >
            {/* Top right badges */}
            <div className="absolute top-8 right-8 flex flex-col items-end gap-2">
              <div className="bg-[#AEB93E] text-[#1F3824] px-3 py-1 rounded-full text-[13px] font-bold">
                Get 7 months free
              </div>
              <div className="bg-[#AEB93E] text-[#1F3824] px-3 py-1 rounded-full text-[13px] font-bold">
                60% Savings
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-pall font-bold text-white mb-4">yearly</h3>
              <div className="flex flex-col gap-1">
                <span className="text-[#AEB93E] font-medium line-through decoration-[#AEB93E]/50 text-lg">$179.88</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-pall font-bold text-white">$69.99</span>
                  <span className="text-white/60 font-medium">/yearly</span>
                </div>
              </div>
            </div>

            <ul className="space-y-5 mb-10 flex-1">
              <li className="flex items-center gap-3 text-white font-medium text-[15px]">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-white stroke-[3]" />
                </div>
                Everything in monthly plan
              </li>
            </ul>

            <button className="w-full bg-white text-[#1F3824] py-4 rounded-full font-bold text-[15px] hover:bg-gray-50 active:scale-[0.98] transition-all shadow-sm">
              Subscribe
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
