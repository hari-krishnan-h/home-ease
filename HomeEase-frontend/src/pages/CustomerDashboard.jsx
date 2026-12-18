import { useNavigate } from "react-router-dom";
import { getDemoCustomer } from "../services/demoStore";
import { clearHomeEaseSession } from "../services/demoStore";
import "./CustomerDashboard.css";

const serviceTypes = [
  { icon: "⌁", name: "Plumbing", detail: "Taps, pipes & leaks", tone: "sage" },
  { icon: "ϟ", name: "Electrical", detail: "Lighting & repairs", tone: "gold" },
  { icon: "❄", name: "AC repair", detail: "Service & maintenance", tone: "blue" },
  { icon: "✳", name: "Cleaning", detail: "A fresh start at home", tone: "rose" },
];

function CustomerDashboard() {
  const navigate = useNavigate();
  const customer = getDemoCustomer();
  const firstName = customer.name.split(" ")[0];

  const go = (path) => navigate(path);

  return (
    <div className="customer-dashboard-page">
      <div className="customer-dashboard-shell">
        <header className="customer-dashboard-topbar">
          <button className="dashboard-brand" onClick={() => go("/")} aria-label="HomeEase home">
            <span className="dashboard-brand-mark">h</span>
            <span>home<span>ease</span></span>
          </button>
          <nav className="dashboard-top-links" aria-label="Customer navigation">
            <button className="selected" onClick={() => go("/customer/dashboard")}>Overview</button>
            <button onClick={() => go("/customer/history")}>My services</button>
            <button onClick={() => go("/customer/payments")}>Payments</button>
          </nav>
          <div className="dashboard-top-actions">
            <button className="dashboard-notification" onClick={() => go("/customer/notifications")} aria-label="Notifications">♧<i /></button>
            <button className="dashboard-profile" onClick={() => go("/customer/profile")} aria-label="Open profile"><span>HC</span><b>{firstName}</b><span className="dashboard-chevron">⌄</span></button>
            <button className="dashboard-logout-button" onClick={() => { clearHomeEaseSession(); go("/customer/login"); }}>Log out</button>
          </div>
        </header>

        <main className="customer-dashboard-main">
          <div className="dashboard-greeting-row">
            <div>
              <div className="dashboard-eyebrow"><i /> YOUR HOME, WELL LOOKED AFTER</div>
              <h1>Good morning, {firstName}<span className="greeting-spark">✳</span></h1>
              <p>What can we take care of for you today?</p>
            </div>
            <button className="dashboard-book-button" onClick={() => go("/customer/book-service")}><span>＋</span> Book a service</button>
          </div>

          <section className="dashboard-feature">
            <div className="dashboard-feature-copy">
              <span className="dashboard-feature-kicker">A LITTLE HELP, A LOT MORE PEACE</span>
              <h2>Make room for<br />the things you <em>love.</em></h2>
              <p>From a dripping tap to a deep clean, find a trusted local professional who can help.</p>
              <button onClick={() => go("/customer/book-service")}>Find your professional <span>↗</span></button>
            </div>
            <div className="dashboard-feature-art" aria-hidden="true">
              <div className="dashboard-feature-sun" />
              <div className="dashboard-feature-house"><span /><i /><b /></div>
              <div className="dashboard-feature-tag"><span>✓</span><div><strong>Here when you need us</strong><small>Verified local professionals</small></div></div>
              <div className="dashboard-feature-ground" />
            </div>
          </section>

          <section className="dashboard-service-section">
            <div className="dashboard-section-heading">
              <div><span>GOOD HELP STARTS HERE</span><h2>What do you need help with?</h2></div>
              <button onClick={() => go("/customer/book-service")}>See all services <b>↗</b></button>
            </div>
            <div className="dashboard-service-grid">
              {serviceTypes.map((service) => (
                <button className="dashboard-service-card" key={service.name} onClick={() => go("/customer/book-service")}>
                  <span className={`dashboard-service-icon ${service.tone}`}>{service.icon}</span>
                  <strong>{service.name}</strong><small>{service.detail}</small><b className="service-card-arrow">↗</b>
                </button>
              ))}
            </div>
          </section>

          <section className="dashboard-bottom-grid">
            <div className="dashboard-help-card">
              <div className="dashboard-help-icon">✦</div>
              <div><span>A HOME TIP FOR YOU</span><h3>A little care goes a long way.</h3><p>Clean your AC filters regularly to help your home stay cool and comfortable.</p></div>
              <button onClick={() => go("/customer/book-service")} aria-label="Book AC service">↗</button>
            </div>
            <div className="dashboard-account-card">
              <div className="dashboard-account-avatar">HC</div>
              <div className="dashboard-account-copy"><span>YOUR ACCOUNT</span><strong>{customer.name}</strong><small>{customer.email}</small></div>
              <button onClick={() => go("/customer/profile")}>Edit profile <b>↗</b></button>
            </div>
          </section>

          <footer className="dashboard-footer"><span>© 2026 HomeEase</span><span>Good help for the place you call home <b>♥</b></span><button onClick={() => go("/customer/notifications")}>Need a hand?</button></footer>
        </main>
      </div>
    </div>
  );
}

export default CustomerDashboard;
