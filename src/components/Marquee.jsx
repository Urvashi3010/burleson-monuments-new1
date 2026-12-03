import { Fragment } from 'react';

const words = [
  'Headstones',
  'Monuments',
  'Grave Markers',
  'Memorial Benches',
  'Bronze Plaques',
  'Laser Etching',
  'Cremation Memorials',
];

/** A slow, quiet ribbon of what the workshop makes. Decorative only. */
export default function Marquee() {
  const run = [...words, ...words];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {run.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span>{word}</span>
            <i>·</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
