import { useInView } from "../../hooks/useInView";

/**
 * FadeIn — wraps children in a div that slides up & fades in once visible.
 *
 * @param {React.ReactNode} children
 * @param {number}          delay     - CSS transition delay in ms
 * @param {string}          className - Additional Tailwind classes
 */
export default function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
