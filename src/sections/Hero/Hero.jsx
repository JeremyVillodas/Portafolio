import { GithubLogoIcon } from '@phosphor-icons/react';
import Container from '../../components/layout/Container/Container';
import Styles from './Hero.module.css';
import imgHero from '../../assets/images/hero/image1.webp';
export default function Hero() {
  return (
    <section id="hero" className={Styles.hero}>
      <Container>
        <div className={Styles.heroContent}>
          <div className={Styles.heroInfo}>
            <p className={Styles.heroGreeting}>HOLA SOY</p>
            <h1 className={Styles.heroName}>JEREMY VILLODAS</h1>
            <p className={Styles.heroProfession}>Desarrollador FullStack</p>
            <p className={Styles.heroDescription}>
              Desarrollo interfaces modernas y soluciones web funcionales,
              combinando una experiencia de usuario cuidada con código limpio,
              escalable y mantenible.
            </p>
            <div className={Styles.heroActions}>
              <a className={Styles.heroContact} href="#contact">
                Contáctame
              </a>

              <a
                className={Styles.heroGithub}
                href="https://github.com/JeremyVillodas"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubLogoIcon />
                GitHub
              </a>
            </div>
          </div>
          <div className={Styles.heroImageContainer}>
            <div className={Styles.heroImageWrapper}>
              <img
                className={Styles.heroImage}
                src={imgHero}
                alt="Jeremy Villodas"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
