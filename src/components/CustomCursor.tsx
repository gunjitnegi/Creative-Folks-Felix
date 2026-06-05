import React, { useEffect, useRef } from 'react';
import { Camera } from 'lucide-react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId: number | null = null;

    const isInteractive = (el: Element | null) => {
      if (!el) return false;
      return !!el.closest('a, button, input, textarea, select, [role="button"]');
    };

    const onMouseMove = (e: MouseEvent) => {
      // Instant visual update for zero latency
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

      // Throttle hit-testing to prevent performance drops
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        let hovering = false;
        const r = 22; // Outer ring radius

        // 8 points around the circle + center point
        const points = [
          { x: e.clientX, y: e.clientY },
          { x: e.clientX, y: e.clientY - r },
          { x: e.clientX, y: e.clientY + r },
          { x: e.clientX - r, y: e.clientY },
          { x: e.clientX + r, y: e.clientY },
          { x: e.clientX - 15, y: e.clientY - 15 },
          { x: e.clientX + 15, y: e.clientY - 15 },
          { x: e.clientX - 15, y: e.clientY + 15 },
          { x: e.clientX + 15, y: e.clientY + 15 },
        ];

        for (const p of points) {
          // Keep points within viewport bounds
          if (p.x < 0 || p.y < 0 || p.x > window.innerWidth || p.y > window.innerHeight) continue;
          
          const el = document.elementFromPoint(p.x, p.y);
          if (isInteractive(el)) {
            hovering = true;
            break;
          }
        }

        if (hovering) {
          cursor.classList.add('hovering');
        } else {
          cursor.classList.remove('hovering');
        }
      });
    };

    document.addEventListener('mousemove', onMouseMove);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <div className="cursor-icon">
        <Camera size={16} color="var(--orange)" strokeWidth={2.5} />
      </div>
    </div>
  );
};

export default CustomCursor;
