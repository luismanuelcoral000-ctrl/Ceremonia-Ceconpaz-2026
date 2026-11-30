import Reveal from './Reveal.jsx';
import { Divider } from './Ornaments.jsx';

export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      <Divider className="section-divider" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
