# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + Tailwind CSS. Chosen by the user when asked, over static HTML/CSS and Astro, so that `/house-of-rivaem` and `/blog/[slug]` exist as real routes and the separately built House of Rivaem page can share components with this site.

## Users

Three primary audiences arrive at `rivaem.com`, all of them evaluating rather than operating:

- **Sellers** deciding whether to list and sell through Rivaem's marketplace.
- **Brand owners** evaluating Rivaem as infrastructure — storefront software, manufacturing, or both.
- **Creators** looking for a platform to build and monetise a fashion/lifestyle presence.

A fourth audience follows the Manufacturing pillar: prospective clients of House of Rivaem looking for garment manufacturing and product development. They are routed to a dedicated page rather than served here.

## Product Purpose

Rivaem is a parent technology company in fashion and lifestyle. Its stated vision is a unified fashion and lifestyle ecosystem where sellers, brand owners, and creators connect and flourish together.

`rivaem.com` is the umbrella brand site. It does not transact. Its job is to establish the ecosystem vision, make the three-pillar structure legible, and route each visitor to the right vertical. Success is a visitor who understands what Rivaem spans and leaves into the correct destination.

## Positioning

Rivaem owns all three layers of the fashion supply chain at once: the software that runs storefronts (Drippr, Dripstr), the factory that makes the garments (House of Rivaem), and its own retail brands that prove the stack works (DAARCK, Desva). A competitor holding only one layer cannot truthfully claim this.

## Operating Context

- The site is a routing and positioning layer above independent properties, not a product surface.
- House of Rivaem has its own dedicated landing page, built separately in Phase 1. This site features it as Pillar 2 and links out to `/house-of-rivaem`.
- House of Rivaem's products may also appear on Drippr; the relationship may optionally be referenced.
- The Journal links to individual article pages at `/blog/[slug]`.

## Capabilities and Constraints

**Brand hierarchy — three pillars, confirmed:**

1. **Technology Products** — software platforms powering the ecosystem.
   - *Drippr* — marketplace / storefront ecosystem.
   - *Dripstr* — seller and brand-owner platform: the operations side of the ecosystem (onboarding, catalogue, orders, fulfilment). Confirmed by the user during init; the original brief left it blank.
2. **Manufacturing & Product Development** — *House of Rivaem (HOR)*, end-to-end garment manufacturing and product development.
3. **Physical Products / In-House Brands** — operated under the unit name *Rivaem Brands*.
   - *DAARCK* — streetwear. Spelling confirmed: D-A-A-R-C-K.
   - *Desva* — ethnic wear. Spelling confirmed by the user during init over the alternate "Deswa".

**Naming:** "Dripstr" is the confirmed spelling, over the "Dripster" variant that appeared once in the brief. Brand names are held as single-source constants so a later correction is one edit.

**Legal entity:** Rivaem Technologies Pvt. Ltd.

**Navigation:** Vision, Technology, Manufacturing, Brands, Blog, Contact.

**Undecided / not yet supplied:**

- No real logo files for any of the seven marks (Rivaem, Drippr, Dripstr, House of Rivaem, Rivaem Brands, DAARCK, Desva). Labelled placeholder slots must absorb real assets without breaking layout or theming.
- DAARCK and Desva accent palettes are deferred until their logos exist; brand cards must be styled to adapt.
- Destination URLs for Drippr, Dripstr, DAARCK and Desva storefronts are not supplied.
- No CMS decision for the Journal. Entries are static placeholders.
- Contact mechanism (form, address, or mailto) not specified.

## Brand Commitments

Binding constraints the user stated. Recorded as given, not expanded:

- **Core palette:** minimalist black and white, matching Drippr's visual sensibility.
- **Logo-driven accents**, layered on the black-and-white core:
  - Rivaem (parent): pure black and white.
  - Technology (Drippr, Dripstr): black and white + orange.
  - Manufacturing (House of Rivaem): green, white, black.
  - Rivaem Brands (DAARCK, Desva): black and white, adaptable per brand once logos land.
- **Typeface:** Inter.
- **No icons.**
- **Shadows only where necessary**, not applied broadly.
- **Minimalistic and elegant** is the explicit quality bar.
- Voice: plain and direct. The vision language — sellers, brand owners, and creators flourishing in one connected ecosystem — is the client's own and should survive.

## Evidence on Hand

**None.** This is a pre-asset build and future work must not fabricate any of the following:

- No photography of garments, people, factory, or workspace.
- No product UI screenshots of Drippr or Dripstr.
- No customers, testimonials, press, partners, or case studies.
- No metrics, revenue, unit counts, factory capacity, MOQs, lead times, certifications, or headcount.
- No launch dates or roadmap commitments.
- No office or manufacturing locations.

Every figure, logo, image, and article on the page is a labelled placeholder until the client supplies the real thing.

## Product Principles

1. **Structure is the message.** The site's one job is making a three-pillar company legible at a glance. Clarity of hierarchy outranks expression.
2. **Route, don't transact.** Every section ends by handing the visitor to the right destination. Nothing here tries to close a sale.
3. **Colour carries meaning, not decoration.** Black and white is the parent. Orange means technology, green means manufacturing. An accent that appears where it does not belong breaks the system.
4. **Claim nothing the client has not supplied.** With no assets or proof on hand, the page earns credibility through craft and restraint rather than invented substance.
5. **Placeholders are a deliverable.** Logo slots, brand cards, and article entries must accept real content later without a rebuild.

## Accessibility & Inclusion

No product-specific standard was established. General baseline applies: visible keyboard focus, contrast held through the black-and-white system, and motion that honours `prefers-reduced-motion` given the scroll choreography the brief asks for.
