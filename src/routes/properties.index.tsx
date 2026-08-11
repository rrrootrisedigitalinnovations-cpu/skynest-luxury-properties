import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/prop-5.jpg";
import { ListingPage } from "@/components/site/listing-page";

export const Route = createFileRoute("/properties/")({
  head: () => ({
    meta: [
      { title: "Luxury Properties for Sale | SkyNest" },
      {
        name: "description",
        content:
          "Browse beachfront villas, skyline penthouses and Grade A+ commercial addresses represented by SkyNest in Dubai, Chennai and Coimbatore.",
      },
      { property: "og:title", content: "Luxury Properties for Sale | SkyNest" },
      {
        property: "og:description",
        content: "The current SkyNest collection across Dubai, Chennai and Coimbatore.",
      },
      { property: "og:url", content: "/properties" },
    ],
    links: [{ rel: "canonical", href: "/properties" }],
  }),
  component: () => (
    <ListingPage
      eyebrow="The Collection"
      title="Every residence, considered."
      copy="A deliberately short list. Each property is inspected, photographed and represented by a named partner."
      image={hero}
      showFilters
    />
  ),
});
