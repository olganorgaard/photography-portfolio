import { Link } from "react-router-dom";
import { Footer, Header, PageIntro } from "./SiteLayout";

const packages = [
  { number: "01", name: "Portraits", price: "from $350", time: "Up to 60 minutes", items: ["Planning guide", "One location", "40+ edited photographs", "Private online gallery"] },
  { number: "02", name: "Families", price: "from $450", time: "Up to 90 minutes", items: ["Session styling help", "One or two locations", "60+ edited photographs", "Print release"] },
  { number: "03", name: "Weddings", price: "from $2,800", time: "6–10 hours", items: ["Timeline consultation", "Engagement session", "High-resolution gallery", "Preview within 72 hours"] },
];

export function PricesPage() {
  return (
    <>
      <Header />
      <main className="inner-page">
        <PageIntro
          eyebrow="The experience"
          title="Photography that becomes part of your history."
          copy="Simple, thoughtful collections created around what matters most. Every session includes gentle direction, careful editing, and photographs made to last."
        />
        <section className="pricing-grid">
          {packages.map((item, index) => (
            <article className={`price-card ${index === 1 ? "featured" : ""}`} key={item.name}>
              <span className="price-number">{item.number}</span>
              <div><p className="eyebrow">{item.time}</p><h2>{item.name}</h2><p className="price">{item.price}</p></div>
              <ul>{item.items.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <Link className={`button ${index === 1 ? "button-light" : "button-dark"}`} to="/contact">Inquire about {item.name.toLowerCase()}</Link>
            </article>
          ))}
        </section>
        <section className="process-section">
          <div className="section-heading"><p className="eyebrow">What happens next</p><h2>A simple, thoughtful <em>process.</em></h2></div>
          <ol className="process-list">
            <li><span>01</span><div><h3>Reach out</h3><p>Tell me about your people, your plans, and what you hope to remember.</p></div></li>
            <li><span>02</span><div><h3>Plan together</h3><p>We choose a location, timing, and approach that feels natural to you.</p></div></li>
            <li><span>03</span><div><h3>Make the memories</h3><p>You stay present. I guide gently and photograph everything as it unfolds.</p></div></li>
            <li><span>04</span><div><h3>Relive it all</h3><p>Your finished gallery arrives, ready to download, print, and share.</p></div></li>
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
