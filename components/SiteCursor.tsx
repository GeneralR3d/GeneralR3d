"use client";

import { useEffect, useRef } from "react";

export function SiteCursor() {
  const cursorRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const hideCursor = () => cursor.removeAttribute("data-visible");
    const moveCursor = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hideCursor();
        return;
      }

      cursor.style.translate = `${event.clientX}px ${event.clientY}px`;
      cursor.toggleAttribute("data-visible", true);
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("pointerover", moveCursor);
    window.addEventListener("blur", hideCursor);
    document.documentElement.addEventListener("pointerleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerover", moveCursor);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  return (
    <svg ref={cursorRef} className="site-cursor" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v16M4 12h16" fill="none" stroke="white" strokeWidth="3" />
      <path d="M12 4v16M4 12h16" fill="none" stroke="black" />
    </svg>
  );
}
