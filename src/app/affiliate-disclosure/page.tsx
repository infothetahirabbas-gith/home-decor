import { LegalPage } from "@/components/templates";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Affiliate and Sponsored Disclosure", "How Home Decor may earn money in future, and what is true today.", "/affiliate-disclosure");

export default function Page() {
  return (
    <LegalPage
      title="Affiliate and Sponsored Disclosure"
      intro="How Home Decor may earn money in future, and what is true today."
      sections={[
    { h: "Today", body: "No affiliate links, sponsored placements or advertising networks are live on Home Decor in this phase. Buying guides contain no paid placement, no invented prices and no ratings." },
    { h: "In future", body: "Home Decor may earn a commission from qualifying purchases made through affiliate links, and may publish clearly labelled sponsored content. When that happens, affected pages will carry a visible disclosure at the top, commissions will never change our criteria or conclusions, and prices will always be shown with country and date or not shown at all." },
    { h: "Our promise", body: "We will never fabricate a price, discount, rating, review or availability claim to earn a commission. If a product is wrong for the reader, the guide will say so." }
      ]}
    />
  );
}
