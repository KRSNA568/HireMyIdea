"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, ArrowRight } from "lucide-react";

// Review card data
const reviews = [
  {
    name: "Mega L.",
    text: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry.",
    stars: 5,
    avatar: "/assets/images/profile.png",
    // position: top-right
  },
  {
    name: "Lila M.",
    text: "After just weeks of using Olive, I feel more in control of the family's nutrition than ever before. It's empowering to make informed choices every day.",
    stars: 4,
    avatar: "/assets/images/profile.png",
    // position: bottom-left (overlapping photo)
  },
  {
    name: "Tia H.",
    text: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy.",
    stars: 5,
    avatar: "/assets/images/profile.png",
    // position: bottom-right
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mt-2">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={14}
          className={s <= count ? "fill-[#F5C842] text-[#F5C842]" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  className,
  delay = 0,
}: {
  review: (typeof reviews)[0];
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] p-4 w-[230px] ${className}`}
    >
      <p className="text-[12px] text-[#333] leading-[1.55] font-medium">
        {review.text}
      </p>
      <div className="flex items-center justify-between mt-3">
        <div>
          <p className="text-[12px] font-semibold text-[#1a1a1a]">{review.name}</p>
          <StarRating count={review.stars} />
        </div>
        <Image
          src={review.avatar}
          alt={review.name}
          width={32}
          height={32}
          className="w-8 h-8 rounded-full object-cover border border-gray-100 shrink-0"
        />
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative bg-white py-16 md:py-20 overflow-hidden">
      {/* Decorative blob */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-32 md:w-48 h-56 md:h-72 opacity-30 pointer-events-none"
        style={{ background: "#C8D96A", borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%", filter: "blur(2px)" }}
      />

      <div className="relative max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 xl:gap-16">

          {/* ── Col 1: B&W photo with bottom-left card ── */}
          <div className="relative shrink-0 self-center">
            {/* Photo */}
            <div className="w-[260px] h-[340px] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/assets/images/mother-bw.png"
                alt="Real mother with children"
                width={260}
                height={340}
                className="w-full h-full object-cover grayscale"
              />
            </div>
            {/* Bottom-left review card — overlapping photo */}
            <div className="absolute -bottom-8 -left-12 z-10">
              <ReviewCard review={reviews[1]} delay={0.3} />
            </div>
          </div>

          {/* ── Col 2: Heading + link (center) ── */}
          <div className="flex flex-col items-start gap-4 shrink-0">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[2.6rem] md:text-[3.2rem] font-bold text-[#1F3824] leading-tight tracking-tight"
            >
              Real Mothers<br />Real Results
            </motion.h2>

            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              href="#reviews"
              className="flex items-center gap-1.5 text-[13px] font-medium text-[#555] hover:text-[#1F3824] transition-colors"
            >
              read all 2,140+ reviews
              <ArrowRight size={14} />
            </motion.a>
          </div>

          {/* ── Col 3: Two stacked review cards (top-right + bottom-right) ── */}
          <div className="flex flex-col gap-4 items-start pt-0 md:-mt-8">
            <ReviewCard review={reviews[0]} delay={0.1} />
            <div className="mt-4">
              <ReviewCard review={reviews[2]} delay={0.2} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
