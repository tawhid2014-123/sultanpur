"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useLanguage } from "@/app/components/layout/Providers";
import { useGallery, type GalleryEvent, type GalleryPhoto } from "@/lib/api";

// ─── Mock data ────────────────────────────────────────────────────
const MOCK_EVENTS: GalleryEvent[] = [
  {
    id: 1, slug: "annual-sports-2024",
    title: "Annual Sports Day 2024",
    title_bn: "বার্ষিক ক্রীড়া দিবস ২০২৪",
    description: "Annual sports day celebration with students and teachers.",
    event_date: "2024-11-15",
    photos: [
      { id:1, image:"/placeholder/sports1.jpg", caption:"Opening ceremony", order:0 },
      { id:2, image:"/placeholder/sports2.jpg", caption:"100m race",        order:1 },
      { id:3, image:"/placeholder/sports3.jpg", caption:"Prize distribution",order:2 },
      { id:4, image:"/placeholder/sports4.jpg", caption:"Tug of war",       order:3 },
      { id:5, image:"/placeholder/sports5.jpg", caption:"Football final",   order:4 },
    ],
  },
  {
    id: 2, slug: "annual-cultural-2024",
    title: "Annual Cultural Program 2024",
    title_bn: "বার্ষিক সাংস্কৃতিক অনুষ্ঠান ২০২৪",
    description: "Students showcased their talents in music, dance, and drama.",
    event_date: "2024-12-20",
    photos: [
      { id:6,  image:"/placeholder/cultural1.jpg", caption:"Drama performance", order:0 },
      { id:7,  image:"/placeholder/cultural2.jpg", caption:"Dance show",        order:1 },
      { id:8,  image:"/placeholder/cultural3.jpg", caption:"Music concert",     order:2 },
      { id:9,  image:"/placeholder/cultural4.jpg", caption:"Art exhibition",    order:3 },
    ],
  },
  {
    id: 3, slug: "victory-day-2024",
    title: "Victory Day Celebration 2024",
    title_bn: "বিজয় দিবস উদযাপন ২০২৪",
    description: "Celebrating the Victory Day with patriotic programs.",
    event_date: "2024-12-16",
    photos: [
      { id:10, image:"/placeholder/victory1.jpg", caption:"Flag hoisting",   order:0 },
      { id:11, image:"/placeholder/victory2.jpg", caption:"March past",      order:1 },
      { id:12, image:"/placeholder/victory3.jpg", caption:"Cultural show",   order:2 },
    ],
  },
];

// Colour palette for placeholder photo backgrounds
const PLACEHOLDER_COLORS = [
  "from-emerald-900/60 to-emerald-800/30",
  "from-sky-900/60 to-sky-800/30",
  "from-violet-900/60 to-violet-800/30",
  "from-amber-900/60 to-amber-800/30",
  "from-rose-900/60 to-rose-800/30",
];

export function GallerySection() {
  const { lang } = useLanguage();
  const [activeEvent, setActiveEvent] = useState<GalleryEvent | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const { data, isLoading } = useGallery();
  const events: GalleryEvent[] = data?.results ?? MOCK_EVENTS;

  const openEvent = useCallback((event: GalleryEvent) => {
    setActiveEvent(event);
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const allPhotos = activeEvent?.photos ?? [];

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="section-label">{lang === "bn" ? "স্মৃতির এলবাম" : "Memory Album"}</p>
          <h2 className="section-title">
            {lang === "bn" ? "ফটো গ্যালারি" : "Photo Gallery"}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {lang === "bn"
              ? "বিদ্যালয়ের বিভিন্ন অনুষ্ঠানের ছবিসংগ্রহ"
              : "Captured moments from school events and celebrations"}
          </p>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card h-56 skeleton" />
            ))}
          </div>
        ) : !activeEvent ? (
          /* ── Event Selection Grid ────────────────────────────── */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((event, ei) => (
              <button
                key={event.id}
                onClick={() => openEvent(event)}
                className="glass-card notice-card text-left overflow-hidden group"
              >
                {/* Thumbnail strip */}
                <div className="relative h-40 overflow-hidden">
                  <div className="flex h-full gap-0.5">
                    {event.photos.slice(0, 3).map((photo, pi) => (
                      <div
                        key={photo.id}
                        className={`relative flex-1 bg-gradient-to-br ${PLACEHOLDER_COLORS[(ei * 3 + pi) % PLACEHOLDER_COLORS.length]} flex items-center justify-center text-3xl transition-transform duration-500 group-hover:scale-105`}
                      >
                        {/* Real image if available */}
                        <span className="opacity-30 text-4xl">🖼️</span>
                      </div>
                    ))}
                  </div>
                  {/* Count badge */}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-sm text-white text-xs font-semibold">
                    {event.photos.length} {lang === "bn" ? "ছবি" : "photos"}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-slate-100 leading-tight mb-1">
                    {lang === "bn" ? event.title_bn : event.title}
                  </h3>
                  <p className="text-slate-600 text-xs">
                    {new Date(event.event_date).toLocaleDateString(
                      lang === "bn" ? "bn-BD" : "en-US",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* ── Masonry Photo Grid ──────────────────────────────── */
          <div>
            {/* Back button */}
            <button
              onClick={() => setActiveEvent(null)}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-200 text-sm mb-5 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {lang === "bn" ? "সব ইভেন্ট" : "All Events"}
            </button>

            <div className="mb-5">
              <h3 className="text-xl font-bold text-slate-100">
                {lang === "bn" ? activeEvent.title_bn : activeEvent.title}
              </h3>
              <p className="text-slate-500 text-sm">
                {new Date(activeEvent.event_date).toLocaleDateString(
                  lang === "bn" ? "bn-BD" : "en-US",
                  { year: "numeric", month: "long", day: "numeric" }
                )} · {activeEvent.photos.length} {lang === "bn" ? "টি ছবি" : "photos"}
              </p>
            </div>

            {/* Masonry grid */}
            <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
              {allPhotos.map((photo, index) => (
                <MasonryPhoto
                  key={photo.id}
                  photo={photo}
                  index={index}
                  colorClass={PLACEHOLDER_COLORS[index % PLACEHOLDER_COLORS.length]}
                  onClick={() => openLightbox(index)}
                />
              ))}
            </div>

            {/* Lightbox */}
            <Lightbox
              open={lightboxIndex >= 0}
              index={lightboxIndex}
              close={() => setLightboxIndex(-1)}
              slides={allPhotos.map((p) => ({
                src: p.image,
                alt: p.caption,
                title: p.caption,
              }))}
              styles={{
                container: { backgroundColor: "rgba(6,11,24,0.95)" },
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function MasonryPhoto({
  photo, index, colorClass, onClick,
}: {
  photo: GalleryPhoto;
  index: number;
  colorClass: string;
  onClick: () => void;
}) {
  // Vary heights for masonry feel
  const heights = ["h-36", "h-44", "h-52", "h-40", "h-48"];
  const h = heights[index % heights.length];

  return (
    <button
      onClick={onClick}
      className={`relative w-full ${h} rounded-xl overflow-hidden group cursor-zoom-in block`}
    >
      {/* Placeholder (replace with <Image> when real photos exist) */}
      <div
        className={`w-full h-full bg-gradient-to-br ${colorClass} flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}
      >
        <span className="text-4xl opacity-20">🖼️</span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
        {photo.caption && (
          <p className="text-white text-xs p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            {photo.caption}
          </p>
        )}
      </div>

      {/* Zoom icon */}
      <div className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
        </svg>
      </div>
    </button>
  );
}
