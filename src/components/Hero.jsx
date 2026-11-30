import { ChevronDown } from 'lucide-react';
import logo from '../assets/logo-ceconpaz.png';
import { event } from '../data/event.js';
import { Wreath, Sprig, Sparkle, Divider } from './Ornaments.jsx';

// Posiciones fijas para las partículas (evita saltos entre renders)
const PARTICLES = [
  { top: '12%', left: '10%', size: 10, delay: 0, dur: 14 },
  { top: '22%', left: '86%', size: 8, delay: 2.5, dur: 16 },
  { top: '48%', left: '6%', size: 7, delay: 4, dur: 18 },
  { top: '93%', left: '38%', size: 9, delay: 1, dur: 15 },
  { top: '80%', left: '16%', size: 8, delay: 3.2, dur: 17 },
  { top: '8%', left: '62%', size: 6, delay: 5, dur: 19 },
  { top: '88%', left: '74%', size: 7, delay: 6, dur: 16 },
  { top: '30%', left: '4%', size: 5, delay: 7, dur: 20 },
];

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="hero__wash" aria-hidden="true" />

      <Sprig className="hero__sprig hero__sprig--tl" />
      <Sprig className="hero__sprig hero__sprig--br" />

      {PARTICLES.map((p, i) => (
        <Sparkle
          key={i}
          className="hero__particle"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}

      <div className="hero__inner">
        <div className="hero__crest intro intro--1">
          <Wreath className="hero__wreath" />
          <div className="hero__logo">
            <img src={logo} alt="Escudo de la Institución Educativa CECONPAZ" width="160" height="160" />
          </div>
        </div>

        <p className="eyebrow intro intro--2">Invitación especial</p>

        <h1 className="hero__title intro intro--3">
          <span className="hero__title-small">Ceremonia de</span>
          <span className="hero__title-main">Graduación</span>
        </h1>

        <p className="hero__subtitle intro intro--4">
          <span className="hero__nowrap">Bachilleres Académicos</span>{' '}
          <span className="hero__nowrap">
            <span className="hero__dash">—</span> {event.promotion}
          </span>
        </p>

        <Divider className="hero__divider intro intro--4" />

        <p className="hero__quote intro intro--5">
          “Hoy celebramos los sueños que comenzaron en un aula, los esfuerzos que nos trajeron hasta
          aquí y el futuro que espera por ser conquistado.”
        </p>

        <div className="hero__actions intro intro--6">
          <a className="btn btn--primary" href="#detalles">
            Ver invitación
          </a>
          <a className="btn btn--ghost" href="#orden">
            Ver orden del día
          </a>
        </div>
      </div>

      <a className="hero__scroll intro intro--7" href="#mensaje" aria-label="Desplazarse al mensaje">
        <ChevronDown size={22} strokeWidth={1.5} />
      </a>
    </header>
  );
}
