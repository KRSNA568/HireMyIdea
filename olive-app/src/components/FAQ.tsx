"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Apple } from "lucide-react";

const faqs = [
  {
    question: "What is the Food Scanner App and how does it work?",
    answer:
      "Olive is an intuitive food scanner app that allows you to scan any product barcode to instantly detect harmful ingredients, seed oils, and additives. It provides a health score and recommends cleaner, 100% organic alternatives.",
  },
  {
    question: "How does Olive ensure the accuracy of the Food Scanner App results?",
    answer:
      "Our database is cross-referenced with independent laboratory testing and expert nutritional guidelines. We use a rigorous validation process to ensure that the ingredient data and health scores are always accurate and up-to-date.",
  },
  {
    question: "Which products can I scan with the Food Scanner App?",
    answer:
      "You can scan virtually any grocery item with a barcode. From snacks and beverages to pantry staples and frozen foods, Olive's extensive database covers millions of products across all major retailers.",
  },
  {
    question: "Can the Food Scanner App be customized to my family's dietary needs?",
    answer:
      "Yes! Olive allows you to set custom dietary preferences and allergy alerts. Whether you're avoiding gluten, dairy, specific nuts, or high-fructose corn syrup, the app will proactively flag those ingredients for you.",
  },
  {
    question: "Is my data secure when I use the Olive?",
    answer:
      "Absolutely. We take your privacy seriously. Your personal data is encrypted and we never sell your information to third parties. We are 100% independent and user-focused.",
  },
  {
    question: "When will the Android version of the Food Scanner App be available?",
    answer:
      "The Android version is currently in development and will be launching soon. You can sign up for our newsletter to be the first to know when it's available on the Google Play Store.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* ─── 100% Independent Section ─── */}
      <section className="bg-white overflow-hidden py-8 md:py-12">
        <div className="pl-4 sm:pl-6 md:pl-10 xl:pl-16">
          {/* Line 1: 100% Independent. — standalone */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] 2xl:text-[9.5rem] font-bold leading-[0.92] tracking-tight text-[#FF9DB4]"
          >
            100%&nbsp;Independent.
          </motion.p>

          {/* Line 2: 'Always.' + description side by side */}
          <div className="flex flex-row items-start gap-6">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
              className="text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] 2xl:text-[9.5rem] font-bold leading-[0.92] tracking-tight text-[#FF9DB4] shrink-0"
            >
              Always.
            </motion.p>

            {/* Description — sits to the right of "Always.", top-aligned */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pt-3 md:pt-5 text-[14px] md:text-[15px] font-bold text-[#1F3824] leading-[1.65] max-w-[220px] md:max-w-[260px]"
            >
              We{" "}
              <span className="text-[#A3B25A]">never monetize</span> through
              brand deals, affiliate links, or ads — so{" "}
              <span className="text-[#A3B25A]">you can trust</span> our{" "}
              <span className="text-[#A3B25A]">recommendations</span> are always
              aligned with our users.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── FAQ Section ─── */}
      <section
        id="faq"
        className="py-14 md:py-20 px-4 md:px-8"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        <div className="max-w-xl md:max-w-2xl xl:max-w-3xl mx-auto">
          {/* Title + emoji */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-start justify-center gap-4 mb-8 text-center"
          >
            <h2 className="text-[2rem] md:text-[2.5rem] font-semibold text-[#1F3824] leading-tight">
              Frequently Asked
              <br />
              Questions by Parents
            </h2>
            <span className="text-5xl mt-1 select-none">🫒</span>
          </motion.div>

          {/* Download button — centred, above the list */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex justify-center mb-12"
          >
            <button className="bg-[#1F3824] text-white px-7 py-3.5 rounded-full font-semibold text-[15px] hover:bg-[#1F3824]/90 transition-all shadow-md flex items-center gap-2">
              <Apple size={17} fill="currentColor" />
              Download for iOS
            </button>
          </motion.div>

          {/* Accordion list */}
          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border-b border-[#D8CFC2] last:border-b-0"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-5 text-left flex justify-between items-center gap-4 group"
                  >
                    <span className="text-[14.5px] font-medium text-[#1F3824] leading-snug">
                      {faq.question}
                    </span>
                    {/* Circle + icon */}
                    <span
                      className={`shrink-0 w-7 h-7 rounded-full border-2 border-[#1F3824] flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                        }`}
                    >
                      <Plus size={14} strokeWidth={2.5} className="text-[#1F3824]" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-[13.5px] text-[#1F3824]/70 leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
