import { MapPin, CalendarDays, Clock } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Countdown from './Countdown.jsx';
import { event } from '../data/event.js';

export default function EventDetails() {
  const items = [
    { icon: MapPin, label: 'Lugar', value: event.place },
    { icon: CalendarDays, label: 'Fecha', value: event.dateLabel },
    { icon: Clock, label: 'Hora', value: event.timeLabel },
  ];

  return (
    <section className="section section--details" id="detalles" aria-labelledby="detalles-titulo">
      <div className="container">
        <SectionHeading
          id="detalles-titulo"
          eyebrow="Te esperamos"
          title="Detalles del evento"
        />

        <Reveal className="details">
          <div className="details__event">
            <span className="details__event-label">Evento</span>
            <p className="details__event-name">{event.name}</p>
          </div>

          <ul className="details__grid">
            {items.map(({ icon: Icon, label, value }) => (
              <li className="detail" key={label}>
                <span className="detail__icon">
                  <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <span className="detail__label">{label}</span>
                <span className="detail__value">{value}</span>
              </li>
            ))}
          </ul>

          <div className="details__countdown">
            <p className="details__countdown-title">Faltan</p>
            <Countdown iso={event.isoStart} />
          </div>
        </Reveal>

        <Reveal className="details__cta" delay={120}>
          <a className="btn btn--ghost" href="#orden">
            Ver orden del día
          </a>
        </Reveal>
      </div>
    </section>
  );
}
