import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

// How long each card is shown before the row moves on (also the dot's fill time)
export const AUTO_SWIPE_DWELL_MS = 2600;
// After the visitor touches/swipes the row, wait this long before auto-play resumes
const RESUME_AFTER_MS = 10000;

/**
 * Auto-advancing horizontal scroll-snap row (mobile project cards).
 *
 * The timing is driven by the active dot's CSS fill animation: when it ends,
 * call `next()` (via onAnimationEnd). That keeps the progress bar and the swipe
 * perfectly in sync, and it stops by itself on md+ where the dots are display:none.
 *
 * Plays only while the row is on screen, pauses on any interaction and resumes
 * after RESUME_AFTER_MS. Never plays with prefers-reduced-motion (the global
 * reduced-motion rule shortens animations to ~0ms, which would otherwise loop instantly).
 */
export function useAutoSwipe(count: number) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { amount: 0.6 });

  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Bumped on resume so the active dot's fill restarts from zero
  const [cycle, setCycle] = useState(0);
  const resumeTimer = useRef<number>();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Any real interaction pauses; programmatic smooth scrolls don't fire these events
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const pause = () => {
      setInteracted(true);
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        setInteracted(false);
        setCycle((c) => c + 1);
      }, RESUME_AFTER_MS);
    };
    const events = ['pointerdown', 'touchstart', 'wheel', 'focusin'] as const;
    events.forEach((e) => row.addEventListener(e, pause, { passive: true }));
    return () => {
      events.forEach((e) => row.removeEventListener(e, pause));
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const playing = inView && !interacted && !reducedMotion && count > 1;

  // Keep the dots in step with wherever the row actually is (manual or auto scroll)
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const row = e.currentTarget;
    const max = row.scrollWidth - row.clientWidth;
    if (max <= 0) return;
    setActive(Math.round((row.scrollLeft / max) * (count - 1)));
  };

  const next = () => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const card = row.children[(active + 1) % count] as HTMLElement | undefined;
    if (!card) return;
    const pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
    const left = card.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft - pad;
    row.scrollTo({ left, behavior: 'smooth' });
  };

  return { rowRef, active, playing, cycle, onScroll, next };
}
