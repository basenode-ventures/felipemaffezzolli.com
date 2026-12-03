"use client";

import { useEffect, useRef } from "react";
import styles from "./node-field.module.css";

const POINTS = 1400;
const NODE_EVERY = 20; // roughly 1 in N points is a constellation node
const LINK_CHORD = 0.5; // max node distance on the unit sphere to draw a link
const STARS = 240;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

type Vec = [number, number, number];

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function lattice(): Vec[] {
  return Array.from({ length: POINTS }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / POINTS;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(i * GOLDEN) * r, y, Math.sin(i * GOLDEN) * r];
  });
}

/**
 * Hash the index so nodes scatter. Regular steps (or golden-ratio hashing)
 * line up with the lattice and pick a single spiral or meridian.
 */
function isNode(i: number): boolean {
  const h = Math.sin(i * 12.9898) * 43758.5453;
  return h - Math.floor(h) < 1 / NODE_EVERY;
}

function links(points: Vec[]): [number, number][] {
  const nodes = points.map((_, i) => i).filter(isNode);
  const pairs: [number, number][] = [];
  for (const a of nodes) {
    for (const b of nodes) {
      if (b <= a) continue;
      const [ax, ay, az] = points[a];
      const [bx, by, bz] = points[b];
      if (Math.hypot(ax - bx, ay - by, az - bz) < LINK_CHORD) pairs.push([a, b]);
    }
  }
  return pairs;
}

export function NodeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const surface = canvas;
    const g = ctx;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    const points = lattice();
    const pairs = links(points);
    const stars = Array.from({ length: STARS }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: Math.random() < 0.08 ? 1.4 : 0.8,
      a: 0.15 + Math.random() * 0.45,
      depth: 0.02 + Math.random() * 0.08,
    }));
    // Projected screen positions, reused every frame.
    const sx = new Float32Array(POINTS);
    const sy = new Float32Array(POINTS);
    const lit = new Float32Array(POINTS);
    const front = new Uint8Array(POINTS);

    // Light starts upper-left; it drifts toward the cursor.
    const target = { x: -0.55, y: -0.6 };
    const light = { ...target };
    let width = 0;
    let height = 0;
    let frame = 0;
    let start = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      surface.width = Math.floor(width * dpr);
      surface.height = Math.floor(height * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(performance.now());
    }

    function draw(now: number) {
      const t = (now - start) / 1000;
      const fade = reduced ? 1 : Math.min(1, t / 2.4) ** 2;
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - height);
      const progress = reduced ? 0 : Math.min(1, window.scrollY / scrollMax);
      const narrow = width < 760;

      // The sphere grows as you read: more known, more surface touching the unknown.
      const grow = 1 + 1.5 * progress * progress;
      const radius = (narrow ? width * 0.56 : Math.min(width * 0.3, height * 0.42)) * grow;
      const cx = narrow ? width * 0.62 : width * 0.66;
      const cy = (narrow ? height * 0.34 : height * 0.48) + progress * height * 0.12;
      const presence = fade * (1 - 0.5 * progress);

      light.x += (target.x - light.x) * 0.035;
      light.y += (target.y - light.y) * 0.035;
      const ll = Math.hypot(light.x, light.y, 1.2);
      const lx = light.x / ll;
      const ly = light.y / ll;
      const lz = 1.2 / ll;

      const yaw = reduced ? 0.6 : t * 0.04;
      const pitch = -0.38;
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      g.clearRect(0, 0, width, height);
      g.fillStyle = "#eeebe5";

      for (const star of stars) {
        const y = (((star.y * height - window.scrollY * star.depth) % height) + height) % height;
        g.globalAlpha = star.a * fade;
        g.fillRect(star.x * width, y, star.s, star.s);
      }

      // Atmosphere, nudged toward the light, then the dark disc occludes stars behind it.
      const gx = cx + lx * radius * 0.06;
      const gy = cy + ly * radius * 0.06;
      const halo = g.createRadialGradient(gx, gy, radius * 0.92, gx, gy, radius * 1.32);
      halo.addColorStop(0, "rgba(200, 212, 224, 0.11)");
      halo.addColorStop(1, "rgba(200, 212, 224, 0)");
      g.globalAlpha = presence;
      g.fillStyle = halo;
      g.fillRect(0, 0, width, height);

      g.globalAlpha = 1;
      g.fillStyle = "#000";
      g.beginPath();
      g.arc(cx, cy, radius, 0, Math.PI * 2);
      g.fill();

      for (let i = 0; i < POINTS; i += 1) {
        const [x, y, z] = points[i];
        const x1 = x * cyaw - z * syaw;
        const z1 = x * syaw + z * cyaw;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        sx[i] = cx + x1 * radius;
        sy[i] = cy + y2 * radius;
        front[i] = z2 > 0 ? 1 : 0;
        lit[i] = Math.max(0, x1 * lx + y2 * ly + z2 * lz);
      }

      g.fillStyle = "#eeebe5";
      for (let i = 0; i < POINTS; i += 1) {
        const node = isNode(i);
        const a = front[i] ? 0.03 + 0.95 * lit[i] ** 1.8 : 0.025;
        const s = front[i] ? (node ? 1.8 : 0.7) + lit[i] * 0.9 : 0.6;
        g.globalAlpha = a * presence;
        g.fillRect(sx[i] - s / 2, sy[i] - s / 2, s, s);
      }

      g.strokeStyle = "#eeebe5";
      g.lineWidth = 0.6;
      for (const [a, b] of pairs) {
        if (!front[a] || !front[b]) continue;
        g.globalAlpha = (0.06 + 0.5 * Math.min(lit[a], lit[b])) * presence;
        g.beginPath();
        g.moveTo(sx[a], sy[a]);
        g.lineTo(sx[b], sy[b]);
        g.stroke();
      }
      g.globalAlpha = 1;
    }

    function tick(now: number) {
      draw(now);
      frame = window.requestAnimationFrame(tick);
    }

    function onMove(event: PointerEvent) {
      target.x = (event.clientX / width) * 2 - 1;
      target.y = (event.clientY / height) * 2 - 1;
    }

    function onMotionChange() {
      reduced = motionQuery.matches;
      window.cancelAnimationFrame(frame);
      if (reduced) {
        draw(performance.now());
        return;
      }
      start = performance.now() - 2400; // already faded in
      frame = window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);
    if (reduced) draw(performance.now());
    else frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
