import { EnvelopeIcon, GithubLogoIcon } from '@phosphor-icons/react';
import Styles from './Header.module.css';
import Container from '../Container/Container';
import { useEffect } from 'react';
import { useState } from 'react';

export default function Header() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        threshold: 0.5,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
  return (
    <header className={Styles.header}>
      <Container>
        <div className={Styles.headerContainer}>
          <a className={Styles.headerLogo} href="#about">
            <span className={Styles.headerLogoIcon}></span>
            <span className={Styles.headerLogoText}>JV.DEV</span>
          </a>
          <nav className={Styles.headerNav}>
            <ul className={Styles.headerList}>
              <li className={Styles.headerItem}>
                <a
                  href="#about"
                  className={`${Styles.headerLink} ${
                    activeSection === 'about' ? Styles.active : ''
                  }`}
                >
                  Sobre Mi
                </a>
              </li>
              <li className={Styles.headerItem}>
                <a
                  href="#projects"
                  className={`${Styles.headerLink} ${
                    activeSection === 'projects' ? Styles.active : ''
                  }`}
                >
                  Proyectos
                </a>
              </li>
              <li className={Styles.headerItem}>
                <a
                  href="#contact"
                  className={`${Styles.headerLink} ${
                    activeSection === 'contact' ? Styles.active : ''
                  }`}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </nav>
          <div className={Styles.headerSocial}>
            <a href="https://github.com/JV-DEV" aria-label="Github">
              <GithubLogoIcon />
            </a>
            <a href="mailto:jv.dev@pm.me" aria-label="Email">
              <EnvelopeIcon />
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
