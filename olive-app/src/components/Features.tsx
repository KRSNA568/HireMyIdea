"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, X, Apple } from "lucide-react";

// --- Sub-components for Animations ---

const ScanAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#F2F7F2] p-8">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Avocado */}
        <div className="relative z-10 w-32 h-40">
           <Image src="/assets/images/product-2.png" alt="Avocado" fill className="object-contain" />
           {/* Barcode on avocado */}
           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-6 bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
             <Image src="/assets/images/barcode-image.png" alt="Barcode" fill className="object-contain" />
           </div>
        </div>
        
        {/* Scanner Corners */}
        <div className="absolute inset-0 border-2 border-gray-200/50 rounded-3xl" />
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-gray-300 rounded-tl-xl" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-gray-300 rounded-tr-xl" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-gray-300 rounded-bl-xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-gray-300 rounded-br-xl" />

        {/* Scan Line Animation */}
        <motion.div 
          className="absolute left-4 right-4 h-1 bg-[#386641] z-20 shadow-[0_0_8px_rgba(56,102,65,0.5)]"
          animate={{ top: ["20%", "80%", "20%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Sparkles */}
        <motion.div 
          className="absolute top-10 right-10 text-xl"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >✨</motion.div>
        <motion.div 
          className="absolute bottom-12 left-8 text-lg"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
        >⭐</motion.div>
      </div>
    </div>
  );
};

const DataAnalysisAnimation = () => {
  const products = [
    { id: 1, img: "/assets/images/product-4.png" },
    { id: 2, img: "/assets/images/product-5.png" },
    { id: 3, img: "/assets/images/product-6.png" },
    { id: 4, img: "/assets/images/product-7.png" },
    { id: 5, img: "/assets/images/product-8.png" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#F2F7F2] overflow-hidden">
      <div className="relative flex items-center justify-center w-full h-40">
        <motion.div
          className="flex gap-4 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          {/* Double the products for seamless loop */}
          {[...products, ...products].map((p, i) => {
            const centerIndex = 2; // Rough center logic for visual effect
            return (
              <div 
                key={i}
                className="relative shrink-0 w-24 h-32 flex items-center justify-center"
              >
                <motion.div
                  className="w-20 h-28 bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center justify-center"
                  initial={{ scale: 0.8, filter: "blur(2px)", opacity: 0.6 }}
                  whileInView={{ scale: 1, filter: "blur(0px)", opacity: 1 }}
                  viewport={{ margin: "-45%" }} // Trigger when near center
                >
                  <div className="relative w-full h-16 mb-2">
                    <Image src={p.img} alt="Product" fill className="object-contain" />
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full mb-1" />
                  <div className="w-2/3 h-1.5 bg-gray-50 rounded-full" />
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
      
      {/* Safe Badge */}
      <motion.div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-full px-6 py-2.5 shadow-md flex items-center gap-2 border border-[#EBF5ED] z-20"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="w-5 h-5 rounded-full bg-[#AEB93E] flex items-center justify-center shrink-0">
          <Check size={12} className="text-[#1F3824] stroke-[3]" />
        </div>
        <span className="text-[13px] font-bold text-[#1F3824] whitespace-nowrap">Safe to consume</span>
      </motion.div>
    </div>
  );
};

const InsightsAnimation = () => {
  return (
    <div className="relative w-full h-full flex flex-col bg-[#F2F7F2] overflow-hidden p-6">
      {/* Background Scrolling List */}
      <motion.div 
        className="space-y-3 opacity-20"
        animate={{ y: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[
          "Veggie Spaghetti Squash", "Chhole Chickpea Curry", "Organic Granola", "Fresh Almond Milk",
          "Natural Peanut Butter", "Kelp Noodles", "Ancient Grains", "Wild Salmon"
        ].concat([
          "Veggie Spaghetti Squash", "Chhole Chickpea Curry", "Organic Granola", "Fresh Almond Milk",
          "Natural Peanut Butter", "Kelp Noodles", "Ancient Grains", "Wild Salmon"
        ]).map((item, i) => (
          <div key={i} className="text-[14px] font-bold text-[#1F3824] border-b border-[#1F3824]/10 pb-2">
            {item}
          </div>
        ))}
      </motion.div>

      {/* Foreground Bobbing Cards */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative w-full px-4">
          {[
            { name: "Veggie Spaghetti Squash", score: "92", emoji: "🍝", rotate: -5, x: -10, y: 10, scale: 0.9 },
            { name: "Organic Granola", score: "88", emoji: "🥣", rotate: 5, x: 10, y: -10, scale: 0.9 },
            { name: "Fresh OJ", score: "95", emoji: "🍊", rotate: 0, x: 0, y: 0, scale: 1 },
          ].map((item, i) => (
            <motion.div 
              key={i}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-4 w-[220px]"
              style={{ 
                rotate: item.rotate,
                x: `calc(-50% + ${item.x}px)`,
                y: `calc(-50% + ${item.y}px)`,
                zIndex: i === 2 ? 30 : i === 1 ? 20 : 10,
                scale: item.scale,
                opacity: i === 2 ? 1 : 0.6
              }}
            >
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl shrink-0">
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="text-[13px] font-bold text-[#1F3824] truncate">{item.name}</div>
                <div className="text-[11px] font-bold text-[#AEB93E]">{item.score}/100 <span className="text-gray-300">Excellent</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      {/* Gradient Mask */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F2F7F2] via-[#F2F7F2]/80 to-transparent pointer-events-none z-40" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F2F7F2] via-[#F2F7F2]/80 to-transparent pointer-events-none z-40" />
    </div>
  );
};

// --- Main Components ---

export default function Features() {
  return (
    <div className="bg-white">
      {/* ─── How It Works Section ─── */}
      <section id="how-it-works" className="py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-20">
            <div className="flex items-center gap-4 mb-4">
               <h2 className="text-4xl md:text-6xl font-pall font-bold text-[#1F3824] tracking-tight">
                How the Olive Food Scanner App Works
              </h2>
              <Image src="/assets/images/product-2.png" alt="Avocado" width={60} height={60} className="w-12 h-12 md:w-16 md:h-16" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#F5FAF6] rounded-[2.5rem] p-8 border border-[#F0F7F2] flex flex-col h-full"
            >
              <div className="bg-white rounded-3xl overflow-hidden h-[280px] mb-8 relative">
                 <ScanAnimation />
              </div>
              <h3 className="text-2xl font-bold text-[#1F3824] mb-4">Scan & Detect</h3>
              <p className="text-[#1F1F1F]/60 leading-relaxed text-[15px] font-medium">
                When you open Olive simply scan the barcode to instantly detect product ingredients. Olive’s intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#F5FAF6] rounded-[2.5rem] p-8 border border-[#F0F7F2] flex flex-col h-full"
            >
              <div className="bg-white rounded-3xl overflow-hidden h-[280px] mb-8 relative">
                <DataAnalysisAnimation />
              </div>
              <h3 className="text-2xl font-bold text-[#1F3824] mb-4">Data Analysis & Validation</h3>
              <p className="text-[#1F1F1F]/60 leading-relaxed text-[15px] font-medium">
                After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#F5FAF6] rounded-[2.5rem] p-8 border border-[#F0F7F2] flex flex-col h-full"
            >
              <div className="bg-white rounded-3xl overflow-hidden h-[280px] mb-8 relative">
                <InsightsAnimation />
              </div>
              <h3 className="text-2xl font-bold text-[#1F3824] mb-4">Actionable Insights & Recommendations</h3>
              <p className="text-[#1F1F1F]/60 leading-relaxed text-[15px] font-medium">
                Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Health Benefits Section ─── */}
      <section className="bg-[#2D4F35] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header Layout */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
            <h2 className="text-4xl md:text-6xl font-pall font-bold text-white tracking-tight leading-[1.1] lg:max-w-md">
              Health Benefits of Using Olive
            </h2>
            <div className="lg:max-w-md">
              <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mb-8 font-medium">
                Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health.
              </p>
              <button className="bg-white text-[#2D4F35] px-8 py-4 rounded-full font-bold text-[15px] hover:bg-gray-50 transition-all shadow-md flex items-center gap-2.5 active:scale-95">
                <Apple size={20} fill="currentColor" />
                Download for iOS
              </button>
            </div>
          </div>

          {/* Large Stacked Cards */}
          <div className="space-y-6">
            {/* Card 1: Achieve Nutritional Clarity */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 overflow-hidden"
            >
              <div className="lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold text-[#1F3824] mb-8">Achieve Nutritional Clarity</h3>
                <ul className="space-y-6">
                  {[
                    "Olive breaks down every ingredient into clear, actionable information.",
                    "Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.",
                    "Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#AEB93E] flex items-center justify-center shrink-0 mt-1">
                        <Check size={14} className="text-[#1F3824] stroke-[3]" />
                      </div>
                      <p className="text-[#1F1F1F]/60 text-[15px] font-bold leading-relaxed">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 relative w-full aspect-[4/3] bg-[#E1EBE2] rounded-[2.5rem] flex items-center justify-center p-8 overflow-hidden">
                {/* Collage placeholder - in real app would be absolute positioned products */}
                <div className="relative w-full h-full">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[57%] z-20">
                      <Image src="/assets/images/straus-ice-cream.png" alt="Score card" width={500} height={400} className="w-full h-auto" />
                   </div>
                   <div className="absolute top-4 left-4 w-1/3 rotate-[-12deg] opacity-40">
                      <Image src="/assets/images/product-5.png" alt="Product" width={200} height={200} className="w-full h-auto" />
                   </div>
                   <div className="absolute top-4 right-4 w-1/3 rotate-[12deg] opacity-40">
                      <Image src="/assets/images/product-8.png" alt="Product" width={200} height={200} className="w-full h-auto" />
                   </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Proactive Ingredient Filtering */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[3rem] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 overflow-hidden"
            >
              <div className="lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold text-[#1F3824] mb-8">Proactive Ingredient Filtering</h3>
                <ul className="space-y-6">
                  {[
                    "Olive flags harmful additives and controversial ingredients before they become mainstream concerns.",
                    "Keeps you ahead of potential food safety concerns.",
                    "Gives busy parents the confidence to make safer food choices every time."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#AEB93E] flex items-center justify-center shrink-0 mt-1">
                        <Check size={14} className="text-[#1F3824] stroke-[3]" />
                      </div>
                      <p className="text-[#1F1F1F]/60 text-[15px] font-bold leading-relaxed">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 relative w-full aspect-[4/3] bg-[#FFE6E6] rounded-[2.5rem] flex items-center justify-center p-8 overflow-hidden">
                {/* Floating bubbles animation placeholder */}
                <div className="relative w-full h-full flex flex-wrap gap-3 items-center justify-center content-center">
                  {[
                    "High Fiber", "No MSG", "Organic Ingredients", "No Gluten", "Cholesterol-Free", "Low Sodium", "Non-GMO", "Vegan"
                  ].map((tag, i) => (
                    <motion.div 
                      key={i}
                      className="bg-[#1F3824] text-white px-5 py-2.5 rounded-full text-[13px] font-bold shadow-sm"
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [i % 2 === 0 ? -2 : 2, i % 2 === 0 ? 2 : -2, i % 2 === 0 ? -2 : 2]
                      }}
                      transition={{ 
                        duration: 3 + (i % 3), 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: i * 0.2
                      }}
                    >
                      {tag}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 3: Real Health Outcomes */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[3rem] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 overflow-hidden"
            >
              <div className="lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold text-[#1F3824] mb-8">Real Health Outcomes for Your Family</h3>
                <ul className="space-y-6">
                  {[
                    "Empowers parents to feel more in control of their family's health.",
                    "Delivers personalized suggestions for healthier food choices.",
                    "Promotes long-term well-being through informed, balanced decisions."
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#AEB93E] flex items-center justify-center shrink-0 mt-1">
                        <Check size={14} className="text-[#1F3824] stroke-[3]" />
                      </div>
                      <p className="text-[#1F1F1F]/60 text-[15px] font-bold leading-relaxed">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 relative w-full aspect-[4/3] bg-[#F5F0E8] rounded-[2.5rem] flex items-center justify-center p-4 overflow-hidden">
                 {/* Avocado family illustration */}
                 <div className="relative w-[90%] h-[90%]">
                    <Image 
                      src="/assets/images/avocado-family.png" 
                      alt="Health Outcomes" 
                      fill 
                      className="object-contain" 
                    />
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Comparison Table Section ─── */}
      <section className="py-24 px-4 md:px-8 bg-white relative">
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-pall font-bold text-[#1F3824] leading-tight tracking-tight">
              Olive Food Scanner App vs. The Rest
            </h2>
          </div>
          <div className="bg-[#F5FAF6] rounded-[2.5rem] border border-[#EBF5ED] shadow-sm overflow-hidden p-4">
            <div className="bg-white rounded-[2rem] overflow-hidden">
              <div className="grid grid-cols-3 p-8 border-b border-[#F0F7F2] bg-[#F9FBF9]">
                <div className="font-bold text-[#1F3824] text-[15px]">Feature</div>
                <div className="font-bold text-center text-[#1F3824] text-[15px]">Olive</div>
                <div className="font-bold text-center text-[#1F1F1F]/30 text-[15px]">Others</div>
              </div>
              {[
                "Detailed Product Breakdown",
                "Comprehensive Water Data",
                "Seed Oil Free Dining Map",
                "Seed Oil Flagging",
                "Certified Lab-Testing Data"
              ].map((feature, i) => (
                <div key={i} className="grid grid-cols-3 p-8 border-b border-gray-50 last:border-0 items-center">
                  <div className="text-[15px] font-bold text-[#1F3824]">{feature}</div>
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full bg-[#AEB93E] flex items-center justify-center">
                      <Check size={18} className="text-[#1F3824] stroke-[3]" />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <X size={22} className="text-[#DE1919]/20 stroke-[2.5]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
