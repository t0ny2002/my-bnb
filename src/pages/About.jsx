import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './About.css';

const PROPERTY_CARE = [
  [
    'Strata and the building',
    'We review the by-laws and short-stay requirements that apply to your address before we list.',
  ],
  [
    'Guest screening',
    'We check guests before arrival, set a no-party rule and use noise alerts to flag disturbances.',
  ],
  [
    'Between stays',
    'We organise linen and cleaning, check the property and follow up on repairs when needed.',
  ],
  [
    'Owner statements',
    'We send itemised monthly statements so you can see the income and expenses for your place.',
  ],
];

export default function About() {
  return (
    <main className="about-page" aria-labelledby="about-title">
      <section className="page-intro">
        <div className="page-shell about-intro">
          <div>
            <h1 id="about-title" className="page-heading">
              About Crownstone Quarters
            </h1>
            <p className="page-lead">
              We’re a Sydney short-stay operator. We work with apartment owners
              who want to let their place without also running the listing,
              fielding guest messages and arranging the cleaners.
            </p>
          </div>
          <figure>
            <img
              src="/portfolio/harris-street-1.jpg"
              alt="A living room and dining area in a Sydney apartment"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="about-care">
        <div className="page-shell about-care__layout">
          <div>
            <h2>How we look after your place</h2>
            <p>
              At the appraisal, we talk through how you use the property and
              which arrangement suits you. We offer a fixed-rent lease or manage
              short stays on your behalf.
            </p>
            <Link to="/how" className="text-link">
              See how it works <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <dl>
            {PROPERTY_CARE.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
