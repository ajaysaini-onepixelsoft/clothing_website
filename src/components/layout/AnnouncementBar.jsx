"use client";

const announcements = [
  "FREE SHIPPING ON ORDERS OVER RS. 1499",
  "NEW ARRIVALS JUST DROPPED",
  "USE CODE LUXE20 FOR 20% OFF FIRST ORDER",
];

export function AnnouncementBar() {
  const strip = [...announcements, ...announcements].join("   •   ");

  return (
    <div className="h-10 overflow-hidden border-b border-black bg-zinc-900 text-white">
      <div className="announcement-marquee flex h-full items-center whitespace-nowrap">
        <p className="px-6 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs">
          {strip}
        </p>
      </div>
    </div>
  );
}
