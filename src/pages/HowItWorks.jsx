import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import './HowItWorks.css';

const STEPS = [
  {
    title: 'Walk through the property',
    description:
      'We look at the apartment, where it sits in the market, how guests would get in and anything the building requires.',
    checklist: [
      'Property walkthrough',
      'Strata and short-stay requirements',
      'Rental appraisal',
    ],
  },
  {
    title: 'Choose an agreement',
    description:
      'We talk through a fixed-rent lease and a short-stay management agreement, including who covers utilities, repairs and setup.',
    checklist: [
      'Guaranteed rent or management',
      'Agreed fees and expenses',
      'Responsibilities in writing',
    ],
  },
  {
    title: 'Get it ready for guests',
    description:
      'We organise the furnishing plan and photography and set up access, house rules and guest screening.',
    checklist: [
      'Furnishings and styling',
      'Listing photography',
      'Guest access and house rules',
    ],
  },
  {
    title: 'Put the listing live',
    description:
      'We write and publish the listing and adjust nightly rates around demand, weekday stays and Sydney’s busier periods.',
    checklist: [
      'Listing and booking calendar',
      'Nightly rates',
      'Guest screening',
    ],
  },
  {
    title: 'Run the stays',
    description:
      'We answer guest messages, coordinate check-ins, organise cleaning and linen, and deal with issues as they come up.',
    checklist: [
      'Guest support',
      'Cleaning and linen',
      'Maintenance coordination',
    ],
  },
  {
    title: 'Report back to you',
    description:
      'We send an itemised monthly statement and review how the property is doing, including upcoming dates and any changes worth making.',
    checklist: ['Monthly statements', 'Owner payouts', 'Calendar planning'],
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const step = STEPS[activeStep];

  return (
    <main className="how-page" aria-labelledby="how-title">
      <section className="page-intro">
        <div className="page-shell how-intro">
          <div>
            <h1 id="how-title" className="page-heading">
              How it works
            </h1>
            <p className="page-lead">
              It starts with a walkthrough. From there, we agree on the terms,
              get the place ready and look after each guest stay.
            </p>
            <div className="how-intro__actions">
              <Link className="btn btn-primary" to="/contact">
                Get an appraisal <FiArrowRight aria-hidden="true" />
              </Link>
              <a href="#process" className="text-link">
                See the steps
              </a>
            </div>
          </div>
          <img
            src="/portfolio/harbourside-hideaway-1.jpg"
            alt="Living room at a Pyrmont apartment managed by Crownstone Quarters"
            decoding="async"
          />
        </div>
      </section>

      <section
        id="process"
        className="how-process"
        aria-label="Process details"
      >
        <div className="page-shell how-process__layout">
          <nav className="how-stepper" aria-label="Process steps">
            <ol>
              {STEPS.map(({ title }, index) => (
                <li key={title}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-controls="how-step-detail"
                    aria-current={index === activeStep ? 'step' : undefined}
                  >
                    <span aria-hidden="true">{index + 1}</span>
                    {title}
                    <FiArrowRight aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <article
            id="how-step-detail"
            className="how-detail"
            aria-live="polite"
          >
            <h2>{step.title}</h2>
            <p>{step.description}</p>
            <ul>
              {step.checklist.map((item) => (
                <li key={item}>
                  <FiCheck aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
