import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";

const pagePath = "/guides/extensions-totton-new-forest";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

export default function ExtensionsTottonNewForestGuide() {
  return <GuideArticleLayout path={pagePath} headline="Extending your home in Totton and the New Forest: which planning rules apply" section="Local guides" publishedDate="2026-12-04">
    <section aria-labelledby="two-authorities">
      <h2 id="two-authorities">Two different planning authorities</h2>
      <p>Totton and the villages around it sit on the boundary between ordinary district planning and the <strong>New Forest National Park</strong>. Which side your home is on makes a real difference to what you can build:</p>
      <ul>
        <li><strong>Totton, Eling, Calmore, Testwood, Marchwood and most of the area east of the park:</strong> New Forest District Council is the planning authority, and the normal national permitted development rules apply unless your street is in a conservation area or has had rights removed.</li>
        <li><strong>Ashurst and other places inside the National Park:</strong> the New Forest National Park Authority is the planning authority, and stricter rules apply.</li>
      </ul>
      <p>Check your address on the National Park Authority's website or your council's planning map before you commission drawings.</p>
    </section>

    <section aria-labelledby="outside">
      <h2 id="outside">Outside the National Park</h2>
      <p>Houses outside designated areas can build some extensions under permitted development, without a planning application. The headline national limits for a single-storey rear extension are 3 metres deep for a semi-detached or terraced house and 4 metres for a detached house, up to 4 metres high, with larger single-storey rear extensions possible through prior approval. Loft conversions are limited to 40 cubic metres of extra roof space on terraced houses and 50 cubic metres on other houses. Our <Link href="/guides/planning-permission/">planning permission guide</Link> lists the main conditions.</p>
    </section>

    <section aria-labelledby="inside">
      <h2 id="inside">Inside the New Forest National Park</h2>
      <p>National Parks are "Article 2(3) land", so permitted development is cut back: for example, side extensions and loft conversions that enlarge the roof need planning permission. On top of that, the National Park's Local Plan (policy DP36) generally limits extensions to <strong>30% of the home's floorspace</strong> as it stood on 1 July 1982, or as first built if later. Smaller homes of 80 square metres or less are normally allowed to grow to 100 square metres in total.</p>
      <p>The four main villages, <strong>Ashurst, Brockenhurst, Lyndhurst and Sway</strong>, are not covered by the 30% limit, although the usual design and neighbour considerations still apply.</p>
      <p>{external("https://www.newforestnpa.gov.uk/document/domestic-extensions-and-replacement-dwellings-guidance-document/", "New Forest National Park Authority: domestic extensions guidance")}</p>
    </section>

    <section aria-labelledby="regs">
      <h2 id="regs">Building regulations and applications</h2>
      <p>Whichever authority covers your home, extensions and loft conversions need building regulations approval, from the council's building control team or a registered building control approver. If you need planning permission, a typical householder application costs £548 at the time of writing; check the current fee before applying. Our <Link href="/guides/home-extension-planning/">extension planning guide</Link> covers briefs, drawings and comparing quotes.</p>
    </section>

    <section aria-labelledby="find">
      <h2 id="find">Find builders in Totton and the New Forest</h2>
      <p>Southampton Traders lists businesses in Totton (SO40) and the New Forest that include extensions, loft conversions and other building work among their services. Listings come from public company and trade sources; we do not endorse or rate them. If your home is in the National Park, ask builders whether they have worked on projects there.</p>
      <p className="inline-link-list">
        <Link href="/locations/totton/">Builders in Totton <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/services/extensions/totton/">House extension builders in Totton <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/locations/new-forest/">Builders in the New Forest <ArrowRight size={14} aria-hidden="true" /></Link>
      </p>
      <p>This guide covers England and is general information, not planning or legal advice. The planning authority's decision is the one that counts.</p>
    </section>
  </GuideArticleLayout>;
}
