"use client";

import { useEffect, useRef } from "react";
import styles from "./node-field.module.css";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const NODE_COUNT = 48;
const LINK_DIST = 140;

export function NodeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const surface = canvas;
    const graphic = ctx;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    const pointer = { x: -9999, y: -9999 };
    let nodes: Node[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    function seed() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.4,
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      surface.width = Math.floor(width * dpr);
      surface.height = Math.floor(height * dpr);
      surface.style.width = `${width}px`;
      surface.style.height = `${height}px`;
      graphic.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(true);
    }

    function draw(staticPass = false) {
      graphic.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > LINK_DIST) continue;
          const alpha = (1 - dist / LINK_DIST) * 0.18;
          graphic.strokeStyle = `rgba(236, 232, 225, ${alpha})`;
          graphic.lineWidth = 1;
          graphic.beginPath();
          graphic.moveTo(a.x, a.y);
          graphic.lineTo(b.x, b.y);
          graphic.stroke();
        }
      }

      for (const node of nodes) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const dist = Math.hypot(dx, dy);
        const glow = dist < 180 ? (1 - dist / 180) * 0.45 : 0;
        graphic.fillStyle = `rgba(236, 232, 225, ${0.28 + glow})`;
        graphic.beginPath();
        graphic.arc(node.x, node.y, node.r + glow * 1.5, 0, Math.PI * 2);
        graphic.fill();
      }

      if (!staticPass && !reduced) {
        for (const node of nodes) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 0.1) {
            node.vx += (dx / dist) * 0.012;
            node.vy += (dy / dist) * 0.012;
          }

          node.x += node.vx;
          node.y += node.vy;
          node.vx *= 0.992;
          node.vy *= 0.992;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }
      }
    }

    function tick() {
      draw();
      frame = window.requestAnimationFrame(tick);
    }

    function onMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (reduced) draw(true);
    }

    function onLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
      if (reduced) draw(true);
    }

    function onMotionChange() {
      reduced = motionQuery.matches;
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (reduced) {
        draw(true);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    motionQuery.addEventListener("change", onMotionChange);
    if (!reduced) frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      aria-hidden="true"
    />
  );
}
