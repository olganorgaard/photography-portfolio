import { Footer, Header, photos } from "./SiteLayout";

export function ContactPage() {
  return (
    <>
      <Header />
      <main className="contact-page">
        <section className="contact-image">
          <img
            src={photos.beach}
            alt="Couple laughing together during an outdoor engagement session"
            fetchPriority="high"
            decoding="async"
          />
          <span>Vancouver · British Columbia</span>
        </section>
        <section className="contact-content">
          <p className="eyebrow">Let&apos;s begin</p>
          <h1>Tell me what<br />you want to <em>remember.</em></h1>
          <p className="contact-lead">Share a little about your plans below. I&apos;ll reply within two business days with availability and the next steps.</p>
          <form className="contact-form" action="https://formspree.io/f/mwpkkkqz" method="POST">
            <label>What is your name?<input type="text" name="name" autoComplete="name" required /></label>
            <label>Your email address<input type="email" name="email" autoComplete="email" required /></label>
            <label>What are you interested in?
              <select name="session" defaultValue="">
                <option value="" disabled>Choose a session</option>
                <option>Wedding</option><option>Couples</option><option>Family</option><option>Portrait</option>
              </select>
            </label>
            <label>Preferred date<input type="date" name="date" /></label>
            <label className="full">Tell me about your story<textarea name="message" rows={5} placeholder="The people, the place, and what matters most…" required /></label>
            <button className="button button-dark full" type="submit">Send your inquiry</button>
          </form>
          <div className="contact-details"><span>Prefer email?</span><a href="mailto:hello@olgakozlova.photo">hello@olgakozlova.photo</a></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
