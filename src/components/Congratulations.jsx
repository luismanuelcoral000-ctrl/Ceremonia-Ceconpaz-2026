import Reveal from './Reveal.jsx';
import { Divider, Sprig } from './Ornaments.jsx';

export default function Congratulations() {
  return (
    <section className="section section--message" id="mensaje" aria-labelledby="mensaje-titulo">
      <div className="container container--narrow">
        <Reveal className="letter">
          <Sprig className="letter__sprig letter__sprig--tl" />
          <Sprig className="letter__sprig letter__sprig--tr" flip />

          <p className="eyebrow">Un mensaje para ustedes</p>
          <h2 className="section-title letter__title" id="mensaje-titulo">
            Estimados estudiantes CECONPAZ
          </h2>
          <Divider className="section-divider" />

          <div className="letter__body">
            <p className="letter__lead">
              Hoy es un día para celebrar mucho más que un diploma. Celebramos su esfuerzo, su
              perseverancia, los sueños que han cultivado y cada paso que dieron para llegar hasta
              aquí.
            </p>
            <p>
              Este logro representa el cierre de una etapa llena de aprendizajes, experiencias y
              recuerdos que siempre llevarán consigo. Que este nuevo camino esté lleno de
              oportunidades, valentía y grandes sueños por cumplir.
            </p>
            <p>
              Nunca dejen de creer en ustedes mismos, de aprender, de luchar por lo que desean y de
              construir un futuro del que se sientan orgullosos.
            </p>
            <p className="letter__closing">
              ¡Felicitaciones, queridos graduandos! Que este sea apenas el comienzo de grandes
              historias y maravillosos logros.
            </p>
          </div>

          <p className="letter__signature">Institución Educativa CECONPAZ</p>
        </Reveal>
      </div>
    </section>
  );
}
