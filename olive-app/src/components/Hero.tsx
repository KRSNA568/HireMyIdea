"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { Apple, Heart, Share, ShieldAlert, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const scannerProducts = [
  {
    id: 1,
    emoji: "🫙",
    title: "Fig and Olive Crackers, Fig and Olive",
    brand: "Lesley Stowe",
    score: 46,
    scoreText: "Avoid",
    scoreDotHex: "#FF4D4F",
    oliverSays:
      '"This product\'s low score mainly comes from processed sugars like honey and brown sugar, which can impact your family\'s health when consumed frequently, especially for kids who are still developing. Several additives aren\'t ideal for your goal of avoiding processed foods."',
  },
  {
    id: 2,
    emoji: "🍪",
    title: "Larabar Chocolate Chip Cookie Dough Fruit & Nut",
    brand: "Larabar",
    score: 92,
    scoreText: "Excellent",
    scoreDotHex: "#386641",
    oliverSays:
      '"This product scored well because it doesn\'t contain processed sugars, harmful additives, or seed oils — making it a healthier choice for your family, especially as an occasional treat."',
  },
  {
    id: 3,
    emoji: "🫧",
    title: "Strawberry Vanilla Sparkling Tonic",
    brand: "Olipop",
    score: 85,
    scoreText: "Good",
    scoreDotHex: "#52C41A",
    oliverSays:
      '"A great alternative to traditional soda. It has significantly lower sugar content and includes prebiotics for gut health. We love that it avoids high fructose corn syrup and artificial colors."',
  },
];

type Product = (typeof scannerProducts)[number];

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="w-16 h-1 bg-gray-200 rounded-full mt-3 mx-auto overflow-hidden">
      <motion.div
        key={activeIndex}
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 4, ease: "linear" }}
        className="h-full bg-gray-400 rounded-full"
      />
    </div>
  );
}

// ─── Carousel ─────────────────────────────────────────────────────────────────
// overflow-visible so inactive cards bleed outside the phone frame,
// exactly matching the screenshot where blurred side cards are visible.

function ProductCarousel({ activeIndex }: { activeIndex: number }) {
  // Phone inner width = 340px - (12px border × 2) = 316px → midpoint = 158px
  // Each card: 160px wide + 24px gap = 184px per slot; half card = 80px
  const trackX = `calc(158px - ${activeIndex * 184}px - 80px)`;

  return (
    <div className="h-[150px] w-full relative overflow-visible">
      <motion.div
        className="flex items-center gap-6 absolute left-0"
        animate={{ x: trackX }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {scannerProducts.map((p, i) => (
          <motion.div
            key={p.id}
            animate={{
              scale: i === activeIndex ? 1 : 0.78,
              opacity: i === activeIndex ? 1 : 0.45,
              zIndex: i === activeIndex ? 10 : 0,
            }}
            transition={{ duration: 0.35 }}
            className="w-40 h-32 rounded-3xl overflow-hidden bg-white shrink-0 flex items-center justify-center border border-gray-100 shadow-sm"
          >
            <span className="text-5xl select-none">{p.emoji}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Product Details ──────────────────────────────────────────────────────────

function ProductDetails({ product }: { product: Product }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={product.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col"
      >
        {/* Title + Brand */}
        <div className="mb-3 pr-2">
          <h2 className="text-[18px] font-bold text-[#111111] leading-tight mb-[2px] tracking-tight">
            {product.title}
          </h2>
          <p className="text-[12px] text-[#666666] font-medium">{product.brand}</p>
        </div>

        {/* Thumbnail · Score · Actions */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-[52px] h-[40px] flex items-center justify-center shrink-0">
              <span className="text-3xl select-none">{product.emoji}</span>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <div
                  className="w-[9px] h-[9px] rounded-full shrink-0"
                  style={{ backgroundColor: product.scoreDotHex }}
                />
                <span className="text-[14px] font-bold text-[#111111] leading-none tracking-tight">
                  {product.score}/100
                </span>
              </div>
              <span className="text-[11px] text-[#666666] font-medium ml-[17px] mt-[2px]">
                {product.scoreText}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[#888888]">
            <Heart size={18} strokeWidth={1.5} className="cursor-pointer hover:text-gray-600 transition-colors" />
            <Share size={18} strokeWidth={1.5} className="cursor-pointer hover:text-gray-600 transition-colors" />
          </div>
        </div>

        {/* Oliver Says */}
        <div className="bg-white rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-3 mb-3 border border-[#F0F0F0]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-sm leading-none select-none">🥑</span>
            <h3 className="font-bold text-[#111111] text-[11px]">Oliver Says:</h3>
          </div>
          <p className="text-[10.5px] text-[#444444] leading-[1.6] font-normal">
            {product.oliverSays}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────

function PhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scannerProducts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const activeProduct = scannerProducts[activeIndex];

  return (
    // overflow-visible on outer so carousel bleeds outside frame
    <div className="relative z-10 w-[280px] h-[560px] sm:w-[310px] sm:h-[620px] md:w-[340px] md:h-[680px] xl:w-[380px] xl:h-[760px] bg-white rounded-[48px] shadow-[0_30px_80px_rgba(0,0,0,0.13)] border-[12px] border-[#E2E2E2] overflow-visible">
      {/* Dynamic Island */}
      <div className="absolute top-3 inset-x-0 h-7 bg-black rounded-full w-[100px] mx-auto z-50 flex items-center justify-end px-3">
        <div className="w-2.5 h-2.5 rounded-full bg-[#1F3824]/20 border border-[#1F3824]/40" />
      </div>

      {/* Inner app shell — overflow-hidden keeps UI clipped to phone shape */}
      <div className="h-full w-full bg-[#FAFAFA] flex flex-col pt-[56px] text-left overflow-hidden rounded-[36px]">
        <ProductCarousel activeIndex={activeIndex} />
        <ProgressBar activeIndex={activeIndex} />

        <div className="px-4 pt-3 flex flex-col flex-1 overflow-hidden">
          <ProductDetails product={activeProduct} />

          {/* Breakdown skeleton */}
          <h3 className="font-bold text-[#111111] text-[12px] mb-2">Breakdown</h3>
          <div className="h-7 w-full bg-white shadow-sm border border-gray-50 rounded-xl mb-2" />
          <div className="h-7 w-full bg-white shadow-sm border border-gray-50 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export default function Hero() {
  const badgeVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.15,
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    }),
  };

  return (
    <section className="mt-20 md:mt-24 mb-10 md:mb-24 px-4 md:px-8 mx-auto w-full max-w-screen-2xl">
      <div className="border relative border-[rgba(255,255,255,0.10)] border-neutral-200 rounded-[2rem] bg-[linear-gradient(180deg,_#F5FAF6_0%,_#F5FAF6_100%)] overflow-hidden shadow-sm">
        <div className="relative w-full z-10 py-12 md:py-20 flex flex-col items-center text-center">

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-center justify-center gap-3 text-sm font-medium text-[#1F382499]"
          >
            <div className="flex -space-x-2">
              {["K", "A", "R", "M"].map((letter, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-[#C8DFC8] border-2 border-[#F5FAF6] flex items-center justify-center text-[11px] font-bold text-[#1F3824]"
                  style={{ zIndex: 4 - i }}
                >
                  {letter}
                </div>
              ))}
            </div>
            <span>Trusted by thousands of healthy families</span>
          </motion.div>

          {/* Headline + subtitle + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center w-full"
          >
            <h1 className="relative z-50 py-2 md:pt-4 pb-4 mx-auto mt-2 max-w-4xl xl:max-w-5xl text-[#1F3824] text-balance text-center font-pall font-[600] tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[5.5rem] xl:text-[6rem] leading-[1.05]">
              The Safest Way to Shop for Groceries
            </h1>

            <p className="relative z-50 mx-auto mt-4 text-xs sm:text-sm md:text-base lg:text-lg max-w-xl xl:max-w-2xl px-4 text-center text-[#1F1F1F99] leading-relaxed mb-10">
              Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family&apos;s Diet and Get Expert-Backed Food Insights
            </p>

            <div className="flex justify-center flex-col md:flex-row mx-auto gap-4 mb-16">
              <button className="bg-[#1F3824] text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-[#1F3824]/90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2.5">
                <Apple size={20} fill="currentColor" />
                Download for iOS
              </button>
            </div>
          </motion.div>

          {/* Phone + floating badges */}
          <div className="relative flex justify-center w-full mt-4">
            <PhoneMockup />

            {/* Badge — left */}
            <motion.div
              custom={0}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute top-[120px] -left-2 md:left-[10%] xl:left-[20%] z-20 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 border border-white/80 hidden md:flex"
            >
              <div className="w-10 h-10 rounded-full bg-[#386641] flex items-center justify-center text-white shrink-0">
                <ShieldAlert size={18} />
              </div>
              <div className="text-left">
                <div className="text-[11px] text-[#1F1F1F]/50 font-medium leading-none mb-1">Detected</div>
                <div className="text-[14px] font-bold text-[#1a1a1a] leading-none">Seed Oils Found</div>
              </div>
            </motion.div>

            {/* Badge — right */}
            <motion.div
              custom={1}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute bottom-[180px] -right-2 md:right-[10%] xl:right-[20%] z-20 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 border border-white/80 hidden md:flex"
            >
              <div className="w-10 h-10 rounded-full bg-[#F0F7F0] flex items-center justify-center text-[#386641] shrink-0">
                <Sparkles size={18} />
              </div>
              <div className="text-left">
                <div className="text-[11px] text-[#1F1F1F]/50 font-medium leading-none mb-1">Alternative</div>
                <div className="text-[14px] font-bold text-[#1a1a1a] leading-none">100% Organic Match</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}