"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Homepage hero background: a 15 s loop rendered by scripts/hero-video.py,
 * with the scene name shown in the hero's bottom-right corner.
 * `at` is when each scene becomes the main picture (the middle of its dissolve);
 * keep this list in the same order and timing as SHOTS in that script.
 */
const SCENES = [
  { label: "Crop sourcing", at: 0 },
  { label: "Quality checks", at: 2.0 },
  { label: "Warehousing", at: 4.0 },
  { label: "Coal yard", at: 6.0 },
  { label: "Clearing & forwarding", at: 8.2 },
  { label: "Port operations", at: 10.2 },
  { label: "Shipping", at: 12.2 },
];
const LOOP_BACK_AT = 14.8; // the last dissolve, back into scene 1

const PHONE = "(max-width: 767px)";
const SRC = { phone: "/video/hero-portrait.mp4", wide: "/video/hero-landscape.mp4" };

function sceneAt(t: number) {
  if (t >= LOOP_BACK_AT) return 0;
  let i = 0;
  for (let k = 0; k < SCENES.length; k++) if (t >= SCENES[k].at) i = k;
  return i;
}

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false); // false: reduced motion, data saver or autoplay blocked
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false); // fade the video in over the poster once it has frames
  const [userPaused, setUserPaused] = useState(false);
  const [scene, setScene] = useState(0);

  // Choose the cut, then start. The poster stays for reduced motion and data saver.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    v.muted = true;
    v.src = window.matchMedia(PHONE).matches ? SRC.phone : SRC.wide;
    v.play().then(
      () => setEnabled(true),
      () => setEnabled(false),
    );
  }, []);

  // Pause while the hero is off screen; resume when it comes back, unless the visitor paused it.
  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled || userPaused) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [enabled, userPaused]);

  // Keep the scene label in step with the picture.
  useEffect(() => {
    const v = ref.current;
    if (!v || !playing) return;
    let raf = 0;
    const tick = () => {
      setScene(sceneAt(v.currentTime));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  }

  return (
    <>
      <picture>
        <source
          media={PHONE}
          srcSet="/video/hero-portrait-540.webp 540w, /video/hero-portrait-1080.webp 1080w"
          sizes="100vw"
        />
        {/* Poster frame (frame 0 of the video), pre-sized per breakpoint. */}
        <img
          src="/video/hero-landscape-1920.webp"
          srcSet="/video/hero-landscape-960.webp 960w, /video/hero-landscape-1920.webp 1920w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true);
          setShown(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* What the video shows, as text: the current scene is highlighted while it plays. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        {/* Right padding keeps it clear of the floating WhatsApp button. */}
        <div className="container-site flex items-center justify-end gap-3 pb-6 pr-20 md:pb-8 md:pr-24">
          <ul
            className={`flex-wrap justify-end gap-x-1 gap-y-1.5 ${enabled ? "flex" : "hidden lg:flex"}`}
            aria-label="What we do"
          >
            {SCENES.map((s, i) => {
              const active = enabled && i === scene;
              return (
                <li
                  key={s.label}
                  className={`rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors duration-500 ${
                    active ? "bg-white text-ink" : "text-white/70"
                  } ${enabled && !active ? "hidden lg:block" : ""}`}
                >
                  {s.label}
                </li>
              );
            })}
          </ul>
          {enabled && (
            <button
              type="button"
              onClick={toggle}
              className="pointer-events-auto grid size-9 shrink-0 place-items-center rounded-full bg-white/12 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md transition-colors hover:bg-white/25"
              aria-label={playing ? "Pause background video" : "Play background video"}
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
