"use client";

import { motion } from "framer-motion";

export function VideoBanner() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full bg-zinc-900 overflow-hidden flex items-center justify-center my-20">
      
      {/* Video Placeholder - In a real app, this would be an actual <video> tag */}
      <div className="absolute inset-0 z-0 bg-zinc-800">
        <div className="w-full h-full flex items-center justify-center opacity-30">
           <span className="text-zinc-500 font-mono tracking-widest">[CINEMATIC VIDEO PLAYING]</span>
        </div>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-white text-xs md:text-sm uppercase tracking-[0.4em] font-semibold mb-6 block">
            Behind The Seams
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-white uppercase tracking-widest mb-10 max-w-2xl mx-auto leading-tight">
            Crafted for those who refuse to blend in.
          </h2>
          <button className="text-white border-b border-white pb-1 text-xs font-bold uppercase tracking-widest hover:text-zinc-300 hover:border-zinc-300 transition-colors">
            Watch Film
          </button>
        </motion.div>
      </div>

    </section>
  );
}
