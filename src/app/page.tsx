import Mark from "@/components/Mark";
import Flat from "@/components/Flats";
import Words from "@/components/Words";
import HeroField from "@/components/HeroField";
import Storyboard from "@/components/Storyboard";
import { HERO_BOARD, TECH_BOARD, BRAND_BOARD } from "@/components/boards";
import Line from "@/components/Line";
import Nav from "@/components/Nav";
import Manifest from "@/components/Manifest";
import Journey from "@/components/Journey";
import Footer from "@/components/Footer";

const LOTS = [
  {
    no: "01",
    name: "Technology",
    band: "lot-tech",
    contents: "Drippr, Dripstr",
    destination: "Sellers, brand owners, creators",
    href: "#technology",
    tint: "var(--color-tech)",
    on: "var(--color-ink)",
  },
  {
    no: "02",
    name: "Manufacturing",
    band: "lot-make",
    contents: "House of Rivaem",
    destination: "Brand owners, buyers",
    href: "#manufacturing",
    tint: "var(--color-make)",
    on: "var(--color-ink)",
  },
  {
    no: "03",
    name: "Rivaem Brands",
    band: "lot-brand",
    contents: "DAARCK, Desva",
    destination: "Retail",
    href: "#brands",
    tint: "var(--color-ink)",
    on: "var(--color-field-ink)",
  },
];

/* the same garment, drawn one step further at every stage of the line */
const STAGES = [
  { no: "01", name: "Pattern making", kind: "pattern" as const, tone: "var(--color-field-soft)" },
  { no: "02", name: "Sampling", kind: "sample" as const, tone: "color-mix(in srgb, var(--color-make) 38%, var(--color-field-soft))" },
  { no: "03", name: "Cut and sew", kind: "cut" as const, tone: "color-mix(in srgb, var(--color-make) 72%, var(--color-field-soft))" },
  { no: "04", name: "Finishing and packing", kind: "pack" as const, tone: "var(--color-make)" },
];

/* the group, run past on a strip: every name here is a lot on this page */
const STRIP = ["Drippr", "Dripstr", "House of Rivaem", "DAARCK", "Desva"];

const JOURNAL = [
  {
    tag: "Ecosystem",
    title: "What it means to own every layer",
    href: "/blog/owning-every-layer/",
  },
  {
    tag: "Manufacturing",
    title: "Inside a sampling run at House of Rivaem",
    href: "/blog/inside-a-sampling-run/",
  },
  {
    tag: "Brands",
    title: "How DAARCK sets a drop",
    href: "/blog/how-daarck-sets-a-drop/",
  },
];

const v = (i: number) => ({ "--i": i }) as React.CSSProperties;
const d = (ms: string) => ({ "--d": ms }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <Nav />
      <Journey />
      <main id="main">
        {/* ---------------- The mark is struck ---------------- */}
        <section className="section-hero hero--word" data-enter data-stage>
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="hero-text">
              <HeroField />
              <h1 className="hero-head">
                <span className="t-display enter block" style={d("60ms")}>
                  Rivaem
                </span>
              </h1>
              <p className="hero-sub t-lead enter" style={d("220ms")}>
                One fashion and lifestyle ecosystem, where sellers, brand owners
                and creators flourish together.
              </p>

              <Storyboard panels={HERO_BOARD} />

              <div className="mark-block hero-marks enter" style={d("340ms")}>
                <div className="mark-cell">
                  <span className="t-mark">Consignor</span>
                  <p className="mark-value">Rivaem Technologies Pvt. Ltd.</p>
                </div>
                <div className="mark-cell">
                  <span className="t-mark">Marks &amp; nos.</span>
                  <p className="mark-value tnum">
                    Lot 01 &nbsp;&middot;&nbsp; Lot 02 &nbsp;&middot;&nbsp; Lot 03
                  </p>
                </div>
                <div className="mark-cell">
                  <span className="t-mark">Contents</span>
                  <p className="mark-value">
                    Two software platforms, one garment factory, two retail
                    brands.
                  </p>
                </div>
                <div className="mark-cell">
                  <span className="t-mark">Destination</span>
                  <p className="mark-value">
                    Sellers, brand owners and creators.
                  </p>
                </div>
              </div>

              <div className="hero-actions enter" style={d("440ms")}>
                <a className="act act-plate" href="#vision" data-magnet>
                  Explore the ecosystem
                </a>
                <a className="act act-ghost" href="#contact" data-magnet>
                  Partner with us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- The manifest: one group, three lots ---------------- */}
        <Manifest lots={LOTS} />

        {/* ---------------- Lot 01 - Technology ---------------- */}
        <section id="technology" className="section" data-stage>
          <div className="lot-band lot-tech" />
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="lot-head">
              <h2 className="t-h2">
                <span className="lot-no">Lot 01 /</span>{" "}
                <Words text="Technology" />
              </h2>
              <p className="t-body" data-reveal style={v(1)}>
                The software layer of the group. Where a seller lists a garment,
                takes the order, and gets it out of the door.
              </p>
            </div>

            <Storyboard
              panels={TECH_BOARD}
              trigger="view"
              className="board--tech"
            />

            <div className="loop" data-reveal style={v(2)}>
              <article className="loop-end" id="dripstr">
                <div className="loop-mark">
                  <Mark
                    name="dripstr-rev"
                    ext="webp"
                    widths={[320, 640]}
                    ratio={[640, 57]}
                    alt="Dripstr"
                    sizes="(max-width: 979px) 70vw, 264px"
                  />
                </div>
                <div className="loop-say">
                  <h3 className="t-h3">Dripstr</h3>
                  <p className="t-mark loop-role">Sellers and brand owners</p>
                  <p className="loop-copy">
                    Onboarding, catalogue, orders and fulfilment, in one place.
                  </p>
                  <span className="t-mark slot">Platform not yet live</span>
                </div>
              </article>

              <div className="loop-rails">
                <div className="rail">
                  <span className="rail-dir">Listed out to the market &rarr;</span>
                  <div className="rail-line">
                    <span className="rail-car" aria-hidden="true" />
                    <span className="rail-stop">Catalogue</span>
                    <span className="rail-stop">Stock</span>
                    <span className="rail-stop">Price</span>
                  </div>
                </div>
                <span className="rail-mid">One catalogue, one set of orders</span>

                <div className="rail rail--back">
                  <span className="rail-dir">&larr; Ordered back down the line</span>
                  <div className="rail-line">
                    <span className="rail-car" aria-hidden="true" />
                    <span className="rail-stop">Order</span>
                    <span className="rail-stop">Pick</span>
                    <span className="rail-stop">Payout</span>
                  </div>
                </div>
              </div>

              <article className="loop-end" id="drippr">
                <div className="loop-mark">
                  <Mark
                    name="drippr"
                    ext="avif"
                    widths={[124, 249]}
                    ratio={[249, 121]}
                    alt="Drippr"
                    sizes="(max-width: 979px) 180px, 220px"
                  />
                </div>
                <div className="loop-say">
                  <h3 className="t-h3">Drippr</h3>
                  <p className="t-mark loop-role">Buyers</p>
                  <p className="loop-copy">
                    The marketplace and storefront. One catalogue, one set of
                    orders, whoever is selling.
                  </p>
                  <span className="t-mark slot">Storefront not yet live</span>
                </div>
              </article>
            </div>

            <p className="loop-note" data-reveal style={v(3)}>
              Both ends are ours, so a seller never reconciles two systems to
              find out what sold.
            </p>
          </div>
        </section>

        {/* ---------------- Lot 02 - Manufacturing ---------------- */}
        <section
          id="manufacturing"
          className="section section-field on-field"
          data-stage
          data-dark
        >
          <div className="lot-band lot-make" />
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="lot-head">
              <h2 className="t-h2">
                <span className="lot-no">Lot 02 /</span>{" "}
                <Words text="Manufacturing" />
              </h2>
              <p className="t-body t-body--field" data-reveal style={v(1)}>
                House of Rivaem is the group&rsquo;s garment manufacturing and
                product development unit. It is where a drawing becomes a
                sample, and a sample becomes a run.
              </p>
            </div>

            <div data-reveal style={v(2)}>
              <Line stages={STAGES} />
            </div>

            <div className="house" data-reveal style={v(3)}>
              <div className="house-mark">
                <Mark
                  name="house-of-rivaem"
                  ext="webp"
                  widths={[440, 880]}
                  ratio={[880, 380]}
                  alt="House of Rivaem"
                  sizes="(max-width: 700px) 78vw, 380px"
                />
              </div>
              <a className="act act-plate" href="/house-of-rivaem/" data-magnet>
                Open House of Rivaem
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- Lot 03 - Rivaem Brands ---------------- */}
        <section id="brands" className="section" data-stage>
          <div className="lot-band lot-brand" />
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="lot-head">
              <h2 className="t-h2">
                <span className="lot-no">Lot 03 /</span>{" "}
                <Words text="Rivaem Brands" />
              </h2>
              <p className="t-body" data-reveal style={v(1)}>
                The group&rsquo;s own labels. They are made in Lot 02 and sold
                through Lot 01, which is the whole argument for running all
                three.
              </p>
            </div>

            <Storyboard
              panels={BRAND_BOARD}
              loop
              trigger="view"
              className="board--brand"
            />

            <div className="labels" data-reveal style={v(2)}>
              <article className="label label--dark" id="daarck">
                <Flat
                  name="hoodie"
                  className="label-flat"
                  style={{ "--rz": "8deg" } as React.CSSProperties}
                />
                <div className="label-mark">
                  <Mark
                    name="daarck"
                    ext="webp"
                    widths={[360, 720]}
                    ratio={[720, 506]}
                    alt="DAARCK"
                    sizes="(max-width: 859px) 72vw, 330px"
                  />
                </div>
                <div className="label-foot">
                  <h3 className="t-h3">DAARCK</h3>
                  <p className="brand-line">Streetwear</p>
                  <span className="t-mark slot">Storefront not yet live</span>
                </div>
              </article>

              <article className="label label--light" id="desva">
                <Flat
                  name="kurta"
                  className="label-flat"
                  style={{ "--rz": "-7deg" } as React.CSSProperties}
                />
                <div className="label-mark">
                  <Mark
                    name="desva"
                    ext="webp"
                    widths={[360, 720]}
                    ratio={[720, 485]}
                    alt="Desva"
                    sizes="(max-width: 859px) 72vw, 330px"
                  />
                </div>
                <div className="label-foot">
                  <h3 className="t-h3">Desva</h3>
                  <p className="brand-line">Ethnic wear</p>
                  <span className="t-mark slot">Storefront not yet live</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------------- The statement ---------------- */}
        <section className="section section-say" data-stage data-dark>
          <div className="strap" aria-hidden="true" />
          <Flat
            name="trouser"
            className="sect-flat"
            style={{ "--x": "86%", "--y": "-10%", "--w": "28rem", "--o": 0.14, "--tone": "var(--color-field-ink)", "--drift": "-0.1", "--rz": "6deg" } as React.CSSProperties}
          />
          <div className="wrap">
            <p className="say">
              <Words text="Made in" />{" "}
              <span className="say-hi">
                <Words text="Lot 02." from={2} />
              </span>
              <br />
              <Words text="Sold through" from={3} />{" "}
              <span className="say-hi">
                <Words text="Lot 01." from={5} />
              </span>
            </p>
            <p className="say-sub" data-reveal style={v(2)}>
              The factory and the storefront belong to the same company, so a
              label made here does not have to rent either one.
            </p>
          </div>
        </section>

        {/* ---------------- The group runs past ---------------- */}
        <div className="strip" aria-hidden="true" data-dark>
          <div className="strip-track">
            {[0, 1].map((pass) =>
              STRIP.map((name) => (
                <span className="strip-cell" key={pass + "-" + name}>
                  {name}
                </span>
              )),
            )}
          </div>
        </div>

        {/* ---------------- Journal ---------------- */}
        <section id="journal" className="section" data-stage>
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="journal-head">
              <h2 className="t-h2">
                <Words text="Journal" />
              </h2>
              <a className="act-text" href="/blog/" data-reveal style={v(1)}>
                All entries
              </a>
            </div>
            <p className="t-body journal-lead" data-reveal style={v(1)}>
              Notes from inside the group: how the software, the factory and the
              brands get built, and what we learn from running all three at
              once.
            </p>
            <div className="jrows">
              {JOURNAL.map((e, i) => (
                <a
                  className="jrow"
                  href={e.href}
                  key={e.href}
                  data-reveal
                  style={v(2 + i)}
                >
                  <span className="t-mark jrow-tag">{e.tag}</span>
                  <h3 className="jrow-title">{e.title}</h3>
                  <span className="act-text jrow-go">Read</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- The close: sealed and addressed ---------------- */}
        <section
          id="contact"
          className="section section-close on-field"
          data-stage
          data-dark
        >
          <div className="strap" aria-hidden="true" />
          <div className="wrap">
            <div className="seal">
              <div className="seal-head">
                <h2 className="t-h2">
                  <Words text="Work with Rivaem" />
                </h2>
                <p className="t-body t-body--field" data-reveal style={v(1)}>
                  Sell on Drippr, or make a label with House of Rivaem. Tell us
                  which lot you need and we will take it from there.
                </p>
                <a
                  className="act act-plate"
                  href="mailto:hello@rivaem.example"
                  data-magnet
                  data-reveal
                  style={v(2)}
                >
                  Partner with us
                </a>
              </div>

              <div className="mark-block seal-marks">
                <div className="mark-cell" data-reveal style={v(2)}>
                  <span className="t-mark">Consignor</span>
                  <p className="mark-value">Rivaem Technologies Pvt. Ltd.</p>
                </div>
                <div className="mark-cell" data-reveal style={v(3)}>
                  <span className="t-mark">Marks &amp; nos.</span>
                  <p className="mark-value tnum">
                    Lot 01 &nbsp;&middot;&nbsp; Lot 02 &nbsp;&middot;&nbsp; Lot 03
                  </p>
                </div>
                <div className="mark-cell" data-reveal style={v(4)}>
                  <span className="t-mark">Enquiries</span>
                  <p className="mark-value">hello@rivaem.example</p>
                </div>
                <div className="mark-cell" data-reveal style={v(5)}>
                  <span className="t-mark">Destination</span>
                  <p className="mark-value">
                    Sellers, brand owners and creators.
                  </p>
                </div>
              </div>

              {/* the stamp struck across the sealed manifest */}
              <Mark
                name="rivaem"
                ext="avif"
                widths={[200, 400]}
                ratio={[400, 400]}
                alt="Rivaem"
                sizes="(max-width: 679px) 104px, 212px"
                className="seal-disc"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
