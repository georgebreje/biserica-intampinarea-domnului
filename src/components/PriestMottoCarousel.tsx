"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export default function PriestMottoCarousel({ mottos }: { mottos: string[] }) {
  const rail = useRef<HTMLDivElement>(null),
    [index, setIndex] = useState(0);
  function go(i: number) {
    const el = rail.current;
    if (el)
      el.scrollTo({
        left: el.clientWidth * Math.max(0, Math.min(mottos.length - 1, i)),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <div
      role="region"
      aria-label="Cuvintele părintelui"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          go(index + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div
        className="quotes"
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
        {mottos.map((m) => (
          <blockquote key={m}>{m}</blockquote>
        ))}
      </div>
      <div className="quote-nav">
        <button
          disabled={index === 0}
          aria-label="Citatul anterior"
          onClick={() => go(index - 1)}
        >
          <ArrowLeft />
        </button>
        {mottos.map((m, i) => (
          <button
            className="dot"
            key={m}
            aria-label={"Citatul " + (i + 1)}
            aria-pressed={i === index}
            onClick={() => go(i)}
          />
        ))}
        <button
          disabled={index === mottos.length - 1}
          aria-label="Citatul următor"
          onClick={() => go(index + 1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
