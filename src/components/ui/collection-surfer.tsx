"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from "framer-motion";

export interface CollectionItem {
    id: number;
    image: string;
    title: string;
}

export type CollectionSurferVariant = "magnetic" | "uplift" | "simple";

const ITEMS: CollectionItem[] = [
    { id: 1, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80", title: "HERITAGE 01" },
    { id: 2, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80", title: "HERITAGE 02" },
    { id: 3, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80", title: "HERITAGE 03" },
    { id: 4, image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&q=80", title: "HERITAGE 04" },
    { id: 5, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80", title: "HERITAGE 05" },
    { id: 6, image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=800&q=80", title: "HERITAGE 06" },
];

interface CollectionSurferProps {
    items?: CollectionItem[];
    variant?: CollectionSurferVariant;
}

export function CollectionSurfer({ items = ITEMS, variant = "magnetic" }: CollectionSurferProps) {
    const duplicatedItems = [...items, ...items];
    const scrollPerItem = 600;
    const loopDistance = items.length * scrollPerItem;

    const { scrollYProgress } = useScroll();
    
    // Instead of using global scrollY which can be huge, we'll map scrollYProgress to a loop distance
    // This allows the component to work when embedded within a larger page, though the original 
    // design assumes it's the full page. We will constrain the height.
    const scrollVal = useTransform(scrollYProgress, [0, 1], [0, loopDistance * 2]);

    const smoothScroll = useSpring(scrollVal, {
        mass: 0.1,
        stiffness: 100,
        damping: 20
    });

    const loopedProgress = useTransform(smoothScroll, (value) => value % loopDistance);

    const stepX = 240;
    const stepY = -84;
    const stepZ = -288;

    const x = useTransform(loopedProgress, [0, loopDistance], [0, -items.length * stepX]);
    const y = useTransform(loopedProgress, [0, loopDistance], [0, -items.length * stepY]);
    const z = useTransform(loopedProgress, [0, loopDistance], [0, -items.length * stepZ]);

    const mouseX = useMotionValue(-10000);
    const mouseY = useMotionValue(-10000);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (variant === "simple") return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
        if (variant === "simple") return;
        mouseX.set(-10000);
        mouseY.set(-10000);
    };

    return (
        <div className="relative w-full h-[800px] bg-[#09090b] rounded-3xl overflow-hidden border border-zinc-800/50"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="absolute top-6 left-6 z-50 pointer-events-none mix-blend-difference">
                <h2 className="font-heading font-bold text-3xl md:text-5xl leading-[0.9] tracking-tighter text-white">
                    PROJECT ARCHIVE
                    <span className="text-[0.4em] align-top relative top-[0.6em] ml-2 font-mono tabular-nums text-violet-400">
                        ({items.length})
                    </span>
                </h2>
            </div>

            <div className="absolute bottom-6 right-6 z-50 font-mono text-xs tracking-wider uppercase opacity-70 text-violet-400">
                scroll down to surf
            </div>

            <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "2000px", perspectiveOrigin: "10% 10%" }}>
                <motion.div className="relative w-0 h-0" style={{ x, y, z, transformStyle: "preserve-3d" }}>
                    {duplicatedItems.map((item, i) => (
                        <Card key={`${item.id}-${i}`} item={item} i={i} stepX={stepX} stepY={stepY} stepZ={stepZ} mouseX={mouseX} mouseY={mouseY} scrollSpring={smoothScroll} variant={variant} totalItems={items.length} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
}

function Card({
    item, i, stepX, stepY, stepZ, mouseX, mouseY, scrollSpring, variant, totalItems
}: {
    item: CollectionItem, i: number, stepX: number, stepY: number, stepZ: number, mouseX: MotionValue<number>, mouseY: MotionValue<number>, scrollSpring: MotionValue<number>, variant: CollectionSurferVariant, totalItems: number
}) {
    const ref = useRef<HTMLDivElement>(null);
    const distance = useTransform([mouseX, mouseY, scrollSpring], ([x, y, s]: any[]) => {
        if (!ref.current || variant === "simple") return 200;
        const rect = ref.current.getBoundingClientRect();
        // Calculate center relative to viewport, then relative to component
        const parentRect = ref.current.closest('.relative')?.getBoundingClientRect();
        if (!parentRect) return 200;
        
        const centerX = rect.left - parentRect.left + rect.width / 2;
        const centerY = rect.top - parentRect.top + rect.height / 2;
        return Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    });

    const targetScale = useTransform(distance, [0, 400], [1.2, 1]);
    const springScale = useSpring(targetScale, { mass: 0.5, stiffness: 300, damping: 20 });
    const targetUplift = useTransform(distance, [0, 400], [-100, 0]);
    const springUplift = useSpring(targetUplift, { mass: 0.5, stiffness: 300, damping: 20 });

    const transform = useTransform([springScale, springUplift], ([s, u]) => {
        const scaleValue = variant === "magnetic" ? Number(s) : 1;
        const upliftValue = variant === "uplift" ? Number(u) : 0;
        const baseX = i * stepX;
        const baseY = i * stepY;
        const baseZ = i * stepZ;
        return `translate3d(${baseX}px, ${baseY + upliftValue}px, ${baseZ}px) rotateY(-50deg) scale(${scaleValue})`;
    });

    return (
        <motion.div ref={ref}
            className="absolute w-[280px] h-[360px] bg-zinc-900 overflow-hidden shadow-2xl transition-colors duration-500 ease-out group border border-zinc-700/30 rounded-xl"
            style={{ transform, transformStyle: "preserve-3d" }}>
            <div className="absolute top-4 left-4 z-20">
                <span className="text-white font-mono text-xs opacity-50 transition-opacity group-hover:opacity-100 bg-black/50 px-2 py-1 rounded">
                    {String((i % totalItems) + 1).padStart(2, '0')}
                </span>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
            
            <div className="absolute bottom-6 left-6 right-6 z-20">
                <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                <div className="w-8 h-1 bg-violet-500 rounded-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-4 group-hover:translate-x-0" />
            </div>

            <div className="relative w-full h-full brightness-75 group-hover:brightness-100 transition-all duration-300">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
        </motion.div>
    );
}
