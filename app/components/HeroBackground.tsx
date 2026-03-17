"use client";

import { useEffect, useRef } from "react";

// DFW-area airports: real geographic offsets from DFW (32.8998°N 97.0403°W)
// dx = dLon * cos(33°) * S  — positive = east
// dy = -dLat * S            — positive = south (canvas Y increases downward)
// S = 1.8 spreads airports across the radar rings naturally
const BLIPS = [
  { dx: 0, dy: 0, label: "DFW" }, // DFW International  — center
  { dx: 0.28, dy: 0.09, label: "DAL" }, // Dallas Love Field  — east, slightly south
  { dx: -0.42, dy: -0.16, label: "AFW" }, // Alliance           — northwest
  { dx: -0.49, dy: 0.14, label: "FTW" }, // Meacham/Fort Worth — west, slightly south
  { dx: 0.31, dy: -0.12, label: "ADS" }, // Addison            — northeast
  { dx: -0.01, dy: 0.36, label: "GPM" }, // Grand Prairie      — due south
  { dx: -0.4, dy: 0.6, label: "FWS" }, // Fort Worth Spinks  — southwest
];

// Ease in-out cubic
function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const startTime = performance.now();
    const ZOOM_PERIOD = 18000; // ms per zoom cycle

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const now = performance.now();
      const elapsed = (now - startTime) / 1000;

      // Zoom: ease in to 2x over ZOOM_PERIOD, then reset
      const tRaw = ((now - startTime) % ZOOM_PERIOD) / ZOOM_PERIOD;
      // Spend 70% zooming in, 30% holding/resetting
      const tZoom =
        tRaw < 0.7 ? easeInOut(tRaw / 0.7) : easeInOut(1 - (tRaw - 0.7) / 0.3);
      const zoom = 1 + tZoom * 1.1;

      // Radar center — right half of canvas, vertically centered
      const cx = W * 0.62;
      const cy = H * 0.5;

      // Base ring radius relative to canvas height
      const baseRadius = H * 0.38;

      ctx.clearRect(0, 0, W, H);

      // ── Zoomed transform ────────────────────────────────────────────────
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -cy);

      // Grid lines (lat/lon style)
      ctx.strokeStyle = "rgba(16, 185, 129, 0.05)";
      ctx.lineWidth = 1;
      const gridPx = 48;
      const gx0 = cx % gridPx;
      const gy0 = cy % gridPx;
      for (let x = gx0 - gridPx; x < W + gridPx; x += gridPx) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = gy0 - gridPx; y < H + gridPx; y += gridPx) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Range rings
      const ringCount = 5;
      for (let i = 1; i <= ringCount; i++) {
        const r = (baseRadius / ringCount) * i;
        const alpha = 0.18 - (i / ringCount) * 0.12;
        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Cardinal tick marks on outermost ring
      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const inner = baseRadius - (i % 9 === 0 ? 10 : 5);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(
          cx + Math.cos(a) * baseRadius,
          cy + Math.sin(a) * baseRadius,
        );
        ctx.stroke();
      }

      // ── Radar sweep ─────────────────────────────────────────────────────
      const sweepAngle = (elapsed * 1.1) % (Math.PI * 2);

      // Phosphor trail — draw fanning lines with decreasing opacity
      const trailSteps = 72;
      for (let i = 0; i < trailSteps; i++) {
        const angle = sweepAngle - (i / trailSteps) * (Math.PI * 0.65);
        const alpha = (1 - i / trailSteps) * 0.18;
        ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(angle) * baseRadius,
          cy + Math.sin(angle) * baseRadius,
        );
        ctx.stroke();
      }

      // Leading edge — bright arm
      ctx.strokeStyle = "rgba(16, 185, 129, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "rgba(16, 185, 129, 0.6)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(sweepAngle) * baseRadius,
        cy + Math.sin(sweepAngle) * baseRadius,
      );
      ctx.stroke();
      ctx.shadowBlur = 0;

      // ── Blips ────────────────────────────────────────────────────────────
      const scale = H * 0.38; // blip offsets are fractions of this
      BLIPS.forEach(({ dx, dy, label }) => {
        const bx = cx + dx * scale;
        const by = cy + dy * scale;

        // Angle of blip from center
        const blipAngle =
          ((Math.atan2(by - cy, bx - cx) % (Math.PI * 2)) + Math.PI * 2) %
          (Math.PI * 2);
        const sw = ((sweepAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        let diff = sw - blipAngle;
        if (diff < 0) diff += Math.PI * 2;

        const fadeRange = (Math.PI * 2) / 3;
        if (diff > fadeRange) return;

        const alpha = (1 - diff / fadeRange) * 0.95;

        // Glow halo
        const grd = ctx.createRadialGradient(bx, by, 0, bx, by, 14);
        grd.addColorStop(0, `rgba(16, 185, 129, ${alpha * 0.35})`);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(bx, by, 14, 0, Math.PI * 2);
        ctx.fill();

        // Blip dot
        ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
        ctx.shadowColor = `rgba(16, 185, 129, ${alpha})`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.75})`;
        ctx.font = "10px monospace";
        ctx.fillText(label, bx + 7, by - 4);
      });

      ctx.restore(); // end zoom transform

      // ── HUD overlays (not zoomed) ────────────────────────────────────────

      // Crosshair at center
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 8]);
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy);
      ctx.lineTo(cx + 28, cy);
      ctx.moveTo(cx, cy - 28);
      ctx.lineTo(cx, cy + 28);
      ctx.stroke();
      ctx.setLineDash([]);

      // Center dot
      ctx.fillStyle = "rgba(16, 185, 129, 0.9)";
      ctx.shadowColor = "rgba(16, 185, 129, 0.6)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Acquisition box — locks onto DFW center
      const boxSize = Math.max(20, 44 - tZoom * 16); // shrinks as we zoom in
      const bAlpha = 0.4 + tZoom * 0.3;
      ctx.strokeStyle = `rgba(16, 185, 129, ${bAlpha})`;
      ctx.lineWidth = 1;
      const corners = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ] as const;
      const cornerLen = 8;
      corners.forEach(([sx, sy]) => {
        const ox = cx + sx * boxSize;
        const oy = cy + sy * boxSize;
        ctx.beginPath();
        ctx.moveTo(ox, oy + sy * -cornerLen);
        ctx.lineTo(ox, oy);
        ctx.lineTo(ox + sx * -cornerLen, oy);
        ctx.stroke();
      });

      // TGT ACQ label
      if (tZoom > 0.5) {
        const labelAlpha = Math.min(1, (tZoom - 0.5) * 2);
        ctx.fillStyle = `rgba(16, 185, 129, ${labelAlpha * 0.7})`;
        ctx.font = "9px monospace";
        ctx.fillText("TGT ACQ", cx + boxSize + 4, cy - boxSize + 4);
      }

      // Zoom readout
      ctx.fillStyle = "rgba(16, 185, 129, 0.4)";
      ctx.font = "9px monospace";
      ctx.fillText(
        `ZOOM ×${zoom.toFixed(2)}`,
        cx - baseRadius,
        cy + baseRadius + 16,
      );

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}
