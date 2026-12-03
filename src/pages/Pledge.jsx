import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { site } from '../data/site.js';

const pledges = [
  {
    title: 'No pressure, ever',
    body: 'We provide memorial information without any sales pressure. There is never an obligation to order, and no charge for a drawing or a conversation.',
  },
  {
    title: 'Guaranteed work',
    body: 'All of our gravestones are guaranteed. If something is not right — the lettering, the finish, the setting — we make it right.',
  },
  {
    title: 'Paperwork, handled',
    body: 'Cemeteries require forms, and those forms are nobody’s idea of a comfort. We obtain and complete them for you, free of charge.',
  },
  {
    title: 'Written proof',
    body: 'A written order confirmation and a computer-generated drawing come with every order. You will know exactly what is being cut before it is cut.',
  },
  {
    title: 'No surprise fees',
    body: 'Our prices are affordable and stated up front. Granite prices fluctuate annually, so we quote each memorial personally, and the figure you are given is the figure you pay.',
  },
  {
    title: 'Forty-eight states',
    body: 'From our office near I-35W, just south of Fort Worth, we extend the same service to families across the 48 contiguous states.',
  },
];

const plainly = [
  {
    title: 'The drawing comes first',
    body: 'No memorial is cut until a family has approved the drawing. Revisions cost nothing, and we would rather redraw five times than carve once wrongly.',
  },
  {
    title: 'The cemetery sets the limits',
    body: 'Size, foundation and setting are governed by the cemetery, not by us. We check those rules before quoting, so nothing is refused at the gate.',
  },
  {
    title: 'The stone is what we say it is',
    body: 'If a granite is not what you expected when the block arrives, tell us. We will show you alternatives before the work begins.',
  },
];

export default function Pledge() {
  useDocumentTitle(
    'Our Pledge',
    'Guaranteed work, no sales pressure, cemetery forms completed at no charge, written confirmation and a drawing with every order, and no surprise fees.'
  );

  return (
    <>
      <PageHero
        short
        eyebrow="Our pledge"
        title={
          <>
            What families can <em>count on</em>.
          </>
        }
        lede="Six promises we have kept since 1970. They are not marketing; they are the reason the same families come back, generation after generation."
        crumbs={[{ label: 'Our Pledge' }]}
      />

      <section className="promise">
        <div className="promise-glow" aria-hidden="true" />
        <div className="shell promise-inner">
          <ul className="pledges">
            {pledges.map((pledge, i) => (
              <Reveal as="li" delay={i % 3} key={pledge.title}>
                <h3>{pledge.title}</h3>
                <p>{pledge.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal as="div" className="badges" delay={2}>
            {site.memberships.map((member) => (
              <span key={member}>{member}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section-head section-head--split">
            <div>
              <Reveal as="p" className="eyebrow">
                <span className="eyebrow-line" />
                Said plainly
              </Reveal>
              <Reveal as="h2" delay={1}>
                The way we <em>work</em>.
              </Reveal>
            </div>
            <Reveal as="p" className="section-lede" delay={2}>
              Three things worth knowing before you order a memorial from anyone,
              including us.
            </Reveal>
          </header>

          <div className="cards">
            {plainly.map((item, i) => (
              <Reveal className="person" delay={i} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Ask us anything."
        copy="There is no question too small, and no obligation attached to the answer."
      />
    </>
  );
}
