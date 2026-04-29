"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const NAV_LINKS = [
  { name: "Solutions", href: "#solutions" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Blog", href: "#blog" },
  { name: "Restaurants", href: "#restaurants" },
  { name: "Food", href: "#food" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Image 
              src="/assets/images/olive.svg" 
              alt="Olive Logo" 
              width={100} 
              height={32} 
              className="h-8 w-auto" 
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-medium text-[#1F3824] hover:opacity-60 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a 
              href="#signin" 
              className="text-[15px] font-medium text-[#1F3824] hover:opacity-60 transition-opacity"
            >
              Sign in
            </a>
            <button className="bg-[#1F3824] text-white px-6 py-2.5 rounded-full font-semibold text-[15px] hover:bg-[#1F3824]/90 transition-all shadow-sm active:scale-95">
              Get Olive
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-[#1F3824] p-2"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-black/5 absolute top-full left-0 right-0 shadow-lg"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 text-base font-medium text-[#1F3824] border-b border-gray-50"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <a href="#signin" className="block text-center py-3 text-base font-medium text-[#1F3824]">
                Sign in
              </a>
              <button className="w-full bg-[#1F3824] text-white px-6 py-3 rounded-full font-semibold text-base shadow-sm">
                Get Olive
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
