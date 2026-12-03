import Frame from './Frame.jsx';

const shots = [
  { src: '/images/gallery-01.jpg', alt: 'Polished jet black companion marker', caption: 'Companion marker · jet black' },
  { src: '/images/gallery-02.jpg', alt: 'Georgia grey upright monument', caption: 'Upright monument · Georgia grey' },
  { src: '/images/gallery-03.jpg', alt: 'Laser-etched portrait memorial', caption: 'Laser-etched portrait' },
  { src: '/images/gallery-04.jpg', alt: 'Blue Pearl granite memorial bench', caption: 'Memorial bench · Blue Pearl' },
  { src: '/images/gallery-05.jpg', alt: 'Rose granite child memorial', caption: 'Child memorial · rose granite' },
  { src: '/images/gallery-06.jpg', alt: 'Bronze plaque set into a memorial wall', caption: 'Bronze plaque · memorial garden' },
];

/**
 * A strip of recent work. `count` keeps the same component usable as a
 * four-tile teaser on the home page and the full grid on the gallery page.
 */
export default function GalleryGrid({ count = shots.length }) {
  return (
    <div className="gallery-grid">
      {shots.slice(0, count).map((shot) => (
        <Frame
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          className="gallery-item"
        >
          <figcaption>{shot.caption}</figcaption>
        </Frame>
      ))}
    </div>
  );
}
