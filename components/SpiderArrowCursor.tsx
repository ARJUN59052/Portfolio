import React, { useEffect, useRef, useState } from 'react';

interface Point {
  x: number;
  y: number;
}

/**
 * SpiderArrowCursor
 * Spider-Man Emblem Custom Cursor that moves smoothly to all pages.
 * - Arrow completely removed per user request; the iconic Spider-Man emblem IS the cursor.
 * - 120 FPS hardware-accelerated movement via direct DOM translate3d
 * - Web shooting animation on click/drag across any section
 * - 100% silent (zero audio / clicking sound)
 * - Never blocks scrolling or click events
 */
const SpiderArrowCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const webSvgRef = useRef<SVGSVGElement | null>(null);
  const posRef = useRef<Point>({ x: -100, y: -100 });
  const anchorRef = useRef<Point | null>(null);
  const [isPointer, setIsPointer] = useState<boolean>(false);
  const [isDown, setIsDown] = useState<boolean>(false);
  const [webData, setWebData] = useState<{ start: Point; end: Point; dist: number; angleDeg: number } | null>(null);

  useEffect(() => {
    // Check if device supports fine mouse pointer
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    // Enable custom cursor styles
    document.body.classList.add('spider-cursor-active');

    let rafId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isVisible = false;

    const updateCursorPosition = () => {
      // Smooth high-refresh tracking
      currentX += (targetX - currentX) * 0.85;
      currentY += (targetY - currentY) * 0.85;

      posRef.current = { x: currentX, y: currentY };

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        cursorRef.current.style.opacity = isVisible ? '1' : '0';
      }

      // If dragging with web anchor, update web vector
      if (anchorRef.current) {
        const dx = anchorRef.current.x - currentX;
        const dy = anchorRef.current.y - currentY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 8) {
          const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          setWebData({
            start: { x: currentX, y: currentY },
            end: { x: anchorRef.current.x, y: anchorRef.current.y },
            dist,
            angleDeg,
          });
        }
      }

      rafId = requestAnimationFrame(updateCursorPosition);
    };

    rafId = requestAnimationFrame(updateCursorPosition);

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isVisible = true;

      // Check if hovering interactive target
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, select, textarea, [role="button"], .tech-card, .badge-pill, .cursor-pointer');
        setIsPointer(!!interactive);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      setIsDown(true);
      targetX = e.clientX;
      targetY = e.clientY;
      anchorRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      setIsDown(false);
      // Spring snap web back
      setTimeout(() => {
        anchorRef.current = null;
        setWebData(null);
      }, 100);
    };

    const handlePointerLeave = () => {
      isVisible = false;
      setIsDown(false);
      anchorRef.current = null;
      setWebData(null);
    };

    const handlePointerEnter = () => {
      isVisible = true;
    };

    const handleScroll = () => {
      // Re-evaluate hovered element smoothly on scroll
      if (isVisible) {
        const el = document.elementFromPoint(targetX, targetY);
        if (el) {
          const interactive = el.closest('button, a, input, select, textarea, [role="button"], .tech-card, .badge-pill, .cursor-pointer');
          setIsPointer(!!interactive);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.body.classList.remove('spider-cursor-active');
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerenter', handlePointerEnter);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Generate braided spider web strand SVG matching first page animation
  const renderBraidedWeb = () => {
    if (!webData || webData.dist <= 8) return null;
    const { start, end, dist, angleDeg } = webData;
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const nx = -dy / dist;
    const ny = dx / dist;

    const segments = 6;
    let pathStr1 = `M ${start.x} ${start.y}`;
    let pathStr2 = `M ${start.x} ${start.y}`;

    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      const px = start.x + dx * t;
      const py = start.y + dy * t;
      const wave = Math.sin(t * Math.PI * 4) * 4;
      pathStr1 += ` L ${px + nx * wave} ${py + ny * wave}`;
      pathStr2 += ` L ${px - nx * wave} ${py - ny * wave}`;
    }

    return (
      <svg
        ref={webSvgRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[99998] overflow-visible"
      >
        {/* Glowing Red Outer Energy Fiber */}
        <line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke="#FF1744"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.6"
          style={{ filter: 'drop-shadow(0 0 8px #FF1744)' }}
        />

        {/* High-Tensile Braided White Web Fibers */}
        <path
          d={pathStr1}
          stroke="#FFFFFF"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.95"
          style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.9))' }}
        />
        <path
          d={pathStr2}
          stroke="#00E5FF"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Anchor point flared fan head at click point */}
        <g transform={`translate(${end.x}, ${end.y}) rotate(${angleDeg - 90})`}>
          <circle cx="0" cy="0" r="4" fill="#FF1744" style={{ filter: 'drop-shadow(0 0 6px #FF1744)' }} />
          <line x1="0" y1="0" x2="-12" y2="-18" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="0" y1="0" x2="12" y2="-18" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      </svg>
    );
  };

  return (
    <>
      {/* Dynamic Interactive Spider Web Pull Strands */}
      {renderBraidedWeb()}

      {/* Spider-Man Emblem Logo Cursor Element (Arrow completely removed) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[999999] will-change-transform"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          opacity: 0,
        }}
      >
        <div
          className={`relative transition-transform duration-150 ease-out -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
            isDown ? 'scale-[0.85]' : isPointer ? 'scale-[1.28]' : 'scale-100'
          }`}
        >
          {/* Glowing Spider-Sense Reticle Pulse (Expands on Hover) */}
          <div
            className={`absolute rounded-full pointer-events-none transition-all duration-300 ${
              isPointer
                ? 'w-12 h-12 bg-[#FF1744]/25 border border-[#FF1744] shadow-[0_0_20px_#FF1744] animate-pulse'
                : 'w-8 h-8 bg-transparent border border-sky-400/20 opacity-0'
            }`}
          />

          {/* Spider-Man Emblem Logo Cursor */}
          <div className="relative flex items-center justify-center select-none">
            <img
              src="/Spider-Man-Emblem.png"
              alt="Spider-Man Cursor"
              width={32}
              height={32}
              className={`w-8 h-8 object-contain transition-all duration-200 ${
                isPointer
                  ? 'drop-shadow-[0_0_16px_rgba(255,23,68,1)]'
                  : 'drop-shadow-[0_0_9px_rgba(255,23,68,0.85)]'
              }`}
              draggable={false}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SpiderArrowCursor;
