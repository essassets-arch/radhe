"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { assetUrl } from "@/lib/routes";

let hasPlayedHomepageIntro = false;

export function IntroOverlay() {
  const [shouldRender, setShouldRender] = useState<boolean>(() => !hasPlayedHomepageIntro);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const timersRef = useRef<number[]>([]);
  const prevOverflowRef = useRef<{ body: string; html: string }>({ body: "", html: "" });

  const restoreScroll = useCallback(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = prevOverflowRef.current.body;
    document.documentElement.style.overflow = prevOverflowRef.current.html;
  }, []);

  const dismissNow = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setExiting(true);
    restoreScroll();
    const id = window.setTimeout(() => setShouldRender(false), 320);
    timersRef.current.push(id);
  }, [restoreScroll]);

  useEffect(() => {
    if (!shouldRender) return;

    hasPlayedHomepageIntro = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    prevOverflowRef.current = {
      body: document.body.style.overflow,
      html: document.documentElement.style.overflow,
    };
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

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
      restoreScroll();
    }, exitDelay);

    const unmountTimer = window.setTimeout(() => {
      setShouldRender(false);
    }, unmountDelay);

    timersRef.current = [exitTimer, unmountTimer];

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissNow();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      window.removeEventListener("keydown", onKeyDown);
      restoreScroll();
    };
  }, [shouldRender, restoreScroll, dismissNow]);

  if (!shouldRender) return null;

  return (
    <div
      role="presentation"
      aria-hidden={exiting}
      onClick={dismissNow}
      className={`fixed inset-0 z-[120] h-[100dvh] w-full overflow-hidden touch-none flex flex-col items-center justify-center bg-white pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] transition-opacity duration-500 ease-out select-none ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Fluid viewport-scaled ambient glow behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[min(80vw,80dvh,460px)] aspect-square rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,135,68,0.16) 0%, rgba(243,112,33,0.08) 48%, transparent 72%)",
        }}
      />

      {/* Centered Logo + Minimal Hairline Progress — scales cleanly across portrait, landscape, tablet & desktop */}
      <div
        className={`relative z-10 w-full max-w-[340px] flex flex-col items-center justify-center gap-4 sm:gap-5 md:gap-6 transition-all duration-700 ease-out ${
          exiting
            ? "opacity-0 scale-105 -translate-y-1.5"
            : entered
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-2"
        }`}
      >
        <img
          src={assetUrl("/logo.png")}
          alt="Radhe Group of Energy"
          width={868}
          height={702}
          loading="eager"
          decoding="sync"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.endsWith("/images/logo.png")) {
              img.src = assetUrl("/images/logo.png");
            }
          }}
          className="w-[clamp(160px,54vw,290px)] lg:w-[310px] xl:w-[330px] max-h-[42dvh] h-auto object-contain drop-shadow-sm"
        />

        {/* Fluid hairline progress indicator */}
        <div className="w-[clamp(120px,38vw,210px)] h-[2.5px] sm:h-[3px] rounded-full bg-neutral-200/80 overflow-hidden">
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
