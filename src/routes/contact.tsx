import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/services/SiteChrome";
import { SITE } from "@/config/site";

const url = "https://globallinktransport.com/contact";

const PHONE = SITE.contact.phoneDisplay;
const PHONE_HREF = SITE.contact.phoneHref;
const EMAIL = SITE.contact.email;
const ADDRESS = SITE.contact.address;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Global Link Transportation" },
      {
        name: "description",
        content:
          "Contact Global Link Transportation for chauffeured transportation in the San Francisco Bay Area: call (415) 787-8776, email info@globallinktransport.com, or visit 405 California Dr, Burlingame, CA 94010.",
      },
      { property: "og:title", content: "Contact | Global Link Transportation" },
      {
        property: "og:description",
        content:
          "Talk to the Global Link Transportation team about SFO, OAK and SJC airport transfers, hourly chauffeur service, and group travel across the Bay Area.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <section className="contact-hero">
          <div className="wrap">
            <div className="eyebrow-line">
              <span className="dot" />
              Contact
            </div>
            <h1>Contact Global Link Transportation</h1>
            <p className="contact-lead">
              Call, email or stop by. We handle {SITE.market.airports} airport transfers, hourly
              chauffeur service, wedding and event travel, and group moves across the{" "}
              {SITE.market.metro}.
            </p>
          </div>
        </section>

        <section className="contact-details" aria-label="Contact details">
          <div className="wrap contact-card-grid">
            <article className="contact-card">
              <h2>Phone</h2>
              <p>
                <a href={PHONE_HREF}>{PHONE}</a>
              </p>
              <span className="contact-note">Available 24/7 for bookings and dispatch</span>
            </article>

            <article className="contact-card">
              <h2>Email</h2>
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
              <span className="contact-note">Quotes, invoices and reservation changes</span>
            </article>

            <article className="contact-card">
              <h2>Address</h2>
              <address>{ADDRESS}</address>
              <span className="contact-note">Office and dispatch in Burlingame</span>
            </article>
          </div>
        </section>

        <section className="contact-quote" aria-label="Request a quote">
          <div className="wrap contact-quote-inner">
            <h2>Request a quote</h2>
            <p>
              Get an instant fixed fare for an airport transfer, or price an hourly chauffeur
              booking with a 4-hour minimum. The booking form walks you through pickup, drop-off,
              vehicle and payment in about two minutes.
            </p>
            <Link to="/" hash="book" className="btn btn-brass">
              Request a quote
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
