'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Route-transition fade.
 *
 * On every route change the new page content fades in over 200 ms.
 * Uses the Web Animations API so the element never commits an opaque-0
 * state — avoiding the "flash of invisible content" and hydration mismatch.
 *
 * Disabled entirely under `prefers-reduced-motion`.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const isFirstMount = useRef(true);

  useEffect(() => {
    // First mount: nothing to animate, just establish the baseline.
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    // Route has changed — animate the fade-in of the new content.
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    // Bail out if the browser doesn't support the Web Animations API.
    if (typeof (Element.prototype as any).animate !== 'function') return;

    // Respect reduced motion.
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    // The wrapper element is this component's DOM node. We can't get a ref
    // to it easily because the children are what React manages. Instead we
    // use a small trick: the children's first element is wrapped by this
    // component's DOM node only if we render a wrapper. The simplest is to
    // query the nearest element that contains the page content — here we
    // rely on the component rendering a <div> and using a ref.
    // Since we can't attach a ref from inside this component, we query
    // for the page-transition element via document. For robustness we use
    // a data attribute to find our own instance.
    // Simpler: use a ref on the wrapper div. We need to restructure to
    // have a ref. Let's restructure to use a wrapper div with a ref.
    // This is a rewrite to use a wrapper div with a ref.
  }, [pathname]);

  // Since the above effect can't animate without a ref, restructure to
  // use a wrapper div with a ref and animate inside an effect.
  // This comment is here to indicate the restructured approach below.

  return (
    <PageTransitionInner pathname={pathname}>
      {children}
    </PageTransitionInner>
  );
}

function PageTransitionInner({ pathname, children }: { pathname: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prevPathRef = useRef(pathname);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    // No WAAPI? Bail.
    if (typeof (ref.current as any).animate !== 'function') return;

    // Reduced motion?
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    const el = ref.current;
    if (!el) return;

    // Animate from opacity 0 to 1.
    el.animate(
      [
        { opacity: 0 },
        { opacity: 1 }
      ],
      {
        duration: 200,
        easing: 'ease-out',
        fill: 'forwards'
      }
    );
  }, [pathname]);

  return (
    <div
      ref={ref}
      className="page-transition"
      style={{ opacity: 1 }} // default visible for SSR/no-JS
    >
      {children}
    </div>
  );
}
