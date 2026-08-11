import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/prop-2.jpg";
import { ListingPage } from "@/components/site/listing-page";

export const Route = createFileRoute("/apartments")({
  head: () => ({
    meta: [
      { title: "Penthouses & Luxury Apartments | SkyNest" },
      {
        name: "description",
        content:
          "Full-floor penthouses and gallery apartments with private lift lobbies, sky terraces and concierge service.",
      },
      { property: "og:title", content: "Penthouses & Luxury Apartments | SkyNest" },
      {
        property: "og:description",
        content: "Full-floor penthouses and gallery apartments represented by SkyNest.",
      },
      { property: "og:url", content: "/apartments" },
    ],
    links: [{ rel: "canonical", href: "/apartments" }],
  }),
  component: () => (
    <ListingPage
      eyebrow="Apartments"
      title="Living above the city."
      copy="Full-floor penthouses and gallery residences in the region's most protected towers."
      image={hero}
      category="apartment"
      showFilters
    />
  ),
});
