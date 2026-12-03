import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Frame from '../components/Frame.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { site } from '../data/site.js';

const family = [
  { name: 'Dale', note: 'Daughter of Jack and Helen, who took the business forward in 1991.' },
  { name: 'Richard', note: 'Dale’s husband, who has run the shop floor and the deliveries since.' },
  { name: 'Joan', note: 'Jack and Helen’s other daughter, who joined the family team.' },
  { name: 'Lori', note: 'Granddaughter of Jack and Helen, and the third generation here.' },
];

export default function Story() {
  useDocumentTitle(
    'Our Story',
    'Founded in 1970 by Raymond “Jack” and Helen Emmert, Burleson Monuments is still run by the same family — Dale, Richard, Joan and Lori.'
  );

  return (
    <>
      <PageHero
        eyebrow="Since 1970"
        title={
          <>
            Three generations, <em>one promise</em>.
          </>
        }
        lede="A small monument company in Burleson, opened by a husband and wife who believed that a memorial should be built better than it needs to be — and sold without any pressure at all."
        image="/images/story-workshop.jpg"
        alt="A craftsman finishing the face of a granite monument by hand"
        crumbs={[{ label: 'Our Story' }]}
      />

      <section className="section">
        <div className="shell story-grid">
          <div className="story-media">
            <Frame
              src="/images/story-family.jpg"
              alt="Granite samples and worn chisels on the bench of the Burleson workshop"
              className="story-frame story-frame--tall"
            />
            <Frame
              src="/images/story-workshop.jpg"
              alt="A craftsman cutting the face of a granite monument by hand"
              className="story-frame story-frame--small"
            />
            <span className="story-media-caption">
              Burleson, Texas · {site.founded}
            </span>
          </div>

          <div className="story-copy">
            <Reveal as="p" className="eyebrow">
              <span className="eyebrow-line" />
              How it began
            </Reveal>
            <Reveal as="h2" delay={1}>
              A husband, a wife,
              <br />
              <em>a workshop.</em>
            </Reveal>
            <Reveal as="p" className="story-intro" delay={2}>
              Burleson Monument Company was founded in 1970 by Raymond “Jack” and
              Helen Emmert. Jack’s extensive monument expertise and Helen’s
              business knowledge enabled them to create a company that was
              responsive to the needs and desires of their patrons.
            </Reveal>
            <Reveal as="p" className="story-intro mt-l" delay={3}>
              Their primary objective was to treat each client with respect and
              design a superior memorial at a reasonable price. Jack and Helen
              served their community for many years in various capacities — and
              when they finally retired, the standard they set did not retire
              with them.
            </Reveal>

            <Reveal as="p" className="story-pull" delay={4}>
              “Our family is proud of this legacy. We pledge to continue to treat
              our clients with fairness and compassion.”
              <span>— Dale, Richard, Lori &amp; Joan</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="shell">
          <header className="section-head section-head--split">
            <div>
              <Reveal as="p" className="eyebrow">
                <span className="eyebrow-line" />
                The years since
              </Reveal>
              <Reveal as="h2" delay={1}>
                A family business, <em>in the old sense</em>.
              </Reveal>
            </div>
            <Reveal as="p" className="section-lede" delay={2}>
              In 1991 Dale and Richard took over the daily operation of the
              business in order to continue the objectives Jack and Helen had
              established. Since then another daughter, Joan, and granddaughter
              Lori have joined the team.
            </Reveal>
          </header>

          <ol className="timeline">
            <Reveal as="li" delay={0}>
              <span className="timeline-year">1970</span>
              <div>
                <h3>A beginning on Ellison Street</h3>
                <p>
                  Jack and Helen open the doors with a single intention: a
                  superior memorial, at a reasonable price, designed with respect.
                </p>
              </div>
            </Reveal>
            <Reveal as="li" delay={1}>
              <span className="timeline-year">1991</span>
              <div>
                <h3>The second generation</h3>
                <p>
                  Dale and Richard take over the daily operation, keeping the same
                  craftsmen, the same standards and the same phone number.
                </p>
              </div>
            </Reveal>
            <Reveal as="li" delay={2}>
              <span className="timeline-year">Today</span>
              <div>
                <h3>Still family, still here</h3>
                <p>
                  Joan and Lori join Dale and Richard. Most of our memorial
                  consultants are second or third generation in the monument
                  business.
                </p>
              </div>
            </Reveal>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section-head section-head--center">
            <Reveal as="p" className="eyebrow eyebrow--center">
              <span className="eyebrow-line" />
              The people
            </Reveal>
            <Reveal as="h2" delay={1}>
              You will speak with <em>family</em>.
            </Reveal>
          </header>

          <div className="cards">
            {family.map((person, i) => (
              <Reveal className="person" delay={i} key={person.name}>
                <h3>{person.name}</h3>
                <p>{person.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="promise-glow" aria-hidden="true" />
        <div className="shell promise-inner">
          <div className="promise-head">
            <Reveal as="p" className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              Our mission
            </Reveal>
            <Reveal as="h2" delay={1}>
              To simplify the process, <em>without</em> simplifying the stone.
            </Reveal>
            <Reveal as="p" className="section-lede section-lede--light" delay={2}>
              … is to simplify the process of designing and ordering a cemetery
              memorial — without any sacrifice of quality, craftsmanship or
              selection. Our family has over 45 years of experience in the
              headstone industry, helping families create an everlasting
              expression of their devotion and love.
            </Reveal>
          </div>

          <Reveal as="div" className="badges" delay={3}>
            {site.memberships.map((member) => (
              <span key={member}>{member}</span>
            ))}
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
