import Words from "@/components/Words";

type Lot = {
  no: string;
  name: string;
  band: string;
  contents: string;
  destination: string;
  href: string;
  /** the lot's own colour, and what reads on it once the row floods */
  tint: string;
  on: string;
};

export default function Manifest({ lots }: { lots: Lot[] }) {
  return (
    <section id="vision" className="section" data-scroll-moment data-stage>
      <div className="strap" aria-hidden="true" />
      <div className="wrap manifest-wrap">
        <div className="lot-head lot-head--flush">
          <h2 className="t-h2">
            <Words text="One group, three lots" />
          </h2>
          <p className="t-body" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            Most fashion companies rent the layers they do not own. Rivaem runs
            all three: the software a seller trades on, the factory that cuts
            and sews the garment, and the brands that put both to work. One
            consignment, sealed in three lots.
          </p>
        </div>

        <div className="manifest-head" aria-hidden="true">
          <span className="t-mark">Lot</span>
          <span className="t-mark">Group</span>
          <span className="t-mark">Contents</span>
          <span className="t-mark">Destination</span>
          <span className="t-mark" />
        </div>

        <div className="manifest-rows">
          {/* The one authored moment: the straps binding the manifest draw
              down its column rules and crimp at the foot as it comes in. */}
          <div className="manifest-rules" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          {lots.map((lot) => (
            <a
              className="manifest-row"
              href={lot.href}
              key={lot.no}
              data-reveal
              style={
                {
                  "--i": 2 + Number(lot.no),
                  "--lot": lot.tint,
                  "--on": lot.on,
                } as React.CSSProperties
              }
            >
              <span className="manifest-no">
                Lot {lot.no}
                <span className={`manifest-chip ${lot.band}`} />
              </span>
              <span className="manifest-name">{lot.name}</span>
              <span className="manifest-contents">{lot.contents}</span>
              <span className="manifest-destination">{lot.destination}</span>
              <span className="act-text manifest-go">Open</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
