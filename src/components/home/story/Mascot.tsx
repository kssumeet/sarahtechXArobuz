/**
 * "Dot", the story's hero: a brand that starts as a dot and grows a face.
 * Drawn in a 1000×1000 space centred on (500, 500). Parts carry data attributes
 * so chapters can assemble it piece by piece; eyes blink and pupils follow the pointer.
 */
export function MascotParts({ id = "m", body = "#2a45e8" }: { id?: string; body?: string }) {
  return (
    <g data-mascot={id}>
      {/* brand pattern squiggle */}
      <path data-m-squiggle d="M215 170 q 30 -40 60 0 t 60 0 t 60 0 t 60 0" pathLength={1} strokeDasharray="1" fill="none" stroke="#0b1530" strokeWidth="16" strokeLinecap="round" />
      {/* quarter disc */}
      <path data-m-quarter d="M650 170 a 170 170 0 0 1 170 170 L 650 340 Z" fill="#2bd9a8" />
      {/* body */}
      <circle data-m-body cx="500" cy="480" r="270" fill={body} />
      {/* face */}
      <g data-m-face>
        <g data-eye>
          <g data-blink>
            <ellipse cx="420" cy="430" rx="50" ry="62" fill="#ffffff" />
            <circle data-pupil cx="428" cy="440" r="24" fill="#0b1530" />
          </g>
        </g>
        <g data-eye>
          <g data-blink>
            <ellipse cx="580" cy="430" rx="50" ry="62" fill="#ffffff" />
            <circle data-pupil cx="588" cy="440" r="24" fill="#0b1530" />
          </g>
        </g>
        <path data-m-smile d="M430 550 Q 500 615 570 550" pathLength={1} strokeDasharray="1" fill="none" stroke="#ffffff" strokeWidth="18" strokeLinecap="round" />
      </g>
      {/* type block */}
      <g data-m-square>
        <rect x="200" y="590" width="230" height="230" rx="34" fill="#ffb547" transform="rotate(-10 315 705)" />
        <text x="315" y="745" textAnchor="middle" transform="rotate(-10 315 705)" className="font-display" fontSize="120" fontWeight="800" fill="#0b1530" letterSpacing="-6">
          Aa
        </text>
      </g>
      {/* spark */}
      <path data-m-star d="M790 640 C796 690 810 704 860 710 C810 716 796 730 790 780 C784 730 770 716 720 710 C770 704 784 690 790 640Z" fill="#0b1530" />
      {/* swatches */}
      {["#2a45e8", "#2bd9a8", "#ffb547", "#0b1530"].map((c, i) => (
        <circle key={c} data-m-swatch cx={560 + i * 72} cy="880" r="28" fill={c} stroke="#ffffff" strokeWidth="6" />
      ))}
    </g>
  );
}

/** Standalone mascot SVG. */
export function Mascot({ className = "", id, body }: { className?: string; id?: string; body?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden className={`overflow-visible ${className}`}>
      <MascotParts id={id} body={body} />
    </svg>
  );
}
