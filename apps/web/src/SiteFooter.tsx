export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            <img
              src="/images/logo.png"
              alt="All Hours Cafe"
              className="footer-logo-img"
            />
            <p>
              Your perfect destination for great coffee, delicious food, and a
              welcoming atmosphere.
            </p>
          </div>

          <div className="footer-content">
            <section className="footer-section">
              <h3>Explore</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/menu">Our Menu</a></li>
                <li><a href="/reservations">Reservations</a></li>
                <li><a href="/about">About Us</a></li>
              </ul>
            </section>

            <section className="footer-section">
              <h3>Visit Us</h3>
              <p>
                123 Cafe Street, City Center
                <br />
                Open 24/7
                <br />
                +91 98765 43210
                <br />
                hello@allhourscafe.com
              </p>
            </section>

            <section className="footer-section">
              <h3>Connect With Us</h3>
              <div className="social-links">
                <a href="#facebook" aria-label="Facebook">f</a>
                <a href="#instagram" aria-label="Instagram">◎</a>
                <a href="#pinterest" aria-label="Pinterest">p</a>
              </div>
            </section>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} All Hours Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
