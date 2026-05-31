"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import heroBanner from "@/assets/home/hero-banner.png";
import heroModel from "@/assets/home/hero-model.jpg";
import collection1 from "@/assets/home/collection-1.jpg";
import collection2 from "@/assets/home/collection-2.jpg";

const slides = [
  {
    image: heroBanner,
    alt: "Premium fashion collection banner",
    badge: "New Season 2026",
    title: "Fashion That Feels Premium, Every Day",
    description: "Discover elevated fits inspired by leading fashion storefronts.",
    cta: "/new-arrivals",
    ctaLabel: "Shop New Drops",
  },
  {
    image: collection1,
    alt: "Curated luxury styles",
    badge: "Curated Edit",
    title: "Luxury Collection With Everyday Comfort",
    description: "Statement pieces designed for festive and casual looks.",
    cta: "/collections/all",
    ctaLabel: "Explore Collection",
  },
  {
    image: collection2,
    alt: "Monochrome collection",
    badge: "Top Picks",
    title: "Minimal Looks, Maximum Impact",
    description: "Clean silhouettes and premium fabrics for modern wardrobes.",
    cta: "/category/women",
    ctaLabel: "Shop Women",
  },
];

export function HeroBanner() {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

  return (
    <section className="relative overflow-hidden bg-[#fff6f6]">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 px-4 pb-8 pt-6 md:px-6 md:pb-10 md:pt-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="relative h-[420px] overflow-hidden rounded-3xl md:h-[520px]">
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true, dragFree: false }}
            className="h-full w-full touch-pan-x"
          >
            <CarouselContent className="ml-0 h-full">
              {slides.map((slide) => (
                <CarouselItem key={slide.title} className="pl-0">
                  <div className="relative h-[420px] overflow-hidden md:h-[520px]">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 70vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      className="relative z-10 flex h-full max-w-xl flex-col justify-center px-7 text-white md:px-10"
                    >
                      <span className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                        {slide.badge}
                      </span>
                      <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{slide.title}</h1>
                      <p className="mt-4 text-sm text-white/90 md:text-base">{slide.description}</p>
                      <div className="mt-7 flex gap-3">
                        <Link
                          href={slide.cta}
                          className="rounded-full bg-[#ff3f6c] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#e3345e]"
                        >
                          {slide.ctaLabel}
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-3 border-white/40 bg-black/35 text-white hover:bg-black/55" />
            <CarouselNext className="right-3 border-white/40 bg-black/35 text-white hover:bg-black/55" />
          </Carousel>

          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                onClick={() => api?.scrollTo(index)}
                className={`h-2.5 rounded-full transition-all ${
                  current === index ? "w-8 bg-white" : "w-2.5 bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-3xl md:h-[520px]">
          <Image
            src={heroModel}
            alt="Model wearing premium co-ord set"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 30vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Handpicked Edit
            </p>
            <p className="mt-1 text-sm font-bold text-zinc-900">Premium Co-ord Styles</p>
          </div>
        </div>
      </div>
    </section>
  );
}
