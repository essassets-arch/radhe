"use client";

import { useEffect, useState } from "react";

let hasPlayedHomepageIntro = false;

export function IntroOverlay() {
  const [shouldRender, setShouldRender] = useState<boolean>(() => !hasPlayedHomepageIntro);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!shouldRender) return;

    hasPlayedHomepageIntro = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEntered(true);
      });
    });

    const exitDelay = prefersReducedMotion ? 350 : 1350;
    const unmountDelay = prefersReducedMotion ? 650 : 1900;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = prevOverflow;
    }, exitDelay);

    const unmountTimer = window.setTimeout(() => {
      setShouldRender(false);
    }, unmountDelay);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  const dismissNow = () => {
    setExiting(true);
    document.body.style.overflow = "";
    window.setTimeout(() => setShouldRender(false), 320);
  };

  return (
    <div
      role="presentation"
      aria-hidden={exiting}
      onClick={dismissNow}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-out select-none ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle soft ambient glow behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,135,68,0.16) 0%, rgba(243,112,33,0.08) 48%, transparent 72%)",
        }}
      />

      {/* Centered Logo + Minimal Hairline Progress */}
      <div
        className={`relative z-10 flex flex-col items-center gap-6 px-6 transition-all duration-700 ease-out ${
          exiting
            ? "opacity-0 scale-105 -translate-y-1.5"
            : entered
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-2"
        }`}
      >
        <img
          src="/favicon.ico"
          alt="Radhe Group of Energy"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith("/logo.png")) {
              img.src = "/logo.png";
            }
          }}
          className="w-44 sm:w-56 md:w-64 h-auto object-contain drop-shadow-sm"
        />

        {/* Ultra-minimal progress line */}
        <div className="w-36 sm:w-44 h-[3px] rounded-full bg-neutral-200/80 overflow-hidden">
          <div
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#008744] via-[#F37021] to-[#0284C7] transition-transform ease-out"
            style={{
              transitionDuration: "1200ms",
              transform: entered ? "scaleX(1)" : "scaleX(0)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
