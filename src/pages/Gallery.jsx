import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';
import Marquee from '../components/Marquee.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function Gallery() {
  useDocumentTitle(
    'Gallery',
    'A selection of granite markers, upright monuments, memorial benches, bronze plaques and laser-etched portraits made in our Burleson workshop.'
  );

  return (
    <>
      <PageHero
        short
        eyebrow="Recently placed"
        title={
          <>
            Quiet work, <em>standing</em>.
          </>
        }
        lede="A small selection of the memorials that leave our workshop. Each began as a conversation, and a drawing approved by a family."
        crumbs={[{ label: 'Gallery' }]}
      />

      <section className="section">
        <div className="shell">
          <GalleryGrid />
          <Reveal as="p" className="also" delay={1}>
            Every memorial on this page is one of a kind. Yours will be drawn from
            scratch.
          </Reveal>
        </div>
      </section>

      <Marquee />

      <CTABand
        title="Your family’s stone could be next."
        copy="Bring a photograph, a verse, or simply a name. The drawing costs nothing, and there is no obligation."
      />
    </>
  );
}
