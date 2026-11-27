// Live packages add-ons (DEC-033).
//
// Mirrors the packages.astro add-ons section with live heading and add-on
// rows from the page blob. Icon glyphs match SSR (per-add-on art with a
// check fallback).
import type { PackagesPageContent } from "../../lib/cms/types";
import { fetchPageContent } from "../../lib/realtime/fetchers";
import "../../styles/live.css";
import { addonIconSvg } from "../live/addonIcons";
import LiveSectionHeading from "../live/LiveSectionHeading";
import Reveal from "./Reveal";
import { useLiveDoc } from "./useLiveSync";

/** Roving photographer add-on: always the full-width featured headliner. */
const FEATURED_ADDON_ID = "professional-photography";

function AddonCard({
  addOn,
  featured = false,
}: {
  addOn: PackagesPageContent["addOns"][number];
  featured?: boolean;
}) {
  return (
    <article className={featured ? "addon addon--featured" : "addon"}>
      <span
        className="addon-icon"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: addonIconSvg(addOn.id) }}
      />
      <h3>{addOn.name}</h3>
      <p>{addOn.detail}</p>
    </article>
  );
}

export default function LiveAddons({ initialPage }: { initialPage: PackagesPageContent }) {
  const page = useLiveDoc("page_contents", "packages", initialPage, async () => {
    const content = (await fetchPageContent("packages")) as PackagesPageContent | null;
    return content ?? initialPage;
  });

  const featured = page.addOns.find((addOn) => addOn.id === FEATURED_ADDON_ID) ?? null;
  const rest = page.addOns.filter((addOn) => addOn.id !== FEATURED_ADDON_ID);

  return (
    <section className="section" id="package-addons" aria-labelledby="packages-addons">
      <LiveSectionHeading
        title={page.addonsHeading.title}
        id="packages-addons"
        eyebrow={page.addonsHeading.eyebrow}
        lede={page.addonsHeading.lede}
        size="lg"
      />
      <div className="addons">
        {featured ? (
          <Reveal key={featured.id} variant="scale" className="addon-feature">
            <AddonCard addOn={featured} featured />
          </Reveal>
        ) : null}
        {rest.map((addOn, index) => (
          <Reveal key={addOn.id} delay={index * 0.06} variant="scale">
            <AddonCard addOn={addOn} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
