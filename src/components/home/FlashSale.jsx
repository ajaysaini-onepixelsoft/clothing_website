"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import flash1 from "@/assets/home/flash-1.jpg";
import flash2 from "@/assets/home/flash-2.jpg";

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,63,108,0.2),transparent_40%),radial-gradient(circle_at_90%_10%,rgba(255,192,120,0.2),transparent_45%)]" />
      
      <div className="relative z-10 mx-auto max-w-[1360px] px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-[#ff8ba5]">Limited Time Offer</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">Flash Sale</h2>
            <p className="text-zinc-400 max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Up to 60% off on selected premium styles. Do not miss out on redefining your wardrobe for less.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-10">
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-sm border border-zinc-800">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2">Hours</span>
              </div>
              <span className="text-2xl font-bold pb-6">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-sm border border-zinc-800">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2">Mins</span>
              </div>
              <span className="text-2xl font-bold pb-6">:</span>
              <div className="flex flex-col items-center">
                <div className="bg-zinc-900 w-16 h-16 flex items-center justify-center text-2xl font-bold rounded-sm border border-zinc-800">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2">Secs</span>
              </div>
            </div>

            <Link 
              href="/sale" 
              className="inline-block bg-white text-black px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
            >
              Shop The Sale
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 w-full grid grid-cols-2 gap-4"
          >
            {[flash1, flash2].map((item, index) => (
              <div key={index} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900">
                <Image
                  src={item}
                  alt={`Flash sale item ${index + 1}`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 45vw, 25vw"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  -40%
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
