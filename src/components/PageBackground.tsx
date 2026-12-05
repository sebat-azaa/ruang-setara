"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface BackgroundPhoto {
  src: string;
  objectPosition: string;
}

const WORKSHOP_PHOTOS: BackgroundPhoto[] = [
  { src: "/images/workshop/workshop-1.jpg", objectPosition: "center 40%" }, // 0: IMG_2900
  { src: "/images/workshop/workshop-2.jpg", objectPosition: "center 36%" }, // 1: IMG_2905
  { src: "/images/workshop/workshop-4.jpg", objectPosition: "center 45%" }, // 2: IMG_2874
  { src: "/images/workshop/workshop-3.jpg", objectPosition: "center 42%" }, // 3: IMG_2902
  { src: "/images/workshop/workshop-5.jpg", objectPosition: "center 45%" }, // 4: IMG_2876
  { src: "/images/workshop/workshop-6.jpg", objectPosition: "center 48%" }, // 5: IMG_2885
];

const SECTION_PHOTO_MAP: { id: string; photoIndex: number }[] = [
  { id: "beranda", photoIndex: 0 },
  { id: "tentang", photoIndex: 1 },
  { id: "layanan", photoIndex: 2 },
  { id: "proyek", photoIndex: 3 },
  { id: "proses", photoIndex: 4 },
  { id: "faq", photoIndex: 5 },
  { id: "kontak", photoIndex: 0 },
];

/**
 * Fixed full-viewport parallax background that switches workshop photos strictly
 * based on the active section in view (no automatic timer).
 */
export function PageBackground() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;

    const updateOnScroll = () => {
      frameId = 0;
      const viewportTrigger = window.innerHeight * 0.45;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      if (!prefersReducedMotion && parallaxRef.current) {
        parallaxRef.current.style.setProperty(
          "--parallax-progress",
          progress.toFixed(4)
        );
      }

      let nextPhotoIndex = SECTION_PHOTO_MAP[0].photoIndex;
      for (const entry of SECTION_PHOTO_MAP) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          nextPhotoIndex = entry.photoIndex;
        }
      }

      setActivePhotoIndex((prev) =>
        prev === nextPhotoIndex ? prev : nextPhotoIndex
      );
    };

    const handleScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#0A0A0A]"
      aria-hidden="true"
    >
      <div
        ref={parallaxRef}
        className="absolute -inset-y-[6%] inset-x-0 will-change-transform"
        style={{
          transform:
            "translate3d(0, calc(var(--parallax-progress, 0) * -8%), 0) scale(1.04)",
        }}
      >
        {WORKSHOP_PHOTOS.map((photo, index) => {
          const isActive = index === activePhotoIndex;
          return (
            <div
              key={photo.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="100vw"
                priority={index === 0}
                quality={85}
                className="object-cover"
                style={{ objectPosition: photo.objectPosition }}
              />
            </div>
          );
        })}
      </div>

      {/* Atmospheric vignette for consistent contrast across light and dark sections */}
      <div className="absolute inset-0 bg-[#0A0A0A]/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/55 via-transparent to-[#0A0A0A]/70" />
    </div>
  );
}
