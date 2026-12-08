/**
 * The four operations of the line, each drawn as what actually happens at it.
 *
 * Every scene runs on the same six-second beat and each stage is delayed one
 * beat-quarter after the one before it (--beat, set per stage), so a glance
 * across the row reads as work moving left to right rather than four loops
 * running at once.
 *
 * Nothing here is an icon: these are the garment's own pieces, cut lines,
 * stitching and carton, in the same line weight as the rest of the page.
 */

export type StageKind = "pattern" | "sample" | "cut" | "pack";

/* the three pieces a simple tee is cut from */
const PIECE_BODY =
  "M48,54 L44,168 L124,168 L120,54 L106,48 C102,60 94,66 84,66 C74,66 66,60 62,48 Z";
const PIECE_SLEEVE = "M134,64 C148,56 164,56 178,64 L186,118 L168,126 L142,126 L126,118 Z";
const PIECE_BAND = "M46,180 L150,180 L150,194 L46,194 Z";

/* the assembled garment, at the scale of the pieces */
const TEE =
  "M70,30 C75,45 82,52 92,52 C102,52 109,45 114,30 L140,39 L176,66 L152,100 L138,90 L138,196 L46,196 L46,90 L32,100 L8,66 L44,39 Z";
const SEAMS = "M46,90 L46,186 M138,90 L138,186 M32,100 L46,78 M152,100 L138,78";

export default function StageArt({ kind }: { kind: StageKind }) {
  return (
    <svg
      className={`sart sart--${kind}`}
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "pattern" && (
        <>
          {/* seam allowance marching round every piece, then the cut line */}
          {[PIECE_BODY, PIECE_SLEEVE, PIECE_BAND].map((d, i) => (
            <g key={i}>
              <path className="allow" d={d} />
              <path className="cut" d={d} pathLength={1} style={{ "--p": i } as React.CSSProperties} />
            </g>
          ))}
          {/* grain line: which way the cloth runs */}
          <path className="grain" d="M84,78 L84,148 M78,86 L84,76 L90,86 M78,140 L84,150 L90,140" />
          {/* notches */}
          <path className="notch" d="M84,168 L84,160 M46,110 L54,110 M122,110 L114,110" />
        </>
      )}

      {kind === "sample" && (
        <>
          <path className="cut" d={TEE} pathLength={1} />
          <path className="stitch" d={SEAMS} />
          <path className="stitch" d="M70,30 C76,41 83,46 92,46 C101,46 108,41 114,30" />
          {/* the first one off the line carries a tag */}
          <g className="tag">
            <path d="M146,112 L146,96 L178,96 L178,124 L146,124 Z" />
            <path d="M154,104 L170,104 M154,112 L166,112" />
            <path className="tag-string" d="M138,96 L146,104" />
          </g>
        </>
      )}

      {kind === "cut" && (
        <>
          <path className="cut" d={TEE} pathLength={1} />
          <path className="stitch" d={SEAMS} />
          {/* the blade runs down the piece, ticking as it goes */}
          <g className="blade">
            <path d="M2,0 L198,0" />
            <path className="blade-tick" d="M24,-7 L24,7 M100,-7 L100,7 M176,-7 L176,7" />
          </g>
        </>
      )}

      {kind === "pack" && (
        <>
          {/* folded, then boxed */}
          <g className="fold">
            <path d="M64,110 L136,110 L136,164 L64,164 Z" />
            {/* the collar, so what is in the carton is plainly the garment */}
            <path d="M90,110 C93,119 96,122 100,122 C104,122 107,119 110,110" />
            <path className="fold-line" d="M64,140 L136,140" />
          </g>
          <path
            className="carton"
            d="M34,74 L166,74 L166,186 L34,186 Z"
            pathLength={1}
          />
          <path className="carton" d="M34,74 L100,38 L166,74 L100,110 Z" pathLength={1} />
          <path className="carton" d="M100,110 L100,186" pathLength={1} />
          {/* the shipping label struck on the side */}
          <g className="label-strike">
            <path d="M48,196 L96,196 L96,214 L48,214 Z" />
            <path d="M56,203 L88,203 M56,209 L80,209" />
          </g>
        </>
      )}
    </svg>
  );
}
