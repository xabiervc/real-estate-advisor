'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode, type Ref } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Element or component to render as the wrapper. Defaults to `div`. */
  as?: ElementType;
  /** Delay in milliseconds before the reveal transition starts. */
  delay?: number;
  className?: string;
  /** Reveal only once (default) or every time the element re-enters the viewport. */
  once?: boolean;
}

/**
 * Scroll reveal.
 *
 * The children are rendered server-side and are VISIBLE by default in the
 * server HTML — nothing is hidden until `useEffect` has confirmed that the
 * browser supports IntersectionObserver and the user has not asked for
 * reduced motion. That keeps the markup indexable, keeps it readable with
 * JavaScript disabled, and avoids a flash of invisible content.
 *
 * Usage:
 *   <Reveal as="section" delay={80}>…</Reveal>
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // No IntersectionObserver: never hide anything.
    if (typeof IntersectionObserver === 'undefined') return;

    // Reduced motion: never hide anything.
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    const el = ref.current;
    if (!el) return;

    // Already on screen at hydration time — show it straight away instead of
    // hiding it for a frame and then fading it back in.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const classes = [
    'reveal',
    'transition-[opacity,transform] duration-slow ease-out',
    armed && !visible ? 'opacity-0 translate-y-3' : '',
    visible ? 'opacity-100 translate-y-0' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <Tag ref={ref as Ref<HTMLElement>} className={classes} style={style}>
      {children}
    </Tag>
  );
}
