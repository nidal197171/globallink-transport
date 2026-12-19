import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "./SiteChrome";
import {
  BOLD_TERMS,
  CANONICAL_NAP,
  HOURLY_RATES_FACT_SHEET,
  SERVICE_PAGES,
  type ServicePageData,
  type ServicePath,
} from "@/data/service-pages";

const keywordPattern = new RegExp(`\\b(${[...BOLD_TERMS].sort((a, b) => b.length - a.length).join("|")})(?:s)?\\b`, "gi");

function KeywordText({ text }: { text: string }) {
  const nodes = [];
  let position = 0;
  for (const match of text.matchAll(keywordPattern)) {
    const start = match.index;
    nodes.push(text.slice(position, start));
    nodes.push(<strong key={start}>{match[0]}</strong>);
    position = start + match[0].length;
  }
  nodes.push(text.slice(position));
  return <>{nodes}</>;
}

// Contextual blog guides per service page (real articles only, registry-checked).
const RELATED_GUIDES: Partial<Record<ServicePath, { slug: string; label: string }[]>> = {
  "/sfo-airport-limo": [
    { slug: "best-sfo-car-service", label: "Best SFO car service 2026: prices, compared" },
    { slug: "sfo-airport-pickup-service", label: "SFO airport pickup service: how it works and what it costs" },
    { slug: "early-morning-flight-airport-ride-san-francisco", label: "Early-morning flight? Your airport ride, handled" },
  ],
  "/wine-country-tours": [
    { slug: "napa-valley-wine-tour-limo", label: "Napa Valley wine tour limo: a chauffeur day, priced out" },
    { slug: "napa-valley-one-day-itinerary", label: "The perfect one-day Napa itinerary" },
    { slug: "napa-vs-sonoma-wine-tour", label: "Napa vs Sonoma wine tour: which to book" },
  ],
  "/sfo-to-napa-limo": [
    { slug: "sfo-to-napa-valley", label: "SFO to Napa Valley transfer guide" },
    { slug: "napa-to-sfo-airport-transfer", label: "Napa to SFO airport transfer" },
  ],
  "/san-francisco-limo-service": [
    { slug: "how-much-does-a-limo-cost-per-hour", label: "How much does a limo cost per hour?" },
    { slug: "limo-service-vs-rideshare-cost", label: "Limo service vs rideshare: the real cost" },
    { slug: "what-to-look-for-in-a-chauffeur-service", label: "What to look for in a chauffeur service" },
  ],
  "/oak-airport-limo": [{ slug: "oak-airport-pickup-service", label: "OAK airport pickup service guide" }],
  "/sjc-airport-limo": [{ slug: "sjc-airport-car-service", label: "SJC airport car service guide" }],
  "/wedding-limo": [
    { slug: "wedding-limo-rental-san-francisco-cost", label: "Wedding limo rental in San Francisco: costs" },
    { slug: "wedding-guest-shuttle-san-francisco", label: "Wedding guest shuttle guide" },
  ],
  "/corporate-transportation": [
    { slug: "corporate-car-service-san-francisco", label: "Corporate car service in San Francisco" },
    { slug: "financial-roadshow-transportation-san-francisco", label: "Financial roadshow transportation guide" },
  ],
};

export function ServicePage({ path }: { path: ServicePath }) {
  const service: ServicePageData = SERVICE_PAGES[path];
  return (
    <>
      <SiteHeader />
      <main className="service-page">
        <section className="service-cover">
          <img src={service.image} alt={service.alt} fetchPriority="high" />
          <div className="wrap service-cover-content">
            <span className="service-brand">Global Link Transportation</span>
            <h1>{service.h1}</h1>
            <Button asChild className="btn btn-brass service-book"><Link to="/" hash="book">Book Now</Link></Button>
          </div>
        </section>
        <section className="service-copy" aria-label={service.h1}>
          <div className="wrap service-copy-inner">
            {service.paragraphs.map((paragraph, index) => <p key={index}><KeywordText text={paragraph} /></p>)}
            <Button asChild className="btn btn-brass service-book"><Link to="/" hash="book">Book Now</Link></Button>
          </div>
        </section>
        <section className="service-rates" aria-label="Hourly chauffeur rates">
          <div className="wrap service-rates-inner">
            <h2>Hourly chauffeur rates</h2>
            <p>Chauffeur service is booked by the hour, with a 4-hour minimum on hourly bookings. Get an instant quote for your trip on the homepage.</p>
            <table>
              <thead>
                <tr><th scope="col">Vehicle</th><th scope="col">Hourly rate</th></tr>
              </thead>
              <tbody>
                {HOURLY_RATES_FACT_SHEET.map((row) => (
                  <tr key={row.label}><td>{row.label}</td><td>${row.rate} / hour</td></tr>
                ))}
              </tbody>
            </table>
            <p className="service-rates-note">A 20% gratuity, 10% fuel surcharge and 5% booking fee are added at checkout. Airport transfers are quoted instantly — no surge pricing, ever.</p>
          </div>
        </section>
        {service.flatFares && service.flatFares.rows.length > 0 && (
          <section className="service-rates" aria-label={`Flat fares from ${service.flatFares.airport}`}>
            <div className="wrap service-rates-inner">
              <h2>Flat fares from {service.flatFares.airport} — sedan, all-in</h2>
              <p>Airport transfers are always flat fare: the price is fixed when you book and never surges. These sedan fares are all-in — 20% gratuity, 10% fuel surcharge and 5% booking fee included. One-way, per vehicle.</p>
              <table>
                <thead>
                  <tr><th scope="col">Destination</th><th scope="col">Sedan flat fare</th></tr>
                </thead>
                <tbody>
                  {service.flatFares.rows.map((row) => (
                    <tr key={row.destination}><td>{row.destination}</td><td>${row.fare}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="service-rates-note">The most-booked destinations are listed here. The <a href="/flat-fares.html">full flat-fare list</a> covers all 108 cities from {service.flatFares.airport}, and the instant quote on the homepage gives the exact fare for any vehicle and any city.</p>
            </div>
          </section>
        )}
        {service.faqs && service.faqs.length > 0 && (
          <section className="service-faqs" aria-label="Frequently asked questions">
            <div className="wrap service-faqs-inner">
              <h2>Frequently asked questions</h2>
              <dl>
                {service.faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt>{faq.question}</dt>
                    <dd><KeywordText text={faq.answer} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}
        <section className="service-nap" aria-label="Contact">
          <div className="wrap service-nap-inner">
            <address>{CANONICAL_NAP}</address>
          </div>
        </section>
        {RELATED_GUIDES[path] && (
          <section className="service-related" aria-label="Related guides">
            <div className="wrap">
              <h2>Guides for this trip</h2>
              <nav aria-label="Related blog guides" className="service-related-links">
                {RELATED_GUIDES[path]!.map((g) => (
                  <a key={g.slug} href={`/blog/${g.slug}`}>{g.label}<span aria-hidden="true">↗</span></a>
                ))}
              </nav>
            </div>
          </section>
        )}
        <section className="service-related">
          <div className="wrap">
            <h2>More from Global Link</h2>
            <nav aria-label="Other transportation services" className="service-related-links">
              {(Object.keys(SERVICE_PAGES) as ServicePath[]).filter((other) => other !== path).map((other) => (
                <Link key={other} to={other}>{SERVICE_PAGES[other].h1}<span aria-hidden="true">↗</span></Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}