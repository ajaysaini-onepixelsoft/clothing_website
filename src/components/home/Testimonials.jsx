"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    quote: "The quality is simply unmatched. It feels like wearing luxury every single day without the ridiculous markup.",
    author: "James T.",
    role: "Verified Buyer"
  },
  {
    id: 2,
    quote: "Snitch has completely redefined my wardrobe. Minimalist, premium, and fits perfectly. Customer for life.",
    author: "Alex R.",
    role: "Verified Buyer"
  },
  {
    id: 3,
    quote: "I've never received so many compliments. The attention to detail in the stitching and fabric is incredible.",
    author: "Marcus L.",
    role: "Verified Buyer"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-zinc-50 border-t border-zinc-100">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">
            The Verdict
          </span>
          <h2 className="text-3xl md:text-4xl font-light uppercase tracking-[0.15em] text-zinc-900">
            What They Say
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <div className="flex flex-col items-center text-center px-4 md:px-16">
                    <div className="flex space-x-1 mb-8">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star key={star} className="h-5 w-5 fill-zinc-900 text-zinc-900" />
                      ))}
                    </div>
                    <p className="text-xl md:text-3xl font-light leading-relaxed text-zinc-900 mb-8 italic">
                      "{testimonial.quote}"
                    </p>
                    <span className="text-sm font-bold uppercase tracking-widest text-zinc-900 block mb-1">
                      {testimonial.author}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-zinc-500">
                      {testimonial.role}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:flex justify-center mt-12 gap-4">
              <CarouselPrevious className="static translate-y-0 bg-white border-zinc-200 hover:bg-zinc-100 hover:text-black" />
              <CarouselNext className="static translate-y-0 bg-white border-zinc-200 hover:bg-zinc-100 hover:text-black" />
            </div>
          </Carousel>
        </motion.div>

      </div>
    </section>
  );
}
