import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ShieldAlert, RotateCcw } from 'lucide-react';

interface VenomSymbioteWaveProps {
  isBreached?: boolean;
  onToggleBreach?: () => void;
}

interface GlassShard {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  opacity: number;
  path: string;
}

const VenomSymbioteWave: React.FC<VenomSymbioteWaveProps> = ({
  isBreached: externalBreached,
  onToggleBreach,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tubeRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  // Internal breached state or controlled by prop
  const [internalBreached, setInternalBreached] = useState<boolean>(false);
  const isBreached = externalBreached !== undefined ? externalBreached : internalBreached;

  const [shards, setShards] = useState<GlassShard[]>([]);
  const [crackPoints, setCrackPoints] = useState<Array<{ x: number; y: number; path: string }>>([]);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [shatterPulse, setShatterPulse] = useState<boolean>(false);

  // Synthesize realistic glass shattering sound & bass roar using Web Audio API
  const playGlassShatterAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // 1. Sharp high-frequency noise burst for glass impact crack
      const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.35), ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.05));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.value = 2800;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.8, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.35);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start();

      // 2. Resonant high glass chime splinters
      [2200, 3100, 4300, 5600, 6800].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 400, ctx.currentTime + idx * 0.015);
        gain.gain.setValueAtTime(0.25, ctx.currentTime + idx * 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7 + idx * 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.015);
        osc.stop(ctx.currentTime + 0.8 + idx * 0.08);
      });

      // 3. Heavy symbiote visceral bass rumble
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(140, ctx.currentTime);
      sub.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.9);
      subGain.gain.setValueAtTime(0.65, ctx.currentTime);
      subGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);
      sub.connect(subGain);
      subGain.connect(ctx.destination);
      sub.start();
      sub.stop(ctx.currentTime + 0.95);
    } catch {
      // Audio optional
    }
  };

  const playResealAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {}
  };

  // Trigger glass shatter ONLY when clicking directly INSIDE the tube
  const handleTubeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation(); // Stop propagation to parent wrappers
    if (isBreached) return; // Already broken

    playGlassShatterAudio();
    setShatterPulse(true);
    setTimeout(() => setShatterPulse(false), 350);

    const rect = tubeRef.current?.getBoundingClientRect() || { left: 0, top: 0, width: 800 };
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Generate radiating fracture crack lines originating from exact click point
    const newCracks: Array<{ x: number; y: number; path: string }> = [];
    const crackCount = 14;
    for (let i = 0; i < crackCount; i++) {
      const angle = (i / crackCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const len = Math.random() * 90 + 50;
      const x1 = clickX + Math.cos(angle) * (len * 0.4);
      const y1 = clickY + Math.sin(angle) * (len * 0.4);
      const x2 = clickX + Math.cos(angle + (Math.random() - 0.5) * 0.6) * len;
      const y2 = clickY + Math.sin(angle + (Math.random() - 0.5) * 0.6) * len;
      newCracks.push({
        x: clickX,
        y: clickY,
        path: `M ${clickX} ${clickY} L ${x1} ${y1} L ${x2} ${y2}`,
      });
    }
    setCrackPoints(newCracks);

    // Generate flying glass shards
    const newShards: GlassShard[] = [];
    for (let i = 0; i < 35; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 3;
      newShards.push({
        id: i,
        x: clickX + (Math.random() - 0.5) * 40,
        y: clickY + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 20,
        size: Math.random() * 18 + 8,
        opacity: 0.95,
        path: `0,0 ${Math.random() * 15 + 5},${Math.random() * 10 - 5} ${Math.random() * 10},${Math.random() * 20 + 5}`,
      });
    }
    setShards(newShards);

    // Trigger breach & activate portfolio-wide dark mode
    if (onToggleBreach) {
      onToggleBreach();
    } else {
      setInternalBreached(true);
    }
  };

  const handleRestoreContainment = (e: React.MouseEvent) => {
    e.stopPropagation();
    playResealAudio();
    setShards([]);
    setCrackPoints([]);
    if (onToggleBreach) {
      onToggleBreach();
    } else {
      setInternalBreached(false);
    }
  };

  // Glass shards flying physics animation
  useEffect(() => {
    if (shards.length === 0) return;
    let frameId: number;

    const animateShards = () => {
      setShards((prev) =>
        prev
          .map((s) => ({
            ...s,
            x: s.x + s.vx,
            y: s.y + s.vy,
            vy: s.vy + 0.35,
            rot: s.rot + s.vRot,
            opacity: s.opacity - 0.016,
          }))
          .filter((s) => s.opacity > 0.05 && s.y < 350)
      );
      frameId = requestAnimationFrame(animateShards);
    };

    frameId = requestAnimationFrame(animateShards);
    return () => cancelAnimationFrame(frameId);
  }, [shards.length]);

  // Symbiote Physics Canvas Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas || !tubeRef.current) return;
      const rect = tubeRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (!tubeRef.current) return;
      const rect = tubeRef.current.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const tube = tubeRef.current;
    if (tube) {
      tube.addEventListener('mousemove', handleMouseMove);
      tube.addEventListener('mouseleave', handleMouseLeave);
    }

    interface SpineBranch {
      relX: number;
      side: 'up' | 'down' | 'both';
      length: number;
      baseWidth: number;
      speed: number;
      phase: number;
      segmentCount: number;
    }

    const branchCount = 32;
    const branches: SpineBranch[] = [];

    for (let i = 0; i < branchCount; i++) {
      branches.push({
        relX: (i + 0.5) / branchCount + (Math.random() - 0.5) * 0.02,
        side: i % 3 === 0 ? 'up' : i % 3 === 1 ? 'down' : 'both',
        length: Math.random() * 40 + 25,
        baseWidth: Math.random() * 10 + 6,
        speed: Math.random() * 1.3 + 0.7,
        phase: Math.random() * Math.PI * 2,
        segmentCount: 12,
      });
    }

    let time = 0;
    let linearScrollX = 0;

    const render = () => {
      time += 0.022;
      linearScrollX = (linearScrollX + 1.4) % width;

      ctx.clearRect(0, 0, width, height);
      const centerY = height / 2;
      const mouse = mouseRef.current;

      // 1. Central Symbiote Spine Trunk
      const trunkPointsCount = 75;
      const trunkJoints: Array<{ x: number; y: number; width: number }> = [];

      for (let i = 0; i <= trunkPointsCount; i++) {
        const x = (i / trunkPointsCount) * width;
        const pulse = Math.sin(time * 2.2 + (x / width) * 14) * (isBreached ? 8 : 4);
        const microRipple = Math.cos(time * 3 + (x / width) * 20) * (isBreached ? 4 : 2);
        const trunkY = centerY + microRipple;
        const trunkWidth = (isBreached ? 34 : 26) + pulse;
        trunkJoints.push({ x, y: trunkY, width: trunkWidth });
      }

      // Draw Main Solid Central Trunk
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(trunkJoints[0].x, trunkJoints[0].y);
      for (let i = 1; i < trunkJoints.length; i++) {
        ctx.lineTo(trunkJoints[i].x, trunkJoints[i].y);
      }
      ctx.strokeStyle = '#05070B';
      ctx.lineWidth = isBreached ? 36 : 28;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Deep Inner Shadow for 3D Volume
      ctx.beginPath();
      ctx.moveTo(trunkJoints[0].x, trunkJoints[0].y + 2);
      for (let i = 1; i < trunkJoints.length; i++) {
        ctx.lineTo(trunkJoints[i].x, trunkJoints[i].y + 2);
      }
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = isBreached ? 28 : 22;
      ctx.stroke();

      // Specular Wet Reflection Highlight
      ctx.beginPath();
      ctx.moveTo(trunkJoints[0].x, trunkJoints[0].y - 6);
      for (let i = 1; i < trunkJoints.length; i++) {
        ctx.lineTo(trunkJoints[i].x, trunkJoints[i].y - 6);
      }
      ctx.strokeStyle = isBreached ? 'rgba(56, 189, 248, 0.85)' : 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Secondary fine glint line
      ctx.beginPath();
      ctx.moveTo(trunkJoints[0].x, trunkJoints[0].y - 9);
      for (let i = 1; i < trunkJoints.length; i++) {
        ctx.lineTo(trunkJoints[i].x, trunkJoints[i].y - 9);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // 2. Render Tendrils (Bursting out when breached!)
      branches.forEach((b) => {
        const currentX = (b.relX * width + linearScrollX) % width;
        const trunkMatch = trunkJoints[Math.floor((currentX / width) * trunkPointsCount)] || {
          x: currentX,
          y: centerY,
          width: b.baseWidth,
        };

        const angles: number[] = [];
        if (b.side === 'up' || b.side === 'both') angles.push(-Math.PI / 2);
        if (b.side === 'down' || b.side === 'both') angles.push(Math.PI / 2);

        angles.forEach((baseAngle) => {
          const joints: Array<{ x: number; y: number; width: number }> = [{ x: currentX, y: trunkMatch.y, width: b.baseWidth }];
          let currX = currentX;
          let currY = trunkMatch.y;
          let currAngle = baseAngle;
          // When breached, tendrils grow 2.4x longer and writhe aggressively!
          const actualLength = b.length * (isBreached ? 2.4 : 1.0);
          const segLen = actualLength / b.segmentCount;

          for (let s = 1; s <= b.segmentCount; s++) {
            const segRatio = s / b.segmentCount;
            const segWidth = Math.max(0.3, b.baseWidth * Math.pow(1 - segRatio, 1.2) * (isBreached ? 1.4 : 1.0));

            const organicWave =
              Math.sin(time * b.speed * (isBreached ? 2.2 : 1.0) + b.phase + s * 0.45) * 0.32 +
              Math.cos(time * b.speed * 1.5 + s * 0.6) * 0.18;

            currAngle += organicWave;

            // Mouse latching
            if (mouse.active) {
              const dx = mouse.x - currX;
              const dy = mouse.y - currY;
              const dist = Math.hypot(dx, dy);
              const maxDist = isBreached ? 280 : 160;
              if (dist < maxDist && dist > 2) {
                const pull = Math.pow(1 - dist / maxDist, 2) * (isBreached ? 0.7 : 0.4) * segRatio;
                const targetAngle = Math.atan2(dy, dx);
                const diff = Math.atan2(Math.sin(targetAngle - currAngle), Math.cos(targetAngle - currAngle));
                currAngle += diff * pull;
              }
            }

            currX += Math.cos(currAngle) * segLen;
            currY += Math.sin(currAngle) * segLen;
            joints.push({ x: currX, y: currY, width: segWidth });
          }

          // Draw Sharp Polygon Path
          ctx.save();
          const leftPts: Array<{ x: number; y: number }> = [];
          const rightPts: Array<{ x: number; y: number }> = [];

          for (let i = 0; i < joints.length; i++) {
            const p = joints[i];
            const nextP = joints[Math.min(joints.length - 1, i + 1)];
            const angle = Math.atan2(nextP.y - p.y, nextP.x - p.x);
            const normal = angle + Math.PI / 2;
            const r = p.width / 2;

            leftPts.push({
              x: p.x + Math.cos(normal) * r,
              y: p.y + Math.sin(normal) * r,
            });
            rightPts.push({
              x: p.x - Math.cos(normal) * r,
              y: p.y - Math.sin(normal) * r,
            });
          }

          // Sharp Tapered Tendril Body (Black symbiote)
          ctx.fillStyle = isBreached ? '#04060A' : '#0C5A44';
          ctx.beginPath();
          ctx.moveTo(leftPts[0].x, leftPts[0].y);
          for (let i = 1; i < leftPts.length; i++) {
            ctx.lineTo(leftPts[i].x, leftPts[i].y);
          }
          const tip = joints[joints.length - 1];
          ctx.lineTo(tip.x, tip.y);

          for (let i = rightPts.length - 1; i >= 0; i--) {
            ctx.lineTo(rightPts[i].x, rightPts[i].y);
          }
          ctx.closePath();
          ctx.fill();

          // Highlight edge
          ctx.strokeStyle = isBreached ? 'rgba(56, 189, 248, 0.75)' : 'rgba(255, 255, 255, 0.75)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(leftPts[0].x, leftPts[0].y);
          for (let i = 1; i < leftPts.length - 1; i += 2) {
            ctx.lineTo(leftPts[i].x, leftPts[i].y);
          }
          ctx.stroke();

          // Glint at needle tip
          if (joints.length > 3) {
            const glintPt = joints[Math.floor(joints.length * 0.4)];
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(glintPt.x, glintPt.y, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });
      });

      // 3. When breached: Long wild tentacles lash out to the screen edges
      if (isBreached && mouse.active) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 23, 68, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = '#FF1744';
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.moveTo(mouse.x, centerY);
        ctx.quadraticCurveTo(
          (mouse.x + mouse.x) / 2 + Math.sin(time * 6) * 20,
          (centerY + mouse.y) / 2,
          mouse.x,
          mouse.y
        );
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (tube) {
        tube.removeEventListener('mousemove', handleMouseMove);
        tube.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [isBreached]);

  return (
    <div
      ref={containerRef}
      className={`w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-visible py-8 select-none z-30 transition-all duration-500 pointer-events-none ${
        shatterPulse ? 'glass-shatter-pulse' : ''
      }`}
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 relative pointer-events-auto"
      >
        
        {/* ========================================================== */}
        {/* TOP STATUS & DANGER BANNER: "DO NOT CLICK ON THE TUBE"     */}
        {/* ========================================================== */}
        <div className="flex items-center justify-between mb-3 z-40 relative px-2 sm:px-4">
          
          {!isBreached ? (
            /* Intact Warning Label: DO NOT CLICK */
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-900 shadow-sm backdrop-blur-md animate-pulse">
              <AlertTriangle className="w-4 h-4 text-amber-600 animate-bounce" />
              <span className="font-mono text-xs font-black tracking-wider uppercase text-amber-800">
                ⚠️ DANGER: HIGHLY VOLATILE SYMBIOTE // DO NOT CLICK ON THE TUBE!
              </span>
            </div>
          ) : (
            /* Breached Alert & Reseal Button */
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-500 text-red-400 shadow-lg backdrop-blur-md">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-ping" />
              <span className="font-mono text-xs font-black tracking-wider uppercase text-red-300">
                ☣️ CONTAINMENT BREACH! SYMBIOTE ESCAPED // DARK MODE ACTIVE
              </span>
            </div>
          )}

          {/* Right Status Indicator / Reseal Button */}
          <div className="flex items-center gap-2">
            {!isBreached ? (
              <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/80 border border-[#0C5A44]/30 text-[#0C5A44] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>BOROSILICATE GLASS TUBE • 101.3 kPa</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleRestoreContainment}
                className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-transform hover:scale-105 cursor-pointer z-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESTORE CONTAINMENT</span>
              </button>
            )}
          </div>
        </div>

        {/* ========================================================== */}
        {/* THE THICK REINFORCED SCIENTIFIC GLASS CONTAINMENT TUBE     */}
        {/* Click ONLY inside this tube box will break it!             */}
        {/* ========================================================== */}
        <div
          ref={tubeRef}
          onClick={handleTubeClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative w-full h-32 sm:h-36 rounded-3xl transition-all duration-500 overflow-visible flex items-center justify-center pointer-events-auto ${
            !isBreached
              ? 'cursor-pointer border-2 border-slate-400/50 shadow-[0_15px_35px_rgba(0,0,0,0.12),inset_0_2px_15px_rgba(255,255,255,0.7)] bg-gradient-to-b from-white/70 via-cyan-50/20 to-white/60 backdrop-blur-xs hover:border-amber-500/80 hover:shadow-[0_0_25px_rgba(245,158,11,0.35)]'
              : 'cursor-default border-2 border-dashed border-red-500/40 bg-transparent shadow-[0_0_40px_rgba(255,23,68,0.2)]'
          }`}
          title={!isBreached ? '⚠️ CLICK TO SHATTER GLASS TUBE' : undefined}
        >
          {/* 1. Left Metallic Industrial Tube Collar / Pressure Clamp */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-8 sm:w-12 rounded-l-3xl z-30 transition-all flex flex-col justify-between py-2 items-center border-r shadow-md ${
              !isBreached
                ? 'bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 border-slate-500 text-slate-700'
                : 'bg-gradient-to-r from-neutral-800 to-neutral-900 border-red-500/50 text-red-500'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 border border-white shadow-xs" />
            <div className="font-mono text-[8px] font-black uppercase -rotate-90 tracking-widest opacity-70">
              VALVE-01
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 border border-white shadow-xs" />
          </div>

          {/* 2. Right Metallic Industrial Tube Collar / Pressure Clamp */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-8 sm:w-12 rounded-r-3xl z-30 transition-all flex flex-col justify-between py-2 items-center border-l shadow-md ${
              !isBreached
                ? 'bg-gradient-to-l from-slate-400 via-slate-200 to-slate-400 border-slate-500 text-slate-700'
                : 'bg-gradient-to-l from-neutral-800 to-neutral-900 border-red-500/50 text-red-500'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 border border-white shadow-xs" />
            <div className="font-mono text-[8px] font-black uppercase rotate-90 tracking-widest opacity-70">
              VALVE-02
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 border border-white shadow-xs" />
          </div>

          {/* 3. Cylindrical Glass Surface Highlight Streaks (Curved Specular Glare) */}
          {!isBreached && (
            <>
              {/* Upper Primary Specular Highlight Streak */}
              <div className="absolute top-2 left-10 right-10 h-3 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-85 pointer-events-none z-30" />

              {/* Center Cryogenic Level Line */}
              <div className="absolute top-1/2 left-12 right-12 h-[1px] bg-cyan-400/25 pointer-events-none z-30 border-b border-dashed border-cyan-400/40" />

              {/* Lower Specular Highlight Reflection */}
              <div className="absolute bottom-2 left-10 right-10 h-2 rounded-full bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-60 pointer-events-none z-30" />

              {/* Measurement Ticks on Glass */}
              <div className="absolute top-3 left-16 right-16 flex justify-between pointer-events-none z-30 opacity-40">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-[1px] h-2 bg-slate-800" />
                ))}
              </div>
            </>
          )}

          {/* 4. Canvas: The Venom Organism moving inside / erupting outside */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          {/* 5. Radiating Glass Shatter Cracks SVG overlay (Displayed when breached) */}
          {crackPoints.length > 0 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-35 overflow-visible">
              {crackPoints.map((cp, idx) => (
                <path
                  key={idx}
                  d={cp.path}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.9))' }}
                />
              ))}
            </svg>
          )}

          {/* 6. Flying 3D Glass Shards Particles */}
          {shards.map((s) => (
            <div
              key={s.id}
              className="absolute pointer-events-none z-40"
              style={{
                left: s.x,
                top: s.y,
                transform: `rotate(${s.rot}deg)`,
                opacity: s.opacity,
              }}
            >
              <svg width={s.size} height={s.size} viewBox="0 0 25 25">
                <polygon
                  points={s.path}
                  fill="rgba(255, 255, 255, 0.85)"
                  stroke="#38BDF8"
                  strokeWidth="1"
                  style={{ filter: 'drop-shadow(0 0 4px rgba(56, 189, 248, 0.8))' }}
                />
              </svg>
            </div>
          ))}

          {/* 7. Hover Tooltip hint over glass tube */}
          {!isBreached && isHovered && (
            <div className="absolute -bottom-8 px-3.5 py-1 rounded-full bg-red-600 text-white font-mono text-[10px] font-black uppercase tracking-widest shadow-lg animate-bounce pointer-events-none z-50">
              ⚡ CLICK INSIDE TUBE TO BREAK GLASS & RELEASE VENOM!
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default VenomSymbioteWave;
