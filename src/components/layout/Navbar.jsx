"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

const categories = [
  {
    title: "Men",
    href: "/category/men",
    description: "Explore our latest premium collection for men.",
    subcategories: ["New Arrivals", "Shirts", "T-Shirts", "Trousers", "Accessories"]
  },
  {
    title: "Women",
    href: "/category/women",
    description: "Discover elegant and luxury fashion for women.",
    subcategories: ["New Arrivals", "Dresses", "Tops", "Skirts", "Jewelry"]
  },
  {
    title: "Kids",
    href: "/category/kids",
    description: "Comfortable and stylish clothing for children.",
    subcategories: ["Boys", "Girls", "Infants", "Toys & Accessories"]
  },
  {
    title: "Accessories",
    href: "/category/accessories",
    description: "Complete your look with our luxury accessories.",
    subcategories: ["Bags", "Belts", "Watches", "Sunglasses"]
  }
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/90 backdrop-blur-md transition-all duration-300">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Mobile Left: Hamburger Menu */}
        <div className="flex items-center lg:hidden flex-1">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="text-zinc-900 hover:text-zinc-600 transition-colors focus:outline-none">
                <Menu className="h-6 w-6 stroke-[1.5]" />
                <span className="sr-only">Toggle navigation menu</span>
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] max-w-[400px] bg-white text-zinc-900 p-0 border-r-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-zinc-100">
                  <SheetTitle className="text-xl font-medium tracking-[0.2em] uppercase">Menu</SheetTitle>
                  <SheetClose className="text-zinc-400 hover:text-zinc-900 transition-colors">
                    <X className="h-5 w-5 stroke-[1.5]" />
                  </SheetClose>
                </div>
                <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col space-y-8">
                  {categories.map((category) => (
                    <div key={category.title} className="flex flex-col space-y-4">
                      <Link 
                        href={category.href} 
                        onClick={() => setIsOpen(false)}
                        className="text-sm font-medium uppercase tracking-[0.15em] text-zinc-900 hover:text-zinc-500 transition-colors"
                      >
                        {category.title}
                      </Link>
                      <div className="flex flex-col space-y-3 pl-2 border-l border-zinc-100">
                        {category.subcategories.map(sub => (
                          <Link 
                            key={sub} 
                            href={`${category.href}/${sub.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}
                            onClick={() => setIsOpen(false)}
                            className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Center/Left: Logo */}
        <div className="flex justify-center lg:justify-start lg:flex-1">
          <Link href="/" className="flex items-center group">
            <span className="text-3xl font-light uppercase tracking-[0.25em] text-zinc-900 group-hover:opacity-80 transition-opacity">
              Snitch
            </span>
          </Link>
        </div>

        {/* Desktop Center: Mega Menu */}
        <div className="hidden lg:flex lg:flex-[2] lg:justify-center">
          <NavigationMenu>
            <NavigationMenuList className="space-x-8">
              {categories.map((category) => (
                <NavigationMenuItem key={category.title}>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent text-zinc-900 hover:text-zinc-500 transition-colors uppercase tracking-[0.15em] text-xs font-medium h-auto py-2 px-0">
                    {category.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[700px] bg-white border-t border-zinc-100 p-10 grid grid-cols-3 gap-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
                      <div className="col-span-2">
                        <h4 className="font-medium uppercase tracking-[0.2em] text-zinc-900 mb-6 text-sm">
                          {category.title}
                        </h4>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                          {category.subcategories.map(sub => (
                            <Link 
                              key={sub}
                              href={`${category.href}/${sub.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}
                              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors block w-fit hover:underline underline-offset-4 decoration-zinc-300"
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="col-span-1 bg-zinc-50 p-6 flex flex-col justify-end group cursor-pointer relative overflow-hidden">
                        <div className="absolute inset-0 bg-zinc-200 transition-transform duration-700 group-hover:scale-105" />
                        <div className="relative z-10 bg-white/90 backdrop-blur-sm p-4 w-full mt-32 text-center border border-zinc-100">
                          <span className="block text-xs font-medium uppercase tracking-[0.15em] text-zinc-900">
                            Discover
                          </span>
                          <span className="block text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                            New Arrivals
                          </span>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right: Search, Wishlist, Cart */}
        <div className="flex items-center justify-end space-x-6 lg:flex-1">
          
          {/* Desktop Search */}
          <div className="hidden lg:flex items-center relative group">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-zinc-900 transition-colors stroke-[1.5]" />
            <Input 
              type="search" 
              placeholder="Search..." 
              className="pl-7 pr-0 py-1 h-auto w-[150px] focus:w-[220px] bg-transparent border-0 border-b border-transparent focus-visible:ring-0 focus-visible:border-zinc-300 transition-all rounded-none text-sm placeholder:text-zinc-400 text-zinc-900 shadow-none"
            />
          </div>

          {/* Mobile Search Icon */}
          <button className="lg:hidden text-zinc-900 hover:text-zinc-600 transition-colors">
            <Search className="h-5 w-5 stroke-[1.5]" />
            <span className="sr-only">Search</span>
          </button>

          {/* Wishlist */}
          <button className="text-zinc-900 hover:text-zinc-600 transition-colors hidden sm:block">
            <Heart className="h-5 w-5 stroke-[1.5]" />
            <span className="sr-only">Wishlist</span>
          </button>

          {/* Cart */}
          <button className="text-zinc-900 hover:text-zinc-600 transition-colors relative group">
            <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-zinc-900 border-2 border-white text-[8px] font-bold text-white flex items-center justify-center"></span>
            <span className="sr-only">Cart</span>
          </button>
          
        </div>

      </div>
    </header>
  );
}
