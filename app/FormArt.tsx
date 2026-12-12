"use client";
import { useEffect, useRef } from "react";
import { Vector3, TorusKnotGeometry } from "three";
export default function FormArt() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const n = 540,
      m = 144;
    const shape = new TorusKnotGeometry(1, 0.395, n, m, 2, 3);
    shape.rotateX(0.36);
    shape.rotateY(-0.26);
    shape.rotateZ(0.4);
    const p = shape.attributes.position;
    const points = Array.from({ length: p.count }, (_, i) =>
      new Vector3().fromBufferAttribute(p, i),
    );
    const rows = Array.from({ length: n }, (_, i) => i).sort(
      (a, b) => points[a * (m + 1)].z - points[b * (m + 1)].z,
    );
    const X = (v: Vector3) => 750 + v.x * 370,
      Y = (v: Vector3) => 750 - v.y * 370;
    for (const i of rows) {
      const a = i * (m + 1);
      for (let j = 0; j < m; j++) {
        let k = a + j,
          l = k + m + 1;
        const u = points[k],
          v = points[l],
          w = points[l + 1],
          q = points[k + 1];
        const normal = shape.attributes.normal.getZ(k);
        if (normal < -0.08) continue;
        const phase = (j / m) * 6.283 + (i / n) * 12.566;
        const light =
          (0.54 + 0.32 * Math.cos(phase * 2) + 0.14 * Math.cos(phase * 5)) *
          (0.78 + 0.24 * u.z);
        const edge = Math.pow(1 - Math.abs(normal), 3);
        const b = Math.min(1, light + 0.28 * edge);
        ctx.beginPath();
        ctx.moveTo(X(u), Y(u));
        ctx.lineTo(X(v), Y(v));
        ctx.lineTo(X(w), Y(w));
        ctx.lineTo(X(q), Y(q));
        ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle =
          "rgb(" +
          (8 + b * b * 87) +
          "," +
          (6 + b * b * 69) +
          "," +
          (30 + b * 201) +
          ")";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(X(u), Y(u));
        ctx.lineTo(X(v), Y(v));
        ctx.strokeStyle =
          "rgba(" +
          (130 + 125 * b) +
          "," +
          (105 + 150 * b) +
          ",255," +
          (0.16 + 0.84 * b) +
          ")";
        ctx.lineWidth = j % 4 === 0 ? 2.9 : 1.25;
        ctx.stroke();
      }
    }
    shape.dispose();
  }, []);
  return <canvas ref={ref} width="1500" height="1500" aria-hidden />;
}
