import Container from '../Container/Container';
import Styles from './Footer.module.css';
export default function Footer() {
  return (
    <footer className={Styles.footer}>
      <Container>
        <div className={Styles.footerContent}>
          <p className={Styles.footerText}>
            &copy; {new Date().getFullYear()} Jeremy Villodas
          </p>
          <p className={Styles.footerText}>
            Diseñado y desarrollado por{' '}
            <a
              href="https://jvdev.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={Styles.footerLink}
            >
              Jv.Dev
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
