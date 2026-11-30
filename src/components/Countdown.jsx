import { useEffect, useState } from 'react';

function diff(target) {
  const ms = Math.max(0, target - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function Countdown({ iso }) {
  const target = new Date(iso).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (t.done) {
    return (
      <p className="countdown__done">
        ¡Llegó el gran día! Gracias por celebrar con nosotros.
      </p>
    );
  }

  const units = [
    { value: t.days, label: t.days === 1 ? 'Día' : 'Días' },
    { value: pad(t.hours), label: 'Horas' },
    { value: pad(t.minutes), label: 'Min' },
    { value: pad(t.seconds), label: 'Seg' },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Tiempo restante para la ceremonia">
      {units.map((u) => (
        <div className="countdown__unit" key={u.label}>
          <span className="countdown__value">{u.value}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
