import Container from '../../components/layout/Container/Container';
import Styles from './Contact.module.css';
import emailjs from '@emailjs/browser';
import { useState } from 'react';

export default function Contact() {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    setIsSending(true);

    try {
      await emailjs.sendForm('service_z4hkqdi', 'template_ajnuy8b', form, {
        publicKey: 'YUOeauC1FNRHww6OK',
      });
      form.reset();
      alert('Mensaje enviado correctamente. ¡Gracias por contactarme!');
    } catch (error) {
      alert('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSending(false);
    }
  };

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
          <form className={Styles.contactForm} onSubmit={handleSubmit}>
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
            <button
              type="submit"
              className={Styles.formButton}
              disabled={isSending}
            >
              {isSending ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
