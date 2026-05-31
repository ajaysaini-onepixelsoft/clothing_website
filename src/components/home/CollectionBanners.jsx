"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import collection1 from "@/assets/home/collection-1.jpg";
import collection2 from "@/assets/home/collection-2.jpg";

export function CollectionBanners() {
  return (
    <section className="bg-[#f8f9fb] py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold uppercase tracking-[0.08em] text-zinc-900 md:text-3xl">
            Luxe Collections
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative h-[460px] overflow-hidden rounded-3xl bg-zinc-100 md:h-[620px]"
          >
            <Image
              src={collection1}
              alt="Linen edit collection"
              fill
              className="object-cover transition duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold mb-2 block">The Essential</span>
              <h3 className="text-3xl md:text-5xl font-light uppercase tracking-widest mb-6">Linen Edit</h3>
              <Link href="/collections/linen" className="inline-block border border-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
                Shop Collection
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative h-[460px] overflow-hidden rounded-3xl bg-zinc-100 md:mt-14 md:h-[620px]"
          >
            <Image
              src={collection2}
              alt="Monochrome collection"
              fill
              className="object-cover transition duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            <div className="absolute bottom-10 left-10 right-10 text-white">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold mb-2 block">New Season</span>
              <h3 className="text-3xl md:text-5xl font-light uppercase tracking-widest mb-6">Monochrome</h3>
              <Link href="/collections/monochrome" className="inline-block border border-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">
                Discover
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
