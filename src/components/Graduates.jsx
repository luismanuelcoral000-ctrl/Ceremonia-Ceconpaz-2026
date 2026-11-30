import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { graduates } from '../data/graduates.js';

export default function Graduates() {
  const names = graduates.map((n) => n.trim()).filter(Boolean);

  return (
    <section className="section section--graduates" id="graduandos" aria-labelledby="graduandos-titulo">
      <div className="container">
        <SectionHeading
          id="graduandos-titulo"
          eyebrow="Promoción 2026"
          title="Nuestros Graduandos"
          subtitle="Hoy celebramos el esfuerzo, los sueños y la dedicación de quienes culminan esta etapa."
        />

        <Reveal className="graduates">
          <p className="graduates__count">
            <span className="graduates__count-number">{names.length}</span>
            <span className="graduates__count-label">nuevos bachilleres</span>
          </p>

          <ul className="graduates__list">
            {names.map((name) => (
              <li className="graduates__name" key={name}>
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
