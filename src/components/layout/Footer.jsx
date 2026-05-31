"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";

const InstagramIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>);
const TwitterIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>);
const FacebookIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>);
const YoutubeIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2.5 7.1C2.5 7.1 2 9.5 2 12c0 2.5.5 4.9.5 4.9.3 1.1 1.2 2 2.3 2.3 2.4.5 7.2.5 7.2.5s4.8 0 7.2-.5c1.1-.3 2-1.2 2.3-2.3.5-2.4.5-4.9.5-4.9s-.5-2.4-.5-4.9c-.3-1.1-1.2-2-2.3-2.3-2.4-.5-7.2-.5-7.2-.5s-4.8 0-7.2.5c-1.1.3-2 1.2-2.3 2.3z"/><path d="M9.7 15.3l6.3-3.3-6.3-3.3v6.6z"/></svg>);

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-24 md:pb-8 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-light uppercase tracking-[0.25em] text-white">Snitch</h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              Elevating everyday essentials with premium craftsmanship and minimalist design. Defined by luxury, accessible to all.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <InstagramIcon className="h-5 w-5 stroke-[1.5]" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <TwitterIcon className="h-5 w-5 stroke-[1.5]" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <FacebookIcon className="h-5 w-5 stroke-[1.5]" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <YoutubeIcon className="h-5 w-5 stroke-[1.5]" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-white mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><Link href="/category/men" className="text-sm hover:text-white transition-colors">Men's Collection</Link></li>
              <li><Link href="/category/women" className="text-sm hover:text-white transition-colors">Women's Collection</Link></li>
              <li><Link href="/new-arrivals" className="text-sm hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/accessories" className="text-sm hover:text-white transition-colors">Accessories</Link></li>
              <li><Link href="/journal" className="text-sm hover:text-white transition-colors">The Journal</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-white mb-6">Support</h3>
            <ul className="space-y-4">
              <li><Link href="/faq" className="text-sm hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-sm hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/track-order" className="text-sm hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/size-guide" className="text-sm hover:text-white transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-white mb-6">Newsletter</h3>
            <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex items-center" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border-0 border-b border-zinc-700 focus-visible:ring-0 focus-visible:border-white rounded-none px-0 text-sm placeholder:text-zinc-600 text-white shadow-none transition-colors"
              />
              <button 
                type="submit"
                className="ml-4 text-xs font-medium uppercase tracking-widest text-white hover:text-zinc-400 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} Snitch Fashion. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-zinc-600">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
