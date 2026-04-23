import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";

/**
 * Counter — animates a number from 0 → end once it scrolls into view.
 *
 * @param {number} end       - Target count value
 * @param {string} suffix    - Text appended after the number (e.g. "M+", "%")
 * @param {number} duration  - Animation duration in ms
 */
export default function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const step = end / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
