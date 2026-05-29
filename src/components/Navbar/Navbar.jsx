import { useEffect, useState } from 'react';
import { navLinks, siteMeta } from '../../data/portfolio';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navigateToSection = (href) => {
    closeMenu();

    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 320);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    navigateToSection(href);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav} aria-label="Main navigation">
        <a
          href="#home"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <span className={styles.logoMark}>&lt;/&gt;</span>
          <span className={styles.logoText}>{siteMeta.name}</span>
        </a>

        <ul className={styles.desktopLinks}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.href} className={styles.link}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ThemeToggle />
          <a href="#contact" className={styles.cta}>
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <aside
        className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}
        aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
      >
        <div className={styles.sidebarHeader}>
          <div className={styles.profile}>
            <img
              src="/hero1.png"
              alt={siteMeta.name}
              className={styles.profileImg}
            />
            <div>
              <p className={styles.profileName}>{siteMeta.name}</p>
              <p className={styles.profileTitle}>{siteMeta.title}</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <span className={styles.closeIcon} aria-hidden="true" />
          </button>
        </div>

        <ul className={styles.sidebarLinks}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className={styles.sidebarLink}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.sidebarFooter}>
          <ThemeToggle />
          {/* <a
            href="#contact"
            className={styles.sidebarCta}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Hire Me
          </a> */}
        </div>
      </aside>
    </header>
  );
}
