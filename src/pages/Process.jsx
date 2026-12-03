import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { site } from '../data/site.js';

const steps = [
  {
    title: 'Tell us their story',
    body: 'Names, dates, the verse that keeps surfacing in your mind. Bring photographs if you have them, or a letter in their handwriting. There is no wrong place to begin, and no obligation to order when you first visit.',
  },
  {
    title: 'Choose the stone',
    body: 'Granite color, shape, size and finish. You can work from our extensive selection of stock designs, or have something drawn from scratch. We quote the price plainly, and granite prices fluctuate annually, so each memorial is quoted personally rather than from a list.',
  },
  {
    title: 'See it before it is carved',
    body: 'Every order includes a written confirmation and a computer-generated drawing. You will see the lettering, the spacing and the proportions at true scale. Nothing is cut until you say yes, and revisions to the drawing cost nothing.',
  },
  {
    title: 'We handle the cemetery',
    body: 'Cemeteries have their own rules about size, foundation and setting. We obtain and complete the required cemetery forms for you at no extra charge, coordinate the foundation, and deliver to any of the 48 contiguous states.',
  },
];

const needFromYou = [
  'The design you have chosen, or an idea of it',
  'The granite color you prefer',
  'The inscription — names, dates, verses, emblems',
  'The name of the cemetery',
];

const options = [
  'A flower vase, integral or removable',
  'A memorial portrait, laser etched',
  'Custom carving or an emblem',
  'A cremation compartment',
];

const faqs = [
  {
    q: 'How much does a memorial cost?',
    a: 'It depends on the size, the granite and the amount of carving. Granite prices fluctuate annually, so we quote each memorial personally rather than publishing a list that would soon be wrong. Call us with an idea of what you want and we will give you a straight figure.',
  },
  {
    q: 'Do I have to decide everything at once?',
    a: 'No. Most families begin with the name and the dates, and settle the verse later. The drawing can be revised as many times as you need, at no charge.',
  },
  {
    q: 'Will you deal with the cemetery for me?',
    a: 'Yes. We obtain and complete the required cemetery forms at no extra charge, and we check the rules on size and foundation before anything is cut.',
  },
  {
    q: 'How long does it take?',
    a: 'It varies with the design, the granite, the cemetery and the weather. Once the drawing is approved we will give you an honest estimate in writing, and tell you if anything changes.',
  },
  {
    q: 'Do you deliver outside Texas?',
    a: 'We do. From our office near I-35W, just south of Fort Worth, we serve families across the 48 contiguous states.',
  },
  {
    q: 'Can I see the design before it is cut?',
    a: 'Always. A computer-generated drawing and a written order confirmation come with every order. Nothing is cut until you approve it.',
  },
];

export default function Process() {
  useDocumentTitle(
    'How It Works',
    'Four unhurried steps: tell us their story, choose the stone, approve the drawing, and we handle the cemetery forms at no extra charge.'
  );

  return (
    <>
      <PageHero
        short
        eyebrow="How it works"
        title={
          <>
            Four unhurried <em>steps</em>.
          </>
        }
        lede="Ordering a memorial can be a stressful thing to do. Our work is to make it simpler — without any sacrifice of quality, craftsmanship or selection."
        crumbs={[{ label: 'How It Works' }]}
      />

      <section className="section">
        <div className="shell">
          <ol className="process-list">
            {steps.map((step, i) => (
              <Reveal as="li" className="process-item" delay={i} key={step.title}>
                <span className="process-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="shell two-col">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              What we need
            </p>
            <h2 className="subhead">Four things, to begin.</h2>
            <p className="body-text">
              Bring these if you have them. If you have none of them, come anyway
              and we will work it out together.
            </p>
            <ul className="includes">
              {needFromYou.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={1}>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Available with most memorials
            </p>
            <h2 className="subhead">The details that make it theirs.</h2>
            <p className="body-text">
              None of these are required. They are simply the things families
              most often ask for once the stone is chosen.
            </p>
            <ul className="includes">
              {options.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section-head section-head--center">
            <Reveal as="p" className="eyebrow eyebrow--center">
              <span className="eyebrow-line" />
              Questions
            </Reveal>
            <Reveal as="h2" delay={1}>
              Asked, and <em>answered</em>.
            </Reveal>
            <Reveal as="p" className="section-lede" delay={2}>
              If your question is not here, the telephone is the fastest way to an
              answer: {site.phoneTollFree}, toll free.
            </Reveal>
          </header>

          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
