import { EnvelopeIcon, GithubLogoIcon } from '@phosphor-icons/react';
import Styles from './Header.module.css';
import Container from '../Container/Container';
import { useEffect, useState } from 'react';

export default function Header() {
  const NAV_SECTION_IDS = ['hero', 'projects', 'contact'];
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = NAV_SECTION_IDS[0];
        let bestRatio = 0;

        for (const id of NAV_SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [
          0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6,
          0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1,
        ],
      },
    );

    NAV_SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };
  return (
    <header className={Styles.header}>
      <Container>
        <div className={Styles.headerContainer}>
          <a
            className={Styles.headerLogo}
            href="#hero"
            onClick={(event) => scrollToSection(event, 'hero')}
          >
            <span className={Styles.headerLogoIcon}></span>
            <span className={Styles.headerLogoText}>JV.DEV</span>
          </a>
          <nav className={Styles.headerNav}>
            <ul className={Styles.headerList}>
              <li className={Styles.headerItem}>
                <a
                  href="#hero"
                  onClick={(event) => scrollToSection(event, 'hero')}
                  className={`${Styles.headerLink} ${
                    activeSection === 'hero' ? Styles.active : ''
                  }`}
                >
                  Sobre Mi
                </a>
              </li>
              <li className={Styles.headerItem}>
                <a
                  href="#projects"
                  onClick={(event) => scrollToSection(event, 'projects')}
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
                  onClick={(event) => scrollToSection(event, 'contact')}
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
            <a href="https://github.com/JeremyVillodas" aria-label="Github">
              <GithubLogoIcon />
            </a>
            <a href="mailto:luisvillodas19@gmail.com" aria-label="Email">
              <EnvelopeIcon />
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
