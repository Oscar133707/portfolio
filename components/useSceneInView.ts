import { useRef } from 'react';
import { useInView } from 'framer-motion';

// Returns [ref, started, paused]. Put `is-visible` on the scene root when `started`
// so the CSS micro-scene loops in index.css only start once the scene is on screen,
// and `scen-paus` when `paused` so looping scenes stop costing anything while fully
// off screen (keeps scrolling smooth on phones).
export function useSceneInView<T extends Element>(amount = 0.35) {
  const ref = useRef<T>(null);
  const started = useInView(ref, { once: true, amount });
  const onScreen = useInView(ref, { amount: 0 });
  return [ref, started, started && !onScreen] as const;
}
