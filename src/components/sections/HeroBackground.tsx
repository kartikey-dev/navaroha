"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface HeroBackgroundProps {
  pointer: { x: number; y: number; active: boolean };
  pulseTrigger: { x: number; y: number; id: number } | null;
}

const NODE_COLORS = [
  "rgba(6, 182, 212, 0.75)",   // Cyan
  "rgba(59, 130, 246, 0.75)",  // Astra Blue
  "rgba(139, 92, 246, 0.75)",  // Violet
];

/**
 * Interactive HTML5 Canvas network representing connected digital systems,
 * cloud architecture, and AI workflows. Respects prefers-reduced-motion.
 */
export function HeroBackground({ pointer, pulseTrigger }: HeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef(pointer);
  const pulsesRef = useRef<PulseRing[]>([]);
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    pointerRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    if (!pulseTrigger || prefersReduced) return;
    pulsesRef.current.push({
      x: pulseTrigger.x,
      y: pulseTrigger.y,
      radius: 8,
      alpha: 0.45,
    });
  }, [pulseTrigger, prefersReduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    const initNodes = (w: number, h: number) => {
      const count = Math.min(48, Math.max(22, Math.floor((w * h) / 28000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 137.5) % w) + (Math.random() * 40 - 20),
        y: ((i * 89.3) % h) + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: 2 + (i % 3) * 0.9,
        color: NODE_COLORS[i % NODE_COLORS.length],
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;
      const maxDist = 145;
      const pointerDist = 190;

      // Update positions if animating
      if (animate) {
        for (const node of nodes) {
          if (ptr.active) {
            const dx = ptr.x - node.x;
            const dy = ptr.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist < pointerDist && dist > 10) {
              node.vx += (dx / dist) * 0.015;
              node.vy += (dy / dist) * 0.015;
            }
          }

          node.vx *= 0.992;
          node.vy *= 0.992;
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }
      }

      // Draw connections between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw interactive pointer filaments
      if (ptr.active && animate) {
        for (const node of nodes) {
          const dx = ptr.x - node.x;
          const dy = ptr.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerDist) {
            const alpha = (1 - dist / pointerDist) * 0.45;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(ptr.x, ptr.y);
            ctx.lineTo(node.x, node.y);
            ctx.stroke();
          }
        }
      }

      // Draw click pulse rings
      if (animate && pulsesRef.current.length > 0) {
        pulsesRef.current = pulsesRef.current.filter((p) => p.alpha > 0.01);
        for (const pulse of pulsesRef.current) {
          ctx.strokeStyle = `rgba(6, 182, 212, ${pulse.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
          ctx.stroke();
          pulse.radius += 3.5;
          pulse.alpha *= 0.94;
        }
      }

      // Draw nodes
      for (const node of nodes) {
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReduced) return;
      drawFrame(true);
      animationId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReduced) {
          window.cancelAnimationFrame(animationId);
          animationId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden && isVisible && !prefersReduced) {
        window.cancelAnimationFrame(animationId);
        animationId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    if (!prefersReduced) {
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      observer.disconnect();
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
