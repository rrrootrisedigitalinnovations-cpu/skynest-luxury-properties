import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/prop-1.jpg";
import { ListingPage } from "@/components/site/listing-page";

export const Route = createFileRoute("/villas")({
  head: () => ({
    meta: [
      { title: "Luxury Villas in Dubai & India | SkyNest" },
      {
        name: "description",
        content:
          "Beachfront, golf and waterfront villas with private pools, staff quarters and full smart-home integration.",
      },
      { property: "og:title", content: "Luxury Villas | SkyNest" },
      {
        property: "og:description",
        content: "Beachfront, golf and waterfront villas represented by SkyNest.",
      },
      { property: "og:url", content: "/villas" },
    ],
    links: [{ rel: "canonical", href: "/villas" }],
  }),
  component: () => (
    <ListingPage
      eyebrow="Villas"
      title="Land, light and private water."
      copy="Ground-up estates on rare plots — beach fronds, fairway frontage and marina berths."
      image={hero}
      category="villa"
      showFilters
    />
  ),
});
