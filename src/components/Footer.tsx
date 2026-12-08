const DIRECTORY = [
  {
    title: "Technology",
    links: [
      { label: "Drippr", href: "#drippr" },
      { label: "Dripstr", href: "#dripstr" },
    ],
  },
  {
    title: "Manufacturing",
    links: [{ label: "House of Rivaem", href: "/house-of-rivaem/" }],
  },
  {
    title: "Rivaem Brands",
    links: [
      { label: "DAARCK", href: "#daarck" },
      { label: "Desva", href: "#desva" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Vision", href: "#vision" },
      { label: "Journal", href: "#journal" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="colophon" className="footer closing on-field" data-dark>
      <div className="wrap">
        <div className="footer-call">
          <div className="footer-top">
            <p className="footer-motto">
              Fashion and lifestyle technology, end to end. Software, manufacturing
              and in-house brands, under one roof.
            </p>
            <div className="footer-reach">
              <span className="t-mark">Enquiries</span>
              <a
                className="footer-reach-link"
                href="mailto:hello@rivaem.example"
              >
                hello@rivaem.example
              </a>
            </div>
          </div>

          <div className="footer-grid">
            {DIRECTORY.map((col) => (
              <div className="footer-col" key={col.title}>
                <p className="t-mark footer-col-title">{col.title}</p>
                {col.links.map((l) => (
                  <a className="footer-link" href={l.href} key={l.label}>
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-foot">
          <span className="t-mark">© 2026 Rivaem Technologies Pvt. Ltd.</span>
          <span className="t-mark">rivaem.com</span>
        </div>
      </div>
    </footer>
  );
}
