import { useEffect, useRef, useState } from "react";

/**
 * useInView — returns [ref, inView] where inView becomes true once the element
 * enters the viewport.  Fires only once (no re-trigger on scroll out).
 *
 * @param {number} threshold  - IntersectionObserver threshold (0–1)
 */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}
