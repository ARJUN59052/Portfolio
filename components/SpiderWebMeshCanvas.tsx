import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  isRed: boolean;
}

/**
 * SpiderWebMeshCanvas
 * Signature Scientific Spider Web Mesh Animation.
 * Extends the interactive Spider-Man web physics across all pages.
 * - Dynamic web nodes drifting organically
 * - Elastic glowing web filaments shooting from cursor to nodes
 * - Tension tightening on mouse down
 * - 100% silent (no audio / clicking sound)
 * - Non-blocking pointer-events-none
 */
const SpiderWebMeshCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; isDown: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
    isDown: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    setupCanvas();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const nodeCount = Math.min(Math.floor((width * height) / 18000), 50);
    const nodes: Node[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      nodes.push({
        x,
        y,
        baseX: x,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        isRed: Math.random() < 0.28,
      });
    }

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handlePointerDown = () => {
      mouseRef.current.isDown = true;
    };

    const handlePointerUp = () => {
      mouseRef.current.isDown = false;
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.isDown = false;
    };

    const handleResize = () => {
      setupCanvas();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isMouseActive = mouseRef.current.active;
      const isMouseDown = mouseRef.current.isDown;

      // Update nodes physics & mouse elasticity
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Elastic return to base position
        const dxBase = node.baseX - node.x;
        const dyBase = node.baseY - node.y;
        node.vx += dxBase * 0.002;
        node.vy += dyBase * 0.002;

        // Damping
        node.vx *= 0.96;
        node.vy *= 0.96;

        node.x += node.vx;
        node.y += node.vy;

        // Mouse repelling / web stretch reaction
        if (isMouseActive) {
          const dxMouse = node.x - mx;
          const dyMouse = node.y - my;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
          const maxDist = isMouseDown ? 260 : 170;

          if (distMouse < maxDist && distMouse > 2) {
            const force = (1 - distMouse / maxDist) * (isMouseDown ? 0.85 : 0.45);
            node.vx += (dxMouse / distMouse) * force * 1.8;
            node.vy += (dyMouse / distMouse) * force * 1.8;

            // Draw elastic web strand shooting from cursor to node
            ctx.beginPath();
            ctx.moveTo(mx, my);
            
            // Curved dynamic web strand
            const midX = (mx + node.x) / 2 + (Math.sin(node.x * 0.05) * 3);
            const midY = (my + node.y) / 2 + (Math.cos(node.y * 0.05) * 3);
            ctx.quadraticCurveTo(midX, midY, node.x, node.y);

            const alpha = (1 - distMouse / maxDist) * (isMouseDown ? 0.92 : 0.65);
            ctx.strokeStyle = node.isRed || isMouseDown ? `rgba(12, 90, 68, ${alpha})` : `rgba(82, 121, 111, ${alpha})`;
            ctx.lineWidth = isMouseDown ? 1.8 : 1.1;
            ctx.stroke();

            // Web anchor knot at node point
            ctx.beginPath();
            ctx.arc(node.x, node.y, isMouseDown ? 4.5 : 3, 0, Math.PI * 2);
            ctx.fillStyle = node.isRed || isMouseDown ? '#0C5A44' : '#52796F';
            ctx.shadowColor = node.isRed || isMouseDown ? '#0C5A44' : '#52796F';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // Inter-node web connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = n1.isRed || n2.isRed ? `rgba(12, 90, 68, ${alpha})` : `rgba(82, 121, 111, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[18] overflow-hidden select-none"
    />
  );
};

export default SpiderWebMeshCanvas;
