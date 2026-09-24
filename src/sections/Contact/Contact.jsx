import Container from '../../components/layout/Container/Container';
import Styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={Styles.contact}>
      <Container>
        <div className={Styles.contactContent}>
          <div className={Styles.contactInfo}>
            <h2 className={Styles.contactTitle}>
              TRABAJEMOS <span>JUNTOS</span>
            </h2>
            <p className={Styles.contactDescription}>
              ¿Tienes una idea en mente? Convirtámosla en una solución digital
              de alto impacto. Estoy listo para colaborar contigo y construir el
              próximo paso para tu negocio.
            </p>
          </div>
          <form action="" className={Styles.contactForm}>
            <div className={Styles.formField}>
              <label className={Styles.formLabel} htmlFor="email">
                Correo Electronico
              </label>
              <input
                className={Styles.formInput}
                type="email"
                name="email"
                id="email"
                required
                placeholder="tu@email.com"
              />
            </div>
            <div className={Styles.formField}>
              <label className={Styles.formLabel} htmlFor="company">
                Nombre de tu idea/Empresa
              </label>
              <input
                className={Styles.formInput}
                type="text"
                name="company"
                id="company"
                required
                placeholder="Plataforma SaaS o App Web"
              />
            </div>
            <div className={Styles.formField}>
              <label className={Styles.formLabel} htmlFor="message">
                Cuéntame más
              </label>
              <textarea
                className={Styles.formInput}
                type="text"
                rows="5"
                name="message"
                id="message"
                required
                placeholder="Describe el alcance, el público objetivo y los objetivos principales del proyecto"
              />
            </div>
            <button type="submit" className={Styles.formButton}>
              Enviar Mensaje
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
