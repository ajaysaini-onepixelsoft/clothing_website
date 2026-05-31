"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import gallery1 from "@/assets/home/gallery-1.jpg";
import gallery2 from "@/assets/home/gallery-2.jpg";
import gallery3 from "@/assets/home/gallery-3.jpg";
import gallery4 from "@/assets/home/gallery-4.jpg";
import gallery5 from "@/assets/home/gallery-5.jpg";
import gallery6 from "@/assets/home/gallery-6.jpg";

const InstagramIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>);

const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

export function InstagramGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-[1360px] px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-[0.15em] text-zinc-900 flex items-center">
              <InstagramIcon className="mr-4 h-8 w-8 stroke-[1.5]" />
              @Snitch
            </h2>
          </div>
          <a href="#" className="hidden md:inline-block text-sm font-medium uppercase tracking-widest text-zinc-900 hover:text-zinc-500 transition-colors border-b border-zinc-900 pb-1 mt-6 md:mt-0">
            Follow Us
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4"
        >
          {galleryImages.map((img, index) => (
            <a 
              key={index}
              href="#"
              className="group relative block aspect-square overflow-hidden rounded-xl bg-zinc-100"
            >
              <Image
                src={img}
                alt={`Social look ${index + 1}`}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width: 1024px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-8 w-8 stroke-[1.5]" />
              </div>
            </a>
          ))}
        </motion.div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="#" className="inline-block text-sm font-medium uppercase tracking-widest text-zinc-900 border-b border-zinc-900 pb-1">
            Follow Us
          </a>
        </div>
      </div>
    </section>
  );
}
