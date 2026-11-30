import { useReveal } from '../hooks/useReveal.js';

/**
 * Envuelve contenido para que aparezca suavemente al hacer scroll.
 * `delay` en milisegundos permite escalonar elementos.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
