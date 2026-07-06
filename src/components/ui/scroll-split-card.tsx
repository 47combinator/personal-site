"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface ScrollSplitCardItem {
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

interface ScrollSplitCardProps {
  containerRef?: React.RefObject<HTMLDivElement | null>;
  imageSrc: string;
  cards: ScrollSplitCardItem[];
}

export function ScrollSplitCard({ containerRef, imageSrc, cards }: ScrollSplitCardProps) {
  const localRef = useRef<HTMLDivElement>(null);
  const targetRef = containerRef || localRef;
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  return (
    <div ref={localRef} className="relative h-[80vh] w-full flex overflow-hidden rounded-3xl bg-black">
      {/* Background Image that splits/fades on scroll */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{
          opacity: useTransform(scrollYProgress, [0.2, 0.4], [1, 0.2]),
          scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.1])
        }}
      >
        <img src={imageSrc} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
      </motion.div>

      {/* Cards that slide in */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-center gap-4 p-8">
        {cards.map((card, idx) => {
          return (
            <Card key={idx} card={card} index={idx} total={cards.length} scrollYProgress={scrollYProgress} />
          );
        })}
      </div>
    </div>
  );
}

function Card({ card, index, total, scrollYProgress }: { card: ScrollSplitCardItem; index: number; total: number; scrollYProgress: MotionValue<number> }) {
  // Cards appear very early so all 3 are visible well before you scroll past
  const start = 0.05 + (index * 0.03);
  const end = 0.15 + (index * 0.03);
  
  const y = useTransform(scrollYProgress, [start, end], [60, 0]);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const rotateY = useTransform(scrollYProgress, [start, end], [45, 0]);

  return (
    <motion.div
      style={{ y, opacity, rotateY, backgroundColor: card.bgColor, color: card.textColor }}
      className="flex-1 w-full md:w-auto h-full max-h-[400px] p-8 rounded-2xl flex flex-col justify-between shadow-2xl origin-left"
    >
      <div>
        <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center mb-6 font-mono text-sm">
          0{index + 1}
        </div>
        <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight leading-tight">
          {card.title}
        </h3>
      </div>
      <p className="text-sm md:text-base opacity-80 leading-relaxed font-medium">
        {card.description}
      </p>
    </motion.div>
  );
}
