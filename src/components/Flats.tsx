/**
 * Garment technical flats.
 *
 * This company has no product photography yet, and inventing it would be a lie
 * about what has been made. So the page shows the other true picture of a
 * garment business: the flat, the line drawing a factory actually cuts from.
 * Every path carries pathLength="1", so each one draws itself on at the same
 * rate whatever its real length, and the whole set can be stroked in from one
 * stylesheet with no measuring.
 */

type FlatName = "tee" | "hoodie" | "trouser" | "kurta" | "jacket" | "cap";

const ART: Record<FlatName, { box: string; d: string[] }> = {
  tee: {
    box: "0 0 200 214",
    d: [
      "M78,16 C83,33 90,41 100,41 C110,41 117,33 122,16 L150,25 L188,54 L163,90 L148,79 L148,204 L52,204 L52,79 L37,90 L12,54 L50,25 Z",
      "M78,16 C84,28 91,34 100,34 C109,34 116,28 122,16",
      "M37,90 L52,66 M163,90 L148,66",
      "M52,79 L52,63 M148,79 L148,63",
      "M52,193 L148,193",
    ],
  },
  hoodie: {
    box: "0 0 200 228",
    d: [
      "M74,34 L44,46 L10,78 L36,114 L54,100 L54,218 L146,218 L146,100 L164,114 L190,78 L156,46 L126,34",
      "M74,34 C72,6 84,-4 100,-4 C116,-4 128,6 126,34",
      "M84,28 C88,42 93,49 100,49 C107,49 112,42 116,28",
      "M68,138 L132,138 L136,176 L64,176 Z",
      "M68,138 L82,160 M132,138 L118,160",
      "M90,49 L90,76 M110,49 L110,76",
      "M54,206 L146,206",
    ],
  },
  trouser: {
    box: "0 0 200 250",
    d: [
      "M52,14 L148,14 L152,116 L140,240 L108,240 L100,138 L92,240 L60,240 L48,116 Z",
      "M52,38 L148,38",
      "M100,38 L100,96",
      "M60,228 L92,228 M108,228 L140,228",
      "M56,48 L76,62 M144,48 L124,62",
    ],
  },
  kurta: {
    box: "0 0 200 244",
    d: [
      "M80,14 L52,24 L18,52 L40,88 L56,77 L56,234 L144,234 L144,77 L160,88 L182,52 L148,24 L120,14",
      "M80,14 C85,30 91,37 100,37 C109,37 115,30 120,14",
      "M100,37 L100,104",
      "M56,194 L56,234 M144,194 L144,234",
      "M40,88 L56,66 M160,88 L144,66",
    ],
  },
  jacket: {
    box: "0 0 200 222",
    d: [
      "M76,18 L46,30 L12,62 L38,98 L54,85 L54,212 L146,212 L146,85 L162,98 L188,62 L154,30 L124,18 Z",
      "M76,18 L98,54 L94,212",
      "M124,18 L102,54 L106,212",
      "M76,18 L100,40 L124,18",
      "M62,134 L88,134 M112,134 L138,134",
      "M54,200 L146,200",
    ],
  },
  cap: {
    box: "0 0 200 156",
    d: [
      "M26,104 C26,48 60,22 100,22 C140,22 174,48 174,104 L26,104 Z",
      "M20,104 L182,104 C182,130 150,142 118,142 L20,120 Z",
      "M100,22 L100,104",
      "M62,30 C74,52 78,78 78,104 M138,30 C126,52 122,78 122,104",
      "M100,16 L100,24",
    ],
  },
};

export default function Flat({
  name,
  className,
  style,
  show,
}: {
  name: FlatName;
  className?: string;
  style?: React.CSSProperties;
  /** draw only the first n paths: the same garment part-built */
  show?: number;
}) {
  const art = ART[name];
  const paths = show ? art.d.slice(0, show) : art.d;
  return (
    <svg
      className={`flat ${className ?? ""}`}
      viewBox={art.box}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ "--p": i } as React.CSSProperties} />
      ))}
    </svg>
  );
}

export type { FlatName };
