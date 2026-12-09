import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowDownRight,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiKey,
  FiMapPin,
  FiMinus,
  FiPlus,
} from 'react-icons/fi';
import './Home.css';

const SERVICES = [
  {
    title: 'Set the place up for guests',
    text: 'We walk through the property with you, check what the building allows and organise styling, photography and the listing.',
  },
  {
    title: 'Look after every stay',
    text: 'We handle guest screening, check-in, cleaning and linen. If the keys go missing or something needs fixing, guests call us.',
  },
  {
    title: 'Keep you across the numbers',
    text: 'We adjust nightly rates as demand changes and send itemised monthly statements, so you can see what came in and where it went.',
  },
];

const FAQS = [
  {
    question: 'Can I short-let an apartment in a strata building?',
    answer:
      'It depends on the building and the property. We start by reviewing the strata by-laws and the short-stay requirements that apply to your address. Bring any by-laws or building information you have to the appraisal.',
  },
  {
    question: 'How do you look after the property between stays?',
    answer:
      'We screen guests, set a no-party rule and use noise monitoring to pick up disturbances early. We arrange cleaning and linen between stays and coordinate maintenance when something needs attention.',
  },
  {
    question: 'Who pays for utilities and day-to-day upkeep?',
    answer:
      'We agree on who covers utilities, consumables and minor repairs before we start. The details depend on the agreement you choose.',
  },
  {
    question: 'What happens if bookings are quiet?',
    answer:
      'Under a guaranteed rent agreement, you receive the rent set out in your lease. Under a management agreement, your payout depends on the bookings and expenses for that month.',
  },
];

const money = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  maximumFractionDigits: 0,
});

function RentEstimator() {
  const [rate, setRate] = useState(240);
  const [occupancy, setOccupancy] = useState(72);
  const [fee, setFee] = useState(18);

  const nights = Math.round((occupancy / 100) * 30);
  const gross = rate * nights;
  const managed = Math.round(gross * ((100 - fee) / 100));
  const fixedIllustration = Math.round(gross * 0.7);

  return (
    <section id="calc" className="home-band estimate" aria-labelledby="calc-h">
      <div className="home-shell estimate__layout">
        <div className="estimate__intro">
          <h2 id="calc-h">Run the numbers</h2>
          <p>
            Try a few scenarios to see how nightly rates, booked nights and the
            management fee affect the monthly total.
          </p>
          <Link to="/contact" className="text-link">
            Get an appraisal for your address{' '}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="estimate__calculator">
          <div className="estimate__inputs">
            <div>
              <label htmlFor="rate">
                Nightly rate{' '}
                <output htmlFor="rate">{money.format(rate)}</output>
              </label>
              <input
                id="rate"
                type="range"
                min="120"
                max="700"
                step="10"
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                aria-valuetext={`${rate} Australian dollars`}
              />
            </div>
            <div>
              <label htmlFor="occupancy">
                Occupancy <output htmlFor="occupancy">{occupancy}%</output>
              </label>
              <input
                id="occupancy"
                type="range"
                min="40"
                max="95"
                value={occupancy}
                onChange={(event) => setOccupancy(Number(event.target.value))}
                aria-valuetext={`${occupancy} percent`}
              />
            </div>
            <div>
              <label htmlFor="fee">
                Management fee <output htmlFor="fee">{fee}%</output>
              </label>
              <input
                id="fee"
                type="range"
                min="12"
                max="25"
                value={fee}
                onChange={(event) => setFee(Number(event.target.value))}
                aria-valuetext={`${fee} percent`}
              />
            </div>
          </div>

          <dl className="estimate__results">
            <div>
              <dt>Booked nights per month</dt>
              <dd>{nights}</dd>
            </div>
            <div>
              <dt>Gross booking income</dt>
              <dd>{money.format(gross)}</dd>
            </div>
            <div>
              <dt>After management fee</dt>
              <dd>{money.format(managed)}</dd>
            </div>
            <div>
              <dt>Fixed-rent illustration</dt>
              <dd>{money.format(fixedIllustration)}</dd>
            </div>
          </dl>
          <p className="estimate__note">
            This example uses a 30-day month and excludes expenses other than
            the management fee. The fixed-rent illustration assumes 70% of gross
            booking income. Any rent offer is quoted separately.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="home" aria-labelledby="hero-title">
      <section className="home-hero">
        <div className="home-shell home-hero__layout">
          <div className="home-hero__copy">
            <h1 id="hero-title">
              Airbnb management <em>in Sydney.</em>
            </h1>
            <p>
              We’re Crownstone Quarters. We get your place ready for guests,
              look after the bookings and handle the changeovers.
            </p>
            <div className="home-hero__actions">
              <Link to="/contact" className="btn btn-primary">
                Get a free appraisal <FiArrowRight aria-hidden="true" />
              </Link>
              <a href="#how" className="text-link">
                Compare your options <FiArrowDownRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="home-hero__photos">
            <figure className="home-hero__photo-main">
              <img
                src="/portfolio/harbourside-hideaway-1.jpg"
                alt="A sunlit living room at Harbourside Hideaway in Pyrmont"
                fetchPriority="high"
                decoding="async"
              />
            </figure>
            <figure className="home-hero__photo-top">
              <img
                src="/portfolio/urban-horizon-suite-1.jpg"
                alt="An outdoor pool among Sydney CBD buildings at dusk"
                decoding="async"
              />
            </figure>
            <figure className="home-hero__photo-bottom">
              <img
                src="/portfolio/urban-horizon-suite-2.jpg"
                alt="An interior at Urban Horizon Suite in the Sydney CBD"
                decoding="async"
              />
            </figure>
            <Link to="/portfolio" className="home-hero__photo-link">
              <FiMapPin aria-hidden="true" /> View our Sydney stays{' '}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="home-quick-links">
        <nav className="home-shell" aria-label="Explore Crownstone Quarters">
          <a href="#calc">
            <FiCalendar aria-hidden="true" />
            <span>
              <strong>Estimate your rental income</strong>
              <small>Try the monthly calculator</small>
            </span>
            <FiArrowRight aria-hidden="true" />
          </a>
          <Link to="/portfolio">
            <FiKey aria-hidden="true" />
            <span>
              <strong>Looking for a place to stay?</strong>
              <small>Browse apartments in Sydney</small>
            </span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </div>

      <section id="why" className="home-band home-services">
        <div className="home-shell home-services__layout">
          <figure className="home-services__photo">
            <img
              src="/portfolio/harbourside-hideaway-2.jpg"
              alt="A made-up bed ready for guests at Harbourside Hideaway"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Harbourside Hideaway, Pyrmont</figcaption>
          </figure>
          <div>
            <h2>What we take off your plate</h2>
            <ul className="home-services__list">
              {SERVICES.map(({ title, text }) => (
                <li key={title}>
                  <FiCheck aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/how" className="text-link">
              See how we get your place ready{' '}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="how" className="home-band home-options">
        <div className="home-shell">
          <h2>Two ways to let your place</h2>
          <div className="home-options__grid">
            <article>
              <h3>Guaranteed rent</h3>
              <p>
                We lease the property from you for an agreed term and pay the
                rent set out in the lease. We handle the short stays.
              </p>
            </article>
            <article>
              <h3>Short-stay management</h3>
              <p>
                We host on your behalf and charge a management fee. Your income
                varies with bookings and expenses, and we send you a monthly
                statement.
              </p>
            </article>
          </div>
          <Link to="/contact" className="text-link">
            Talk through both options <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <RentEstimator />

      <section id="faq" className="home-band home-faq">
        <div className="home-shell home-faq__layout">
          <div>
            <h2>Before you hand over the keys</h2>
            <Link to="/contact" className="text-link">
              Ask us about your place <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div>
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div className="home-faq__item" key={question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      {question}
                      {isOpen ? (
                        <FiMinus aria-hidden="true" />
                      ) : (
                        <FiPlus aria-hidden="true" />
                      )}
                    </button>
                  </h3>
                  <p id={panelId} hidden={!isOpen}>
                    {answer}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
