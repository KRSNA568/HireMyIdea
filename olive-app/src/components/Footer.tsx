"use client";

import { motion } from "framer-motion";
import { Apple } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* ─── CTA Card ─── */}
      <div className="px-4 sm:px-6 md:px-12 xl:px-20 2xl:px-32 pt-10 md:pt-12 pb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-[2rem] overflow-hidden min-h-[280px] md:min-h-[340px] flex items-start"
        >
          {/* Full-bleed photo background */}
          <Image
            src="/assets/images/cta-family.png"
            alt="Family dining together"
            fill
            className="object-cover object-center"
          />
          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Text content — left-aligned, on top of image */}
          <div className="relative z-10 p-8 md:p-12 max-w-lg">
            <h2 className="text-3xl md:text-[2.6rem] font-bold text-white leading-tight mb-6 tracking-tight">
              Keep your family<br />safe with Olive
            </h2>
            <ul className="space-y-2.5 mb-8">
              {[
                "Effortless food scanning",
                "Peace of mind for parents",
                "Healthy product recommendations",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white text-[15px] font-medium">
                  {/* Checkmark circle */}
                  <span className="w-5 h-5 rounded-full bg-white/20 border border-white/50 flex items-center justify-center shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-white text-[#1F3824] px-7 py-3.5 rounded-full font-bold text-[14px] hover:bg-gray-100 transition-all flex items-center gap-2 shadow-md active:scale-95">
              <Apple size={17} fill="currentColor" />
              Download for iOS
            </button>
          </div>
        </motion.div>
      </div>

      {/* ─── Main Footer Card ─── */}
      <div className="px-4 sm:px-6 md:px-12 xl:px-20 2xl:px-32 py-8 md:py-10">
        <div
          className="rounded-[2rem] px-8 md:px-12 py-10"
          style={{ backgroundColor: "#3D5A40" }}
        >
          {/* 3-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
            {/* Col 1 — Tools */}
            <div>
              <h4 className="text-white font-semibold text-[14px] mb-4">Explore More Olive Tools</h4>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                {["Explore Foods", "Allergy Scanner App", "Gluten Free Scanner", "Dairy Free App", "Food Ingredient Checker"].map((t) => (
                  <li key={t}><a href="#" className="hover:text-white transition-colors">{t}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 2 — About */}
            <div>
              <h4 className="text-white font-semibold text-[14px] mb-4">About</h4>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                {["Blog", "Email us", "Contact us"].map((t) => (
                  <li key={t}><a href="#" className="hover:text-white transition-colors">{t}</a></li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Logo + newsletter */}
            <div>
              {/* Olive logo */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#C8D96A] text-2xl font-bold tracking-tight">
                  <Image src="/assets/images/olive.svg" alt="Olive" width={80} height={28} className="brightness-0 invert" />
                </span>
              </div>
              <p className="text-white/70 text-[13px] leading-relaxed mb-4">
                Get the latest lab testing data<br />sent directly to your inbox.
              </p>
              {/* Email row */}
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter Email address"
                  className="bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-[13px] text-white placeholder:text-white/50 focus:outline-none focus:border-white transition-colors flex-1 min-w-0"
                />
                <button
                  type="submit"
                  className="bg-white text-[#3D5A40] px-4 py-2.5 rounded-full text-[13px] font-semibold hover:bg-gray-100 transition-all shrink-0 active:scale-95"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-white/50">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {["Terms of Service", "Privacy Policy", "Refund Policy", "Medical Consent", "Sign in"].map((l) => (
                <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
              ))}
            </div>
            <span>© 2026 Olive Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
