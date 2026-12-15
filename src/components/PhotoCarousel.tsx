"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type Photo = { src: string; alt: string };

export default function PhotoCarousel({
  photos,
  label,
}: {
  photos: Photo[];
  label: string;
}) {
  const rail = useRef<HTMLDivElement>(null),
    [index, setIndex] = useState(0),
    last = photos.length - 1;
  function go(i: number) {
    const el = rail.current;
    if (el)
      el.scrollTo({
        left: el.clientWidth * Math.max(0, Math.min(last, i)),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  const slides = photos.map((p) => (
    <Image
      key={p.src}
      src={p.src}
      alt={p.alt}
      width={640}
      height={800}
      sizes="(min-width: 650px) 300px, 90vw"
    />
  ));
  if (photos.length < 2) return <div className="gallery photos">{slides}</div>;
  return (
    <div
      className="gallery"
      role="region"
      aria-roledescription="carusel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          go(index + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div
        className="photos"
        tabIndex={0}
        ref={rail}
        onScroll={(e) =>
          setIndex(
            Math.round(
              e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
            ),
          )
        }
      >
        {slides}
      </div>
      <div className="quote-nav">
        <button
          disabled={index === 0}
          aria-label="Fotografia anterioară"
          onClick={() => go(index - 1)}
        >
          <ArrowLeft />
        </button>
        {photos.map((p, i) => (
          <button
            className="dot"
            key={p.src}
            aria-label={"Fotografia " + (i + 1) + " din " + photos.length}
            aria-pressed={i === index}
            onClick={() => go(i)}
          />
        ))}
        <button
          disabled={index === last}
          aria-label="Fotografia următoare"
          onClick={() => go(index + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
