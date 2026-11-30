import { ArrowUp } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { Mortarboard, Sparkle, Wreath } from './Ornaments.jsx';
import { event } from '../data/event.js';

// Birretes que suben suavemente ("lluvia de birretes")
const CAPS = [
  { left: '8%', size: 26, delay: 0, dur: 13, rot: -14 },
  { left: '22%', size: 18, delay: 4, dur: 15, rot: 10 },
  { left: '74%', size: 22, delay: 2, dur: 14, rot: -8 },
  { left: '90%', size: 16, delay: 6, dur: 16, rot: 16 },
  { left: '52%', size: 14, delay: 8, dur: 17, rot: -20 },
];

export default function Footer() {
  return (
    <footer className="closing" id="cierre">
      <div className="closing__sky" aria-hidden="true">
        {CAPS.map((c, i) => (
          <Mortarboard
            key={i}
            className="closing__cap"
            style={{
              left: c.left,
              width: c.size,
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.dur}s`,
              '--rot': `${c.rot}deg`,
            }}
          />
        ))}
      </div>

      <div className="container container--narrow closing__inner">
        <Reveal className="closing__emblem">
          <Wreath className="closing__wreath" />
          <Mortarboard className="closing__mortarboard" />
        </Reveal>

        <Reveal as="blockquote" className="closing__quote" delay={80}>
          Los sueños no terminan con una graduación; apenas comienzan a tomar vuelo.
        </Reveal>

        <Reveal as="p" className="closing__thanks" delay={160}>
          Gracias por acompañarnos a celebrar este momento tan especial.
        </Reveal>

        <Reveal className="closing__sign" delay={240}>
          <Sparkle className="closing__sparkle" />
          <p>
            <span>{event.promotion}</span>
            <span>
              <span aria-hidden="true">—</span> {event.institution}
            </span>
          </p>
          <Sparkle className="closing__sparkle" />
        </Reveal>

        <a className="closing__top" href="#inicio">
          <ArrowUp size={16} strokeWidth={1.6} aria-hidden="true" />
          Volver al inicio
        </a>
      </div>
    </footer>
  );
}
