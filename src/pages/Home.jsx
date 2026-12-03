import { Link } from 'react-router-dom';
import Motes from '../components/Motes.jsx';
import Reveal from '../components/Reveal.jsx';
import Frame from '../components/Frame.jsx';
import Marquee from '../components/Marquee.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { memorials } from '../data/memorials.js';
import { site } from '../data/site.js';

const featured = memorials.slice(0, 3);

const promises = [
  {
    title: 'No pressure, ever',
    body: 'Memorial information without any sales pressure, and never an obligation to order.',
  },
  {
    title: 'Guaranteed work',
    body: 'All of our gravestones are guaranteed. If something is not right, we make it right.',
  },
  {
    title: 'Paperwork, handled',
    body: 'We obtain and complete the required cemetery forms for you, free of charge.',
  },
];

const steps = [
  {
    title: 'Tell us their story',
    body: 'Names, dates, the verse that keeps surfacing in your mind. There is no wrong place to begin.',
  },
  {
    title: 'Choose the stone',
    body: 'Granite color, shape, size and finish — from a stock design or drawn from scratch.',
  },
  {
    title: 'See it before it is carved',
    body: 'Every order includes a written confirmation and a computer-generated drawing.',
  },
  {
    title: 'We handle the cemetery',
    body: 'We obtain and complete the required cemetery forms, and deliver to 48 states.',
  },
];

export default function Home() {
  useDocumentTitle(
    null,
    'Family owned since 1970. Granite and bronze markers, upright monuments, memorial benches, cremation memorials and laser etching. Burleson, Texas.'
  );

  return (
    <>
      <section className="hero">
        <Frame
          src="/images/hero-light.jpg"
          alt="Late afternoon light falling across polished granite memorials"
          className="hero-media"
          quiet
          eager
        />
        <div className="hero-veil" aria-hidden="true" />
        <Motes />

        <div className="shell hero-inner">
          <p className="hero-eyebrow">Burleson, Texas · Family owned since 1970</p>
          <h1 className="hero-title">
            <span>An everlasting expression</span>
            <span>
              of <em>devotion</em> and love.
            </span>
          </h1>
          <p className="hero-lede">
            For more than fifty years, three generations of our family have helped
            families turn memory into something you can touch — one stone, one
            story at a time.
          </p>
          <div className="hero-cta">
            <Link className="btn btn--brass" to="/process">
              Begin a Memorial
            </Link>
            <Link className="btn btn--ghost" to="/story">
              Our Story
            </Link>
          </div>
        </div>

        <a className="scroll-cue" href="#intro" aria-label="Scroll to content">
          <span className="scroll-cue-line" aria-hidden="true" />
          <span className="scroll-cue-text">Scroll</span>
        </a>
      </section>

      <section className="prologue" id="intro">
        <Reveal className="shell prologue-inner">
          <svg className="ornament" viewBox="0 0 240 14" aria-hidden="true">
            <path d="M4 7h96" />
            <circle cx="120" cy="7" r="2.8" />
            <path d="M140 7h96" />
          </svg>
          <blockquote>
            A memorial does not mark a loss. It marks a life — and quietly
            promises that it will not be forgotten.
          </blockquote>
          <p className="prologue-attr">The Emmert family, since 1970</p>
        </Reveal>
      </section>

      <section className="section section--paper2">
        <div className="shell story-grid">
          <div className="story-media">
            <Frame
              src="/images/story-workshop.jpg"
              alt="A craftsman finishing the face of a granite monument by hand"
              className="story-frame story-frame--tall"
            />
            <Frame
              src="/images/story-family.jpg"
              alt="Granite samples and worn chisels on the bench of the Burleson workshop"
              className="story-frame story-frame--small"
            />
            <span className="story-media-caption">
              Est. 1970 · 216 East Ellison St.
            </span>
          </div>

          <div className="story-copy">
            <Reveal as="p" className="eyebrow">
              <span className="eyebrow-line" />
              Our story
            </Reveal>
            <Reveal as="h2" delay={1}>
              Three generations.
              <br />
              <em>One promise.</em>
            </Reveal>
            <Reveal as="p" className="story-intro" delay={2}>
              In 1970, Raymond “Jack” and Helen Emmert opened a small monument
              company in Burleson with a simple intention: treat every family
              with respect, and build better than anyone expected for the price.
            </Reveal>

            <ul className="timeline">
              <Reveal as="li" delay={3}>
                <span className="timeline-year">1970</span>
                <div>
                  <h3>A beginning</h3>
                  <p>
                    Jack’s knowledge of stone and Helen’s head for business made a
                    company that listened first and carved second.
                  </p>
                </div>
              </Reveal>
              <Reveal as="li" delay={4}>
                <span className="timeline-year">1991</span>
                <div>
                  <h3>A handoff</h3>
                  <p>
                    Their daughter Dale and son-in-law Richard took over the daily
                    work, carrying the same standard into a new decade.
                  </p>
                </div>
              </Reveal>
              <Reveal as="li" delay={5}>
                <span className="timeline-year">Today</span>
                <div>
                  <h3>A family, still</h3>
                  <p>
                    Joan and granddaughter Lori have since joined Dale and Richard.
                    Most of our consultants are second — and third — generation.
                  </p>
                </div>
              </Reveal>
            </ul>

            <Reveal as="p" className="story-pull" delay={6}>
              “Our family is proud of this legacy. We pledge to continue to treat
              our clients with fairness and compassion.”
              <span>— Dale, Richard, Lori &amp; Joan</span>
            </Reveal>

            <Reveal delay={7}>
              <Link className="text-link" to="/story">
                Read the full story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section-head section-head--split">
            <div>
              <Reveal as="p" className="eyebrow">
                <span className="eyebrow-line" />
                What we create
              </Reveal>
              <Reveal as="h2" delay={1}>
                A stone for every <em>story</em>.
              </Reveal>
            </div>
            <Reveal as="p" className="section-lede" delay={2}>
              Choose from our extensive selection of stock designs, or let our
              designers draw something that has never existed before. Every
              memorial is guaranteed, and every price is quoted plainly.
            </Reveal>
          </header>

          <div className="cards">
            {featured.map((memorial, i) => (
              <Reveal
                as={Link}
                to={`/memorials/${memorial.slug}`}
                className="card"
                delay={i}
                key={memorial.slug}
              >
                <Frame
                  className="card-frame"
                  src={memorial.image}
                  alt={memorial.alt}
                />
                <div className="card-body">
                  <h3>{memorial.name}</h3>
                  <p>{memorial.tagline}</p>
                  <span className="card-more">View</span>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="also">
            <Link to="/memorials">All memorials &amp; options</Link>
          </p>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="shell">
          <header className="section-head section-head--split">
            <div>
              <Reveal as="p" className="eyebrow">
                <span className="eyebrow-line" />
                Recently placed
              </Reveal>
              <Reveal as="h2" delay={1}>
                Quiet work, <em>standing</em>.
              </Reveal>
            </div>
            <Reveal as="p" className="section-lede" delay={2}>
              A small selection of the memorials that leave our workshop. Each
              began as a conversation, and a drawing approved by a family.
            </Reveal>
          </header>

          <GalleryGrid count={4} />

          <p className="note-line">
            <Link className="text-link" to="/gallery">
              See the gallery
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section-head section-head--center">
            <Reveal as="p" className="eyebrow eyebrow--center">
              <span className="eyebrow-line" />
              How it works
            </Reveal>
            <Reveal as="h2" delay={1}>
              Four unhurried <em>steps</em>.
            </Reveal>
            <Reveal as="p" className="section-lede" delay={2}>
              There is no wrong place to begin, and no obligation to order. We
              will tell you what things cost before you decide anything.
            </Reveal>
          </header>

          <ol className="steps">
            {steps.map((step, i) => (
              <Reveal as="li" className="step" delay={i} key={step.title}>
                <span className="step-num">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <p className="note-line center">
            <Link className="text-link" to="/process">
              The full ordering process
            </Link>
          </p>
        </div>
      </section>

      <section className="promise">
        <div className="promise-glow" aria-hidden="true" />
        <div className="shell promise-inner">
          <div className="promise-head">
            <Reveal as="p" className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              Our pledge
            </Reveal>
            <Reveal as="h2" delay={1}>
              What families can <em>count on</em>.
            </Reveal>
            <Reveal as="p" className="section-lede section-lede--light" delay={2}>
              Ordering a memorial can be a stressful thing to do. Our work is to
              make it simpler — without any sacrifice of quality, craftsmanship
              or selection.
            </Reveal>
          </div>

          <ul className="pledges">
            {promises.map((promise, i) => (
              <Reveal as="li" delay={i} key={promise.title}>
                <h3>{promise.title}</h3>
                <p>{promise.body}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal as="div" className="badges" delay={3}>
            {site.memberships.slice(0, 3).map((member) => (
              <span key={member}>{member}</span>
            ))}
          </Reveal>

          <p className="note-line">
            <Link className="text-link" to="/pledge">
              Read our full pledge
            </Link>
          </p>
        </div>
      </section>

      <Marquee />

      <CTABand />
    </>
  );
}
