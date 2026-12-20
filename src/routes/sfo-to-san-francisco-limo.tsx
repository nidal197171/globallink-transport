import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/services/ServicePage";
import { SERVICE_PAGES, faqPageJsonLd } from "@/data/service-pages";

const service = SERVICE_PAGES["/sfo-to-san-francisco-limo"];
const url = "https://globallinktransport.com/sfo-to-san-francisco-limo";

export const Route = createFileRoute("/sfo-to-san-francisco-limo")({
  head: () => ({
    meta: [
      { title: service.title },
      { name: "description", content: service.description },
      { property: "og:title", content: service.title },
      { property: "og:description", content: service.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd("/sfo-to-san-francisco-limo")) }],
  }),
  component: Page,
});

function Page() {
  return <ServicePage path="/sfo-to-san-francisco-limo" />;
}
