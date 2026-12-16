import { navigation } from './Navbar';
import { channels } from '../data/content';
import ContactIcon from './ContactIcon';

export default function Footer({ scrollTo }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-invitation">
          <div>
            <p className="footer-kicker">Mulai dari percakapan</p>
            <h2>
              Mari bicarakan
              <br />
              website Anda.
            </h2>
          </div>
          <div className="footer-invitation-action">
            <p>
              Ceritakan idenya. Kita cari bentuk website yang sesuai untuk usaha
              Anda.
            </p>
            <a className="footer-cta" href="/kontak">
              Bahas proyek Anda <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-top">
        <div className="footer-brand-col">
          <a className="footer-brand" href="/" aria-label="Flexbox — Beranda">
            <img
              className="brand-mark"
              src="/logo.svg"
              alt=""
              width="28"
              height="28"
              aria-hidden="true"
            />
            <span>Flexbox</span>
          </a>
          <p className="footer-lead">
            Website bisnis, katalog produk, dan pembaruan website untuk UMKM dan
            usaha lokal.
          </p>
          <span className="footer-studio-note">
            Flexible Innovation in Technology
          </span>
        </div>
        <nav className="footer-col" aria-label="Navigasi footer">
          <p className="label">Halaman</p>
          <div className="footer-navigation-list">
            {navigation.map(([href, label]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
            <a href="/layanan#faq">Pertanyaan umum</a>
          </div>
        </nav>
        <div className="footer-col footer-contacts">
          <p className="label">Kontak</p>
          {channels.map(([label, href, text]) => (
            <a
              href={href}
              className="footer-contact-link"
              key={label}
              {...(href.startsWith('http') && {
                target: '_blank',
                rel: 'noreferrer',
              })}
            >
              <span className="footer-contact-icon">
                <ContactIcon name={label} />
              </span>
              <span className="footer-contact-detail">
                <span>{label}</span>
                <span>{text}</span>
              </span>
              <span className="footer-contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Flexbox Studio</span>
        <button className="back-top" onClick={() => scrollTo(0)}>
          Kembali ke atas <span aria-hidden="true">↑</span>
        </button>
      </div>
      <p className="footer-wordmark" aria-hidden="true">
        Flexbox
      </p>
    </footer>
  );
}
