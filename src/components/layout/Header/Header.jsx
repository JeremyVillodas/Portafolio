import { EnvelopeIcon, GithubLogoIcon } from '@phosphor-icons/react';
import Styles from './Header.module.css';
import Container from '../Container/Container';
import { useEffect, useState } from 'react';

const NAV_SECTION_IDS = ['hero', 'projects', 'contact'];

export default function Header() {
  const [activeSection, setActiveSection] = useState('hero');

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
