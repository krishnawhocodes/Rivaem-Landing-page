/**
 * The drawn panel sets.
 *
 * Each lot gets the story it actually has, and the shape of the board is part
 * of the argument: the hero and Lot 01 are lines, because a garment and an
 * order both run one way; Lot 03 is a loop, because a group that draws, makes
 * and sells its own labels ends where it started and goes round again. Three
 * identical rows of four would have been the table the page is trying not to
 * be.
 *
 * Nothing here is invented. Lot 01's four beats are the four stops already
 * printed on its own rails -- catalogue, order, pick, payout -- so the drawing
 * and the diagram under it say the same thing.
 */

export type Panel = {
  key: string;
  caption: string;
  /** drawn with a straight edge rather than by hand */
  ruled?: boolean;
  art: React.ReactNode;
};

/* ---------------------------------------------------------------- the hero */

export const HERO_BOARD: Panel[] = [
  {
    key: "sketch",
    caption: "somebody sketches it",
    art: (
      <>
        <ellipse cx="60" cy="21" rx="7.5" ry="9.5" pathLength={1} />
        <path d="M60 31 Q59.4 35 60 38.5" pathLength={1} />
        <path d="M43.5 41 Q60 36.4 76.5 40.6" pathLength={1} />
        <path d="M43.5 41 Q46 60 47.6 77" pathLength={1} />
        <path d="M76.5 40.6 Q74.6 59 72.4 77" pathLength={1} />
        <path d="M47.6 77 Q60 80.4 72.4 77" pathLength={1} />
        <path d="M47.6 77 Q42.6 99 39 121" pathLength={1} />
        <path d="M72.4 77 Q77.8 99 81.4 121" pathLength={1} />
        <path d="M39 121 Q60 128.4 81.4 121" pathLength={1} />
        <path d="M51.6 123.4 Q50.4 139 49.8 153" pathLength={1} />
        <path d="M68.6 123 Q69.6 139 70.4 153" pathLength={1} />
        <path d="M44 42 Q39.4 58 35.6 73.4" pathLength={1} />
        <path d="M76.2 41.6 Q81.4 57.6 84.8 73" pathLength={1} />
        <path d="M31 104 Q34.6 110.6 37.4 115" opacity="0.55" pathLength={1} />
        <path d="M86 102 Q83.4 109 80.6 114.6" opacity="0.55" pathLength={1} />
      </>
    ),
  },
  {
    key: "pattern",
    caption: "the pattern is cut",
    ruled: true,
    art: (
      <>
        <path d="M34 48 Q43 37 56 34 L73 41 Q79 56 76.5 69 L82 127 L34 127 Z" pathLength={1} />
        <path d="M40 52 Q47 43.5 57 41 L69 46.5 Q73.5 58 71 70 L75.5 121 L40 121 Z" strokeDasharray="4 3.5" opacity="0.55" pathLength={1} />
        <path d="M55 78 L55 112" pathLength={1} />
        <path d="M51.5 82 L55 77 L58.5 82" pathLength={1} />
        <path d="M51.5 108 L55 113 L58.5 108" pathLength={1} />
        <path d="M78.5 92 L84 92" pathLength={1} />
        <path d="M52 127 L52 132.5" pathLength={1} />
        <path d="M64 127 L64 132.5" pathLength={1} />
      </>
    ),
  },
  {
    key: "made",
    caption: "the factory makes it",
    ruled: true,
    art: (
      <>
        <path d="M30 57 L44 42 L50 42 Q60 51.5 70 42 L76 42 L90 57 L84 73 L77.5 68 L78.5 113 L41.5 113 L43 68 L36 73 Z" pathLength={1} />
        <path d="M50 42 Q60 51.5 70 42" pathLength={1} />
        <path d="M43 68 L36 73" opacity="0.5" pathLength={1} />
        <path d="M77.5 68 L84 73" opacity="0.5" pathLength={1} />
        <path d="M44.5 106.5 L75.5 106.5" strokeDasharray="3.5 3" pathLength={1} />
        <path d="M30 126 L90 126" opacity="0.55" pathLength={1} />
        <path d="M30 122.5 L30 129.5" opacity="0.55" pathLength={1} />
        <path d="M90 122.5 L90 129.5" opacity="0.55" pathLength={1} />
      </>
    ),
  },
  {
    key: "worn",
    caption: "somebody wears it",
    art: (
      <>
        <ellipse cx="60" cy="24" rx="9" ry="10" pathLength={1} />
        <path d="M44.6 50 Q52 43.4 60 46.6 Q68 43.2 75.6 49.6 L80.4 64 L74.4 62 Q75.4 92 74 106 Q60 110.4 46 106 Q44.8 92 45.8 62 L39.6 63.6 Z" pathLength={1} />
        <path d="M52 44.6 Q60 52 68.4 44.2" pathLength={1} />
        <path d="M40.6 64.4 Q37.4 78 36 90.6" pathLength={1} />
        <path d="M79.4 64.6 Q82.8 78 84.4 90.4" pathLength={1} />
        <path d="M51.6 109 Q50.4 128 50 144" pathLength={1} />
        <path d="M68.4 108.6 Q69.8 128 70.2 144" pathLength={1} />
        <path d="M34 150 Q60 154.6 86 150" opacity="0.55" pathLength={1} />
      </>
    ),
  },
];

/* ------------------------------------------------- Lot 01, the transaction */

export const TECH_BOARD: Panel[] = [
  {
    key: "catalogue",
    caption: "the catalogue goes up",
    ruled: true,
    art: (
      <>
        {/* three listings, the middle one standing proud: a catalogue, not a
            grid -- the page already has enough grids */}
        <path d="M14 56 L44 56 L44 96 L14 96 Z" pathLength={1} />
        <path d="M21 69 L25 64 L27.5 66.5 L30.5 64 L37 69 L35 73 L33 71.5 L33 84 L25 84 L25 71.5 L23 73 Z" pathLength={1} />
        <path d="M20 90 L32 90" opacity="0.5" pathLength={1} />
        <path d="M45 46 L75 46 L75 86 L45 86 Z" pathLength={1} />
        <path d="M52 59 L56 54 L58.5 56.5 L61.5 54 L68 59 L66 63 L64 61.5 L64 74 L56 74 L56 61.5 L54 63 Z" pathLength={1} />
        <path d="M51 80 L63 80" opacity="0.5" pathLength={1} />
        <path d="M76 56 L106 56 L106 96 L76 96 Z" pathLength={1} />
        <path d="M83 69 L87 64 L89.5 66.5 L92.5 64 L99 69 L97 73 L95 71.5 L95 84 L87 84 L87 71.5 L85 73 Z" pathLength={1} />
        <path d="M82 90 L94 90" opacity="0.5" pathLength={1} />
      </>
    ),
  },
  {
    key: "order",
    caption: "an order comes in",
    ruled: true,
    art: (
      <>
        {/* a docket, torn off at the foot the way a real one is */}
        <path d="M38 26 L82 26 L82 120 L78 127 L74 120 L70 127 L66 120 L62 127 L58 120 L54 127 L50 120 L46 127 L42 120 L38 127 Z" pathLength={1} />
        <path d="M46 42 L74 42" opacity="0.55" pathLength={1} />
        <path d="M46 52 L74 52" opacity="0.55" pathLength={1} />
        <path d="M46 62 L66 62" opacity="0.55" pathLength={1} />
        <path d="M47 86 L54 78 L60 82 L66 78 L73 86 L69 91 L66.5 89 L66.5 110 L53.5 110 L53.5 89 L51 91 Z" pathLength={1} />
      </>
    ),
  },
  {
    key: "pick",
    caption: "the item is picked",
    art: (
      <>
        {/* lifted off the rail, with the two marks that say it just moved */}
        <path d="M60 22 L60 31" pathLength={1} />
        <path d="M38 44 L60 31 L82 44" pathLength={1} />
        <path d="M38 44 L82 44" pathLength={1} />
        <path d="M34 50 L46 43 Q60 51.5 74 43 L86 50 L81.5 62 L77 59 L77 112 L43 112 L43 59 L38.5 62 Z" pathLength={1} />
        <path d="M22 34 Q26.6 29.4 30.4 26.6" opacity="0.5" pathLength={1} />
        <path d="M98 34 Q93.4 29.4 89.6 26.6" opacity="0.5" pathLength={1} />
      </>
    ),
  },
  {
    key: "payout",
    caption: "the seller is paid",
    ruled: true,
    art: (
      <>
        {/* a statement with a ruled-off total, and the arrow pointing back to
            whoever listed it. No rising curve: this page does not have a
            number to make a claim with. */}
        <path d="M34 48 L86 48 L86 118 L34 118 Z" pathLength={1} />
        <path d="M42 64 L70 64" opacity="0.55" pathLength={1} />
        <path d="M42 76 L78 76" opacity="0.55" pathLength={1} />
        <path d="M42 94 L78 94" pathLength={1} />
        <path d="M42 100 L78 100" pathLength={1} />
        <path d="M30 83 L14 83" pathLength={1} />
        <path d="M20 77.5 L13.5 83 L20 88.5" pathLength={1} />
      </>
    ),
  },
];

/* ------------------------------------------------------- Lot 03, the cycle */

export const BRAND_BOARD: Panel[] = [
  {
    key: "drawn",
    caption: "the label draws it",
    art: (
      <>
        {/* pinned up on the wall, because this is the bit nobody outsources */}
        <path d="M28 30 L92 30 L92 128 L28 128 Z" pathLength={1} />
        <ellipse cx="41" cy="39" rx="3.4" ry="3.4" pathLength={1} />
        <ellipse cx="79" cy="39" rx="3.4" ry="3.4" pathLength={1} />
        <ellipse cx="60" cy="58" rx="6.4" ry="8" pathLength={1} />
        <path d="M49.6 73 Q60 69 70.4 72.6" pathLength={1} />
        <path d="M49.6 73 Q51.6 85 52.6 95" pathLength={1} />
        <path d="M70.4 72.6 Q68.8 85 67.6 95" pathLength={1} />
        <path d="M52.6 95 Q47.6 108 44.6 118" pathLength={1} />
        <path d="M67.6 95 Q72.8 108 75.6 118" pathLength={1} />
        <path d="M44.6 118 Q60 122.6 75.6 118" pathLength={1} />
      </>
    ),
  },
  {
    key: "cut",
    caption: "Lot 02 cuts the run",
    ruled: true,
    art: (
      <>
        {/* folded and stacked: a run, not a sample */}
        <path d="M32 54 L88 54 L88 74 L32 74 Z" pathLength={1} />
        <path d="M52 54 Q60 61 68 54" pathLength={1} />
        <path d="M32 78 L88 78 L88 98 L32 98 Z" pathLength={1} />
        <path d="M52 78 Q60 85 68 78" opacity="0.55" pathLength={1} />
        <path d="M32 102 L88 102 L88 122 L32 122 Z" pathLength={1} />
        <path d="M52 102 Q60 109 68 102" opacity="0.55" pathLength={1} />
        <path d="M32 44 L88 44" opacity="0.5" pathLength={1} />
        <path d="M32 40.5 L32 47.5" opacity="0.5" pathLength={1} />
        <path d="M88 40.5 L88 47.5" opacity="0.5" pathLength={1} />
      </>
    ),
  },
  {
    key: "sold",
    caption: "Lot 01 sells it",
    ruled: true,
    art: (
      <>
        <path d="M30 32 L90 32 L90 130 L30 130 Z" pathLength={1} />
        <path d="M42 62 L52 50 L57 54 L63 50 L68 54 L78 62 L73 70 L69 67 L69 100 L51 100 L51 67 L47 70 Z" pathLength={1} />
        <path d="M52 50 Q60 57 68 50" pathLength={1} />
        <path d="M40 112 L80 112 L80 122 L40 122 Z" pathLength={1} />
      </>
    ),
  },
];
