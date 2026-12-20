import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/services/ServicePage";
import { SERVICE_PAGES, faqPageJsonLd } from "@/data/service-pages";

const service = SERVICE_PAGES["/walnut-creek-limo-service"];
const url = "https://globallinktransport.com/walnut-creek-limo-service";

export const Route = createFileRoute("/walnut-creek-limo-service")({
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd("/walnut-creek-limo-service")) }],
  }),
  component: Page,
});

function Page() {
  return <ServicePage path="/walnut-creek-limo-service" />;
}
