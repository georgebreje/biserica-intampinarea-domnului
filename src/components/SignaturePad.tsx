"use client";
import { useEffect, useRef, type PointerEvent } from "react";

const width = 900;
const height = 300;

/** Suprafață de semnat cu degetul, stiloul sau mouse-ul; întoarce un PNG transparent. */
export default function SignaturePad({
  onChange,
}: {
  onChange: (png: string) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const ink = useRef<[number, number][]>([]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.lineWidth = 5;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = ctx.fillStyle = "#0000bf";
  }, []);

  function point(e: PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));
    return [
      clamp(((e.clientX - box.left) / box.width) * width, width),
      clamp(((e.clientY - box.top) / box.height) * height, height),
    ] as const;
  }
  function start(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = point(e);
    ink.current.push([x, y]);
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y);
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current || !e.isPrimary) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = point(e);
    ink.current.push([x, y]);
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  function end(e: PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    drawing.current = false;
    // Se păstrează doar zona desenată, ca semnătura să fie lizibilă în PDF.
    const limit = (axis: 0 | 1, max: number) => {
      const values = ink.current.map((p) => p[axis]);
      const from = Math.max(
        0,
        Math.floor(values.reduce((a, b) => Math.min(a, b))) - 6,
      );
      return [
        from,
        Math.min(max, Math.ceil(values.reduce((a, b) => Math.max(a, b))) + 6) -
          from,
      ];
    };
    const [x, w] = limit(0, width);
    const [y, h] = limit(1, height);
    const crop = document.createElement("canvas");
    crop.width = Math.max(1, w);
    crop.height = Math.max(1, h);
    crop.getContext("2d")!.drawImage(e.currentTarget, x, y, w, h, 0, 0, w, h);
    onChange(crop.toDataURL("image/png"));
  }
  return (
    <div className="signature-pad">
      <canvas
        ref={canvas}
        width={width}
        height={height}
        role="img"
        aria-label="Zonă pentru semnătură. Se desenează cu degetul, stiloul sau mouse-ul."
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
      <button
        type="button"
        className="secondary compact"
        onClick={() => {
          canvas.current?.getContext("2d")?.clearRect(0, 0, width, height);
          ink.current = [];
          onChange("");
        }}
      >
        Șterge semnătura
      </button>
    </div>
  );
}
