"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import product1 from "@/assets/home/product-1.jpg";
import product2 from "@/assets/home/product-2.jpg";
import product3 from "@/assets/home/product-3.jpg";
import product4 from "@/assets/home/product-4.jpg";
import product5 from "@/assets/home/product-5.jpg";
import product6 from "@/assets/home/product-6.jpg";
import product7 from "@/assets/home/product-7.jpg";
import product8 from "@/assets/home/product-8.jpg";
import product9 from "@/assets/home/product-9.jpg";
import product10 from "@/assets/home/product-10.jpg";

const mockProducts = [
  { id: 1, name: "Urban Chic Co-Ord Set", price: "Rs. 1,899", label: "New", image: product1 },
  { id: 2, name: "Floral Evening Kurti", price: "Rs. 1,499", label: "Best Seller", image: product2 },
  { id: 3, name: "Everyday Printed Set", price: "Rs. 1,299", label: "Trending", image: product3 },
  { id: 4, name: "Minimal Luxe Edit", price: "Rs. 1,699", label: "", image: product4 },
  { id: 5, name: "Premium Casual Coord", price: "Rs. 2,099", label: "Sale", image: product5 },
  { id: 6, name: "Weekend Smart Fit", price: "Rs. 1,599", label: "", image: product6 },
  { id: 7, name: "New Summer Statement", price: "Rs. 1,899", label: "Hot", image: product7 },
  { id: 8, name: "Clean Monochrome Drop", price: "Rs. 1,799", label: "", image: product8 },
  { id: 9, name: "Printed Comfort Co-ord", price: "Rs. 1,399", label: "Popular", image: product9 },
  { id: 10, name: "Resort Inspired Set", price: "Rs. 1,999", label: "", image: product10 },
];

export function ProductCarousel({ title, subtitle }) {
  return (
    <section className="overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10"
        >
          <div>
            {subtitle && (
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">
                {subtitle}
              </span>
            )}
            <h2 className="text-2xl font-extrabold uppercase tracking-[0.08em] text-zinc-900 md:text-3xl">
              {title}
            </h2>
          </div>
          <Link href="/collections/all" className="hidden md:inline-block text-sm font-medium uppercase tracking-widest text-zinc-900 hover:text-zinc-500 transition-colors border-b border-zinc-900 pb-1 mt-6 md:mt-0">
            View All
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
            }}
            className="w-full touch-pan-x"
          >
            <CarouselContent className="-ml-4">
              {mockProducts.map((product) => (
                <CarouselItem key={product.id} className="basis-[78%] pl-4 md:basis-1/3 lg:basis-1/4">
                  <div className="group relative">
                    <Link href={`/product/${product.id}`} className="mb-4 block">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-100">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover transition duration-700 group-hover:scale-105"
                          sizes="(max-width: 1024px) 70vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />

                      {product.label && (
                        <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
                          {product.label}
                        </div>
                      )}
                      <div className="absolute inset-x-3 bottom-3 opacity-0 transition duration-300 group-hover:opacity-100">
                        <span className="block rounded-full bg-[#ff3f6c] px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                          Quick View
                        </span>
                      </div>
                      </div>
                    </Link>

                    <button className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-zinc-500 shadow-sm transition hover:text-red-500">
                      <Heart className="h-5 w-5 stroke-[1.5]" />
                    </button>

                    <div>
                      <h3 className="text-sm font-medium text-zinc-900 truncate pr-8">{product.name}</h3>
                      <p className="text-sm text-zinc-500 mt-1">{product.price}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12 bg-white border-zinc-200 hover:bg-zinc-100 hover:text-black" />
              <CarouselNext className="-right-12 bg-white border-zinc-200 hover:bg-zinc-100 hover:text-black" />
            </div>
          </Carousel>
        </motion.div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/collections/all" className="inline-block text-sm font-medium uppercase tracking-widest text-zinc-900 border-b border-zinc-900 pb-1">
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
