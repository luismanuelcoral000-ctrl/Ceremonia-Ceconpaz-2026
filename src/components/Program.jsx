import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { Sparkle } from './Ornaments.jsx';
import { program } from '../data/program.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Program() {
  return (
    <section className="section section--program" id="orden" aria-labelledby="orden-titulo">
      <div className="container container--narrow">
        <SectionHeading
          id="orden-titulo"
          eyebrow="Programa de la ceremonia"
          title="Orden del día"
          subtitle="Una ceremonia para celebrar los logros, los recuerdos y los nuevos comienzos."
        />

        <ol className="program">
          {program.map((item, i) => (
            <Reveal
              as="li"
              key={i}
              delay={Math.min(i, 4) * 40}
              className={`program__item ${item.highlight ? 'program__item--highlight' : ''}`}
            >
              <span className="program__number" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <div className="program__content">
                {item.highlight && (
                  <span className="program__badge">
                    <Sparkle className="program__badge-icon" />
                    Momento central
                  </span>
                )}
                <p className="program__title">
                  <span className="visually-hidden">{i + 1}. </span>
                  {item.title}
                </p>
                {item.detail && <p className="program__detail">{item.detail}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
