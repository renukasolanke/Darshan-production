import { useState } from 'react';
import { MapPin, Phone, Mail, ArrowUp, Send } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import './footer.css';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Movies', href: '#movies' },
  { label: 'Nataks', href: '#nataks' },
  { label: 'About Us', href: '#about' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Project inquiry:', form);
    setForm({ name: '', email: '', message: '' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapEmbedSrc =
    'https://www.google.com/maps?q=18.457500,73.852600&z=18&output=embed';
  const mapLinkHref =
    'https://maps.google.com/?q=Darshan+Productions+Pune';

  const shortAddress = 'S.No. 28/39, Dhankawadi, Pune';
  const fullAddress =
    'S.No. 28/39, behind Bharati Hospital, Raghav Nagar, Chaitanya Nagar, Dhankawadi, Pune';

  return (
    <footer id="contact" className="footer">
      <div className="footer__collab">
        <div className="container footer__collab-inner">
          <div className="footer__collab-head">
            <span className="footer__collab-tag">// FINAL_CALL</span>
            <h2 className="footer__collab-title">
              LET'S <span className="footer__collab-title-accent">COLLAB.</span>
            </h2>
            <p className="footer__collab-sub">
              Ready to translate your vision into a cinematic reality?
              Reach out to our Pune headquarters for project inquiries or
              creative partnerships.
            </p>
          </div>

          <div className="footer__collab-grid">
            {/* LEFT: Info + Map */}
            <div className="footer__collab-info">
              <div className="footer__info-block">
                <span className="footer__info-icon">
                  <MapPin size={17} />
                </span>
                <div className="footer__info-block-content">
                  <span className="footer__info-label-text">Production HQ</span>
                  <p>
                    <a href={mapLinkHref} target="_blank" rel="noopener noreferrer" className="footer__address-link">
                      {shortAddress}
                    </a>
                  </p>
                </div>
              </div>

              <div className="footer__info-block">
                <span className="footer__info-icon">
                  <Phone size={17} />
                </span>
                <div className="footer__info-block-content">
                  <span className="footer__info-label-text">Direct Line</span>
                  <p><a href="tel:+919823640666">+91 9823640666</a></p>
                </div>
              </div>

              <div className="footer__info-block">
                <span className="footer__info-icon">
                  <Mail size={17} />
                </span>
                <div className="footer__info-block-content">
                  <span className="footer__info-label-text">Secure Channel</span>
                  <p><a href="mailto:darshanprodpune@gmail.com">darshanprodpune@gmail.com</a></p>
                </div>
              </div>

              <div className="footer__map-block">
                <div className="footer__map">
                  <a href={mapLinkHref} target="_blank" rel="noopener noreferrer" className="footer__map-badge">
                    Open in Maps <MapPin size={12} />
                  </a>
                  <iframe
                    title="Darshan Productions Location"
                    src={mapEmbedSrc}
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <form className="footer__collab-form" onSubmit={handleSubmit}>
              <span className="footer__form-label">
                <span className="footer__form-label-dot" />
                START PRODUCTION
              </span>

              <div className="footer__form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="footer__form-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Secure Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="footer__form-field">
                <textarea
                  name="message"
                  placeholder="Brief the project or your vision..."
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="footer__form-bottom">
                <button type="submit" className="footer__form-btn">
                  <Send size={15} /> Initialize Request
                </button>
                {/*
                <div className="footer__portal">
                  <span>ENCRYPTED_PORTAL</span>
                  <span>VER_2026.4</span>
                </div>
                */}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="footer__main">
        <div className="container footer__grid">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-circle">
                <img src="/logo/logo.png" alt="Darshan Production Logo" />
              </span>
              <span className="footer__logo-text">
                <strong>DARSHAN</strong>
                <em>PRODUCTION</em>
              </span>
            </a>
            <p className="footer__brand-desc">
              Where creativity, passion, and expertise combine to redefine media
              &amp; entertainment. Since 2002, we&apos;ve been crafting flawless
              experiences across films, events &amp; brand strategies.
            </p>
          </div>

          <div className="footer__col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Get In Touch</h4>
            <ul className="footer__contact-list">
              <li>
                <a href={mapLinkHref} target="_blank" rel="noopener noreferrer">
                  {fullAddress}
                </a>
              </li>
              <li><a href="tel:+919823640666">+91 9823640666</a></li>
              <li><a href="mailto:darshanprodpune@gmail.com">darshanprodpune@gmail.com</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Follow Us</h4>
            <div className="footer__social">
              <a href="https://www.facebook.com/DarshanProductions/photos/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://www.instagram.com/darshan_production/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://www.youtube.com/channel/UCBYe0BD-hgI5jSFL3ufhjWQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube size={16} />
              </a>
              <a href="https://www.linkedin.com/in/aashish-jain-5a3662170/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__tagline">
            Stories Shape Culture. Cinema Shapes Generations.
          </p>
          <p>&copy; 2026 Darshan Productions. All rights reserved.</p>
          <div className="footer__legal">
            {/* <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a> */}
            <button type="button" className="footer__totop" onClick={scrollToTop}>
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}