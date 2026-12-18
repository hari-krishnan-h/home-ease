import { Link } from "react-router-dom";
import "./Home.css";

const services = [
  { icon: "⌁", name: "Plumbing", detail: "Leaks, taps & pipes", tone: "sage" },
  { icon: "ϟ", name: "Electrical", detail: "Safe, skilled repairs", tone: "gold" },
  { icon: "❄", name: "AC repair", detail: "Keep cool, worry less", tone: "blue" },
  { icon: "✳", name: "Cleaning", detail: "A fresher home", tone: "rose" },
];

function Home() {
  return (
    <main className="he-home">
      <header className="he-nav">
        <Link className="he-brand" to="/" aria-label="HomeEase home">
          <span className="he-brand-mark">h</span>
          <span>home<span>ease</span></span>
        </Link>
        <nav className="he-nav-links" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#how-it-works">How it works</a>
          <Link to="/technician/login">For professionals</Link>
        </nav>
        <div className="he-nav-actions">
          <Link className="he-signin" to="/customer/login">Sign in</Link>
          <Link className="he-nav-cta" to="/customer/login">Book a service <span>↗</span></Link>
        </div>
      </header>

      <section className="he-hero">
        <div className="he-hero-copy">
          <div className="he-kicker"><span /> GOOD HELP. RIGHT AT HOME.</div>
          <h1>Home should feel<br />like <em>everything’s</em><br /><em>taken care of.</em></h1>
          <p>Meet trusted local professionals for the little fixes and big jobs that make home feel like yours.</p>
          <div className="he-hero-actions">
            <Link className="he-primary" to="/customer/login">Find your professional <span>↗</span></Link>
            <a className="he-secondary" href="#how-it-works"><span className="he-play">▶</span> How HomeEase works</a>
          </div>
          <div className="he-trust"><div className="he-avatars"><i>AM</i><i>RK</i><i>SI</i></div><span><b>2,400+</b> homes helped</span><span className="he-trust-sep">·</span><span className="he-stars">★★★★★</span><span><b>4.9</b> average rating</span></div>
        </div>

        <div className="he-hero-visual" aria-label="HomeEase professional ready to help">
          <div className="he-sun" />
          <div className="he-orbit he-orbit-one" /><div className="he-orbit he-orbit-two" />
          <div className="he-home-illustration"><div className="he-roof" /><div className="he-house"><span className="he-house-window left"/><span className="he-house-door"/><span className="he-house-window right"/></div><div className="he-ground"/></div>
          <div className="he-floating-card he-verified"><span className="he-check">✓</span><span><b>Verified professionals</b><small>Ready to lend a hand</small></span></div>
          <div className="he-floating-card he-pro-card"><div className="he-pro-avatar">AM</div><span><b>Arjun Mehta</b><small>AC specialist · ★ 4.9</small></span><span className="he-online" /></div>
          <div className="he-visual-caption">A good day starts with a home that works.</div>
        </div>
      </section>

      <section className="he-services" id="services">
        <div className="he-section-heading"><div><div className="he-kicker">A LITTLE HELP GOES A LONG WAY</div><h2>What can we help with?</h2></div><Link to="/customer/login" className="he-view-all">Explore all services <span>↗</span></Link></div>
        <div className="he-service-grid">{services.map((service) => <Link to="/customer/login" className="he-service" key={service.name}><span className={`he-service-icon ${service.tone}`}>{service.icon}</span><span className="he-service-name">{service.name}</span><span className="he-service-detail">{service.detail}</span><span className="he-service-arrow">↗</span></Link>)}</div>
      </section>

      <section className="he-how" id="how-it-works">
        <div className="he-how-intro"><div className="he-kicker">THOUGHTFUL FROM START TO FINISH</div><h2>Getting help<br />should feel <em>easy.</em></h2><p>From your first hello to the final tidy-up, we keep every step clear.</p><Link to="/customer/login" className="he-how-link">Make yourself at home <span>↗</span></Link></div>
        <div className="he-steps"><article><span className="he-step-number">01</span><div><h3>Tell us what’s up</h3><p>Choose a service, share the details, and pick a time that works for you.</p></div></article><article><span className="he-step-number">02</span><div><h3>Meet your match</h3><p>We connect you with a verified local professional who knows the job.</p></div></article><article><span className="he-step-number">03</span><div><h3>Feel right at home</h3><p>Follow progress, pay when the work is done, and share your experience.</p></div></article></div>
      </section>

      <section className="he-bottom-cta"><div><span className="he-kicker">YOUR TO-DO LIST CAN WAIT</span><h2>Let’s make home feel easy.</h2></div><Link className="he-primary" to="/customer/login">Book your first service <span>↗</span></Link></section>

      <footer className="he-footer"><Link className="he-brand" to="/"><span className="he-brand-mark">h</span><span>home<span>ease</span></span></Link><span>Good help for the place you call home.</span><div><Link to="/customer/login">Customer sign in</Link><Link to="/technician/login">Professional sign in</Link><Link to="/admin/login">Admin</Link></div><small>© 2026 HomeEase. Made with care.</small></footer>
    </main>
  );
}

export default Home;
