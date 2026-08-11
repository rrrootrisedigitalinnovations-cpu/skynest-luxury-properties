import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/prop-6.jpg";
import { ListingPage } from "@/components/site/listing-page";

export const Route = createFileRoute("/commercial")({
  head: () => ({
    meta: [
      { title: "Grade A+ Commercial Real Estate | SkyNest" },
      {
        name: "description",
        content:
          "Institutional-grade office towers and landmark commercial assets with LEED certification and column-free floor plates.",
      },
      { property: "og:title", content: "Grade A+ Commercial Real Estate | SkyNest" },
      {
        property: "og:description",
        content: "Institutional-grade commercial assets represented by SkyNest.",
      },
      { property: "og:url", content: "/commercial" },
    ],
    links: [{ rel: "canonical", href: "/commercial" }],
  }),
  component: () => (
    <ListingPage
      eyebrow="Commercial"
      title="Addresses that signal intent."
      copy="Institutional-grade assets advised on with full yield, covenant and exit modelling."
      image={hero}
      category="commercial"
    />
  ),
});
