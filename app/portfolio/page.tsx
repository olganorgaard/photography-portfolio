import { Footer, Header, PageIntro, photos } from "../components";

const gallery = [
  [photos.wedding, "Wedding portrait in soft natural light", "Weddings"],
  [photos.couple, "Couple walking together on the coast", "Love stories"],
  [photos.family, "Tender family moment with a baby", "Families"],
  [photos.portrait, "Natural-light editorial portrait", "Portraits"],
  [photos.detail, "Wedding details and flowers", "Weddings"],
  [photos.beach, "Couple celebrating outdoors", "Love stories"],
  [photos.ceremony, "Wedding party celebrating together", "Weddings"],
  [photos.maternity, "Quiet natural-light portrait", "Portraits"],
  [photos.story, "Couple embracing in the evening light", "Love stories"],
];

export default function Portfolio() {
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
          <a href="#all">All stories</a><a href="#weddings">Weddings</a><a href="#couples">Couples</a><a href="#families">Families</a><a href="#portraits">Portraits</a>
        </div>
        <section className="masonry-gallery" id="all">
          {gallery.map(([src, alt, category], index) => (
            <figure className={index === 0 || index === 5 ? "wide" : ""} key={`${category}-${index}`}>
              <img src={src} alt={alt} />
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{category}</figcaption>
            </figure>
          ))}
        </section>
        <section className="simple-cta">
          <p className="eyebrow">See yourself here?</p>
          <h2>Let&apos;s make photographs<br />that feel like <em>you.</em></h2>
          <a className="button button-dark" href="/contact">Start a conversation</a>
        </section>
      </main>
      <Footer />
    </>
  );
}

