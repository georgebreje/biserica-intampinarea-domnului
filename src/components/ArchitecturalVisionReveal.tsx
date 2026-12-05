"use client";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { assets, caption } from "../content/site";
export default function ArchitecturalVisionReveal() {
  const [split, setSplit] = useState(50);
  return (
    <figure className="comparison">
      <noscript>
        <style>
          {".comparison input,.comparison .seam i,.vision .hint{display:none}"}
        </style>
      </noscript>
      <div
        className="compare-frame"
        style={{ "--split": split + "%" } as CSSProperties}
      >
        <Image
          src={assets.concept}
          alt="Viziune artistică a bisericii și a clopotniței"
          width={1672}
          height={941}
          sizes="(min-width: 900px) 65vw, 100vw"
        />
        <Image
          className="sketch"
          src={assets.sketch}
          alt="Schiță artistică a aceleiași compoziții"
          fill
          sizes="(min-width: 900px) 65vw, 100vw"
        />
        <span className="seam" aria-hidden="true">
          <i>
            <ChevronsLeftRight />
          </i>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Compară schița conceptuală cu viziunea bisericii"
          aria-valuetext={split + "% schiță conceptuală"}
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
      <div className="compare-labels">
        <span>Schiță conceptuală</span>
        <span>Viziunea noastră</span>
      </div>
      <figcaption>
        Schiță artistică derivată din ilustrația conceptuală. {caption}
      </figcaption>
    </figure>
  );
}
