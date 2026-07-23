import Link from "next/link";
import { Footer, Header, photos } from "./components";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="home-hero">
          <img src={photos.hero} alt="Newly married couple walking together outdoors" />
          <div className="hero-shade"></div>
          <div className="hero-copy">
            <p className="eyebrow light">Vancouver · Fraser Valley · Wherever your story leads</p>
            <h1>Stories, held<br />in <em>light.</em></h1>
            <p>Honest, artful photography for the people and moments you never want to forget.</p>
            <Link className="button button-light" href="/portfolio">Explore the stories</Link>
          </div>
          <a className="scroll-note" href="#story"><span></span>Scroll to discover</a>
        </section>

        <section className="story-section" id="story">
          <div className="story-image-wrap">
            <img src={photos.story} alt="Couple sharing a quiet moment outdoors" />
            <span className="image-note">Unscripted. Connected. Yours.</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">My approach</p>
            <h2>More feeling.<br /><em>Less posing.</em></h2>
            <p>I photograph the in-between moments: the breath before the vows, small hands wrapped around yours, and the laughter that arrives when everyone forgets about the camera.</p>
            <p>My sessions are calm, guided, and made to feel like you. The result is a gallery that brings you back—not only to how it looked, but to how it felt.</p>
            <Link className="text-link" href="/contact">Tell me your story <span>→</span></Link>
          </div>
        </section>

        <section className="home-portfolios">
          <div className="section-heading">
            <p className="eyebrow">Selected stories</p>
            <h2>Life as it <em>really feels.</em></h2>
          </div>
          <div className="category-grid">
            <Link className="category-card tall" href="/portfolio#weddings">
              <img src={photos.wedding} alt="Bride and groom embracing" />
              <div><span>01</span><h3>Weddings</h3><p>The full story, from quiet beginnings to the wild dance floor.</p></div>
            </Link>
            <Link className="category-card" href="/portfolio#couples">
              <img src={photos.couple} alt="Couple walking by the water" />
              <div><span>02</span><h3>Couples</h3><p>Connection, adventure, and the way you are together.</p></div>
            </Link>
            <Link className="category-card" href="/portfolio#families">
              <img src={photos.family} alt="Parent holding a baby" />
              <div><span>03</span><h3>Families</h3><p>The beautiful season you are in, exactly as it is.</p></div>
            </Link>
          </div>
          <Link className="button button-dark centered" href="/portfolio">View the full portfolio</Link>
        </section>

        <section className="quote-section">
          <p>“The photos feel like memories—not poses. We laughed, cried, and saw our day all over again.”</p>
          <span>— Emma & Daniel</span>
        </section>

        <section className="cta-strip">
          <img src={photos.detail} alt="Wedding rings and flowers" />
          <div>
            <p className="eyebrow light">Your story deserves to be remembered</p>
            <h2>Ready when<br /><em>you are.</em></h2>
            <Link className="button button-light" href="/contact">Check availability</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

