import { useState } from "react";
import { Link } from "react-router-dom";
import { Footer, Header, PageIntro, photos } from "./SiteLayout";

const gallery = [
  [photos.wedding, "Wedding portrait in soft natural light", "Weddings", "weddings"],
  [photos.couple, "Couple walking together on the coast", "Love stories", "couples"],
  [photos.family, "Tender family moment with a baby", "Families", "families"],
  [photos.portrait, "Natural-light editorial portrait", "Portraits", "portraits"],
  [photos.detail, "Wedding details and flowers", "Weddings", "weddings"],
  [photos.beach, "Couple celebrating outdoors", "Love stories", "couples"],
  [photos.ceremony, "Wedding party celebrating together", "Weddings", "weddings"],
  [photos.maternity, "Quiet natural-light portrait", "Portraits", "portraits"],
  [photos.story, "Couple embracing in the evening light", "Love stories", "couples"],
];

const filters = [
  ["all", "All stories"],
  ["weddings", "Weddings"],
  ["couples", "Couples"],
  ["families", "Families"],
  ["portraits", "Portraits"],
];

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const visiblePhotos = activeFilter === "all"
    ? gallery
    : gallery.filter((photo) => photo[3] === activeFilter);

  return (
    <>
      <Header />
      <main className="inner-page">
        <PageIntro
          eyebrow="The portfolio"
          title="Your life is already art."
          copy="A collection of celebrations, quiet connections, joyful chaos, and all the honest moments in between."
        />
        <div className="portfolio-filters" aria-label="Portfolio categories">
          {filters.map(([value, label]) => (
            <button
              className={activeFilter === value ? "active" : ""}
              type="button"
              aria-pressed={activeFilter === value}
              onClick={() => setActiveFilter(value)}
              key={value}
            >
              {label}
            </button>
          ))}
        </div>
        <section className="masonry-gallery" aria-live="polite">
          {visiblePhotos.map(([src, alt, category], index) => (
            <figure className={index === 0 || index === 5 ? "wide" : ""} key={`${src}-${category}`}>
              <img src={src} alt={alt} />
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{category}</figcaption>
            </figure>
          ))}
        </section>
        <section className="simple-cta">
          <p className="eyebrow">See yourself here?</p>
          <h2>Let&apos;s make photographs<br />that feel like <em>you.</em></h2>
          <Link className="button button-dark" to="/contact">Start a conversation</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
