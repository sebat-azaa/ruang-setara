"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import {
  SECTION_BACKGROUND_META,
  type SectionKey,
  type SiteBackground,
} from "@/types/cms";

interface BackgroundSlot {
  slotKey: string;
  src: string;
  overlayOpacity: number;
  objectPosition: string;
}

const DEFAULT_SLOTS: BackgroundSlot[] = [
  {
    slotKey: "hero",
    src: SECTION_BACKGROUND_META.hero.defaultImage,
    overlayOpacity: SECTION_BACKGROUND_META.hero.defaultOpacity,
    objectPosition: "center 40%",
  },
  {
    slotKey: "about",
    src: SECTION_BACKGROUND_META.about.defaultImage,
    overlayOpacity: SECTION_BACKGROUND_META.about.defaultOpacity,
    objectPosition: "center 36%",
  },
  {
    slotKey: "services",
    src: SECTION_BACKGROUND_META.services.defaultImage,
    overlayOpacity: SECTION_BACKGROUND_META.services.defaultOpacity,
    objectPosition: "center 45%",
  },
  {
    slotKey: "portfolio",
    src: SECTION_BACKGROUND_META.portfolio.defaultImage,
    overlayOpacity: SECTION_BACKGROUND_META.portfolio.defaultOpacity,
    objectPosition: "center 42%",
  },
  {
    slotKey: "process",
    src: "/images/workshop/workshop-5.jpg",
    overlayOpacity: 0.45,
    objectPosition: "center 45%",
  },
  {
    slotKey: "faq",
    src: "/images/workshop/workshop-6.jpg",
    overlayOpacity: 0.45,
    objectPosition: "center 48%",
  },
  {
    slotKey: "contact",
    src: SECTION_BACKGROUND_META.contact.defaultImage,
    overlayOpacity: SECTION_BACKGROUND_META.contact.defaultOpacity,
    objectPosition: "center 40%",
  },
];

const ROUTE_DEFAULT_SLOT: Record<string, string> = {
  "/": "hero",
  "/tentang": "about",
  "/layanan": "services",
  "/proyek": "portfolio",
  "/proses": "process",
  "/kontak": "contact",
  "/admin": "hero",
};

const SECTION_ID_TO_SLOT: { id: string; slotKey: string }[] = [
  { id: "beranda", slotKey: "hero" },
  { id: "tentang", slotKey: "about" },
  { id: "layanan", slotKey: "services" },
  { id: "proyek", slotKey: "portfolio" },
  { id: "proses", slotKey: "process" },
  { id: "faq", slotKey: "faq" },
  { id: "kontak", slotKey: "contact" },
];

/**
 * Fixed full-viewport parallax background that switches workshop photos strictly
 * based on the current route and active section in view, reading dynamic overrides
 * from Supabase `site_backgrounds` with safe fallback to local workshop images.
 */
export function PageBackground() {
  const pathname = usePathname();
  const parallaxRef = useRef<HTMLDivElement>(null);

  const [slots, setSlots] = useState<BackgroundSlot[]>(DEFAULT_SLOTS);
  const [activeSlotKey, setActiveSlotKey] = useState<string>(
    () => ROUTE_DEFAULT_SLOT[pathname] ?? "hero"
  );
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase
      .from("site_backgrounds")
      .select("section_key, image_url, overlay_opacity")
      .then(({ data, error }) => {
        if (!active || error || !data || data.length === 0) return;

        const byKey = new Map<SectionKey, SiteBackground>();
        for (const row of data as SiteBackground[]) {
          byKey.set(row.section_key, row);
        }

        setSlots(
          DEFAULT_SLOTS.map((slot) => {
            const override = byKey.get(slot.slotKey as SectionKey);
            if (!override) return slot;
            return {
              ...slot,
              src: override.image_url?.trim() || slot.src,
              overlayOpacity:
                typeof override.overlay_opacity === "number"
                  ? Math.min(Math.max(override.overlay_opacity, 0), 1)
                  : slot.overlayOpacity,
            };
          })
        );
      });

    return () => {
      active = false;
    };
  }, []);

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

      let nextSlot = ROUTE_DEFAULT_SLOT[pathname] ?? "hero";
      for (const entry of SECTION_ID_TO_SLOT) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          nextSlot = entry.slotKey;
        }
      }

      setActiveSlotKey((prev) => (prev === nextSlot ? prev : nextSlot));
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
  }, [pathname]);

  const activeSlot =
    slots.find((slot) => slot.slotKey === activeSlotKey) ?? slots[0];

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
        {slots.map((slot) => {
          const isActive = slot.slotKey === activeSlotKey;
          const fallbackSlot =
            DEFAULT_SLOTS.find((d) => d.slotKey === slot.slotKey) ?? DEFAULT_SLOTS[0];
          const resolvedSrc = failedSrcs[slot.slotKey] ? fallbackSlot.src : slot.src;

          return (
            <div
              key={slot.slotKey}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={resolvedSrc}
                alt=""
                fill
                sizes="100vw"
                priority={slot.slotKey === "hero"}
                quality={85}
                unoptimized={resolvedSrc.startsWith("http")}
                onError={() =>
                  setFailedSrcs((prev) =>
                    prev[slot.slotKey] ? prev : { ...prev, [slot.slotKey]: true }
                  )
                }
                className="object-cover"
                style={{ objectPosition: slot.objectPosition }}
              />
            </div>
          );
        })}
      </div>

      {/* Dynamic overlay opacity per section from Supabase / default meta */}
      <div
        className="absolute inset-0 bg-[#0A0A0A] transition-opacity duration-700"
        style={{ opacity: activeSlot.overlayOpacity }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/55 via-transparent to-[#0A0A0A]/70" />
    </div>
  );
}
