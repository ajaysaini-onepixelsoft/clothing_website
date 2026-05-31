"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import westernWear from "@/assets/home/category-western.jpg";
import kurtiSets from "@/assets/home/category-kurti.jpg";
import partyWear from "@/assets/home/category-party.png";

const categories = [
  { name: "Western Wear", href: "/category/women", image: westernWear, offer: "40-60% OFF" },
  { name: "Kurti Sets", href: "/category/kurti-sets", image: kurtiSets, offer: "Min. 50% OFF" },
  { name: "Party Wear", href: "/category/party-wear", image: partyWear, offer: "Trending Now" },
];

export function CategoryCards() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 md:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-extrabold uppercase tracking-[0.08em] text-zinc-900 md:text-3xl">
            Shop By Category
          </h2>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible"
        >
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={category.href}
              className="group relative block h-[360px] min-w-[82%] snap-start overflow-hidden rounded-3xl bg-zinc-100 md:h-[450px] md:min-w-0"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <span className="rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-900">
                  {category.name}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-white">
                  {category.offer}
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
