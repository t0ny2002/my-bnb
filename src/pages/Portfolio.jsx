import { memo, useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiHome,
  FiMapPin,
} from 'react-icons/fi';
import BookingModal from '../components/BookingModal';
import './Portfolio.css';

const PORTFOLIO = [
  {
    id: 'clarence',
    images: [
      '/portfolio/luxe-cbd-sanctuary-1.avif',
      '/portfolio/luxe-cbd-sanctuary-2.avif',
      '/portfolio/luxe-cbd-sanctuary-3.avif',
    ],
    address: 'Clarence St, Sydney NSW',
    alias: 'Luxe CBD Sanctuary',
  },
  {
    id: 'pyrmont',
    images: [
      '/portfolio/harbourside-hideaway-1.jpg',
      '/portfolio/harbourside-hideaway-2.jpg',
      '/portfolio/harbourside-hideaway-3.jpg',
    ],
    address: 'Pyrmont Street, Pyrmont NSW',
    alias: 'Harbourside Hideaway',
    profile: 'A quiet base in Pyrmont near the harbour.',
  },
  {
    id: 'signature-residence',
    images: [
      '/portfolio/signature-residence-1.jpg',
      '/portfolio/signature-residence-2.jpg',
      '/portfolio/signature-residence-3.jpg',
    ],
    address: 'Harbour St Haymarket',
    alias: 'The Signature Residence | CBD 3BR | Pool |',
  },
  {
    id: 'pyrmont-2',
    images: [
      '/portfolio/urban-horizon-suite-1.jpg',
      '/portfolio/urban-horizon-suite-2.jpg',
      '/portfolio/urban-horizon-suite-3.jpg',
    ],
    address: 'York St, Sydney NSW',
    alias: 'Urban Horizon Suite',
    profile: 'A city apartment with a pool in the building.',
  },
  {
    id: 'york-3',
    images: [
      '/portfolio/skyline-retreat-1.avif',
      '/portfolio/skyline-retreat-2.avif',
      '/portfolio/skyline-retreat-3.avif',
    ],
    address: 'York St, Sydney NSW',
    alias: 'Skyline Retreat',
  },
  {
    id: 'york-4',
    images: [
      '/portfolio/luxury-condo-cbd-1.avif',
      '/portfolio/luxury-condo-cbd-2.avif',
      '/portfolio/luxury-condo-cbd-3.avif',
    ],
    address: 'York St, Sydney NSW',
    alias: 'Luxury Condo CBD',
  },
];

const PortfolioCard = memo(function PortfolioCard({
  property,
  index,
  onRequestBooking,
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = property.images.length;
  const activeImage = property.images[activeSlide];

  const goToSlide = useCallback(
    (nextIndex) => {
      setActiveSlide((nextIndex + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handlePrev = useCallback(
    () => goToSlide(activeSlide - 1),
    [activeSlide, goToSlide]
  );

  const handleNext = useCallback(
    () => goToSlide(activeSlide + 1),
    [activeSlide, goToSlide]
  );

  const handleRequest = useCallback(
    () => onRequestBooking(property),
    [onRequestBooking, property]
  );

  return (
    <article className="portfolio-card">
      <div className="portfolio-card__media">
        {activeImage ? (
          <img
            src={activeImage}
            alt={`${property.alias} at ${property.address}`}
            className="portfolio-card__image"
            width="1400"
            height="875"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        ) : (
          <div className="portfolio-card__placeholder">
            <FiHome aria-hidden="true" />
            <span>Photos coming soon</span>
          </div>
        )}

        {totalSlides > 1 && (
          <>
            <div className="portfolio-card__controls">
              <button
                type="button"
                className="portfolio-card__nav"
                onClick={handlePrev}
                aria-label={`Previous image for ${property.alias}`}
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="portfolio-card__nav"
                onClick={handleNext}
                aria-label={`Next image for ${property.alias}`}
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>

            <div className="portfolio-card__dots" aria-label="Gallery position">
              {property.images.map((image, dotIndex) => (
                <button
                  key={image}
                  type="button"
                  className={`portfolio-card__dot${
                    dotIndex === activeSlide ? ' is-active' : ''
                  }`}
                  onClick={() => goToSlide(dotIndex)}
                  aria-label={`Show image ${dotIndex + 1} for ${property.alias}`}
                  aria-pressed={dotIndex === activeSlide}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="portfolio-card__body">
        <div>
          <p className="portfolio-card__kicker">
            <FiMapPin aria-hidden="true" />
            {property.address}
          </p>
          <h2>{property.alias}</h2>
          {property.profile && <p>{property.profile}</p>}
        </div>

        <button
          type="button"
          className="btn btn-primary portfolio-card__cta"
          onClick={handleRequest}
        >
          Enquire about this stay
          <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </article>
  );
});

export default function Portfolio() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const handleRequestBooking = useCallback((property) => {
    setSelectedProperty(property);
  }, []);

  const handleClose = useCallback(() => setSelectedProperty(null), []);

  return (
    <>
      <main
        className="portfolio-page page-intro"
        aria-labelledby="portfolio-heading"
      >
        <div className="page-shell">
          <header className="portfolio-list__header">
            <h1 id="portfolio-heading" className="page-heading">
              Stay in Sydney
            </h1>
            <p className="page-lead">
              Browse the apartments we manage in the CBD, Haymarket and Pyrmont.
            </p>
          </header>

          <div className="portfolio-grid">
            {PORTFOLIO.map((property, index) => (
              <PortfolioCard
                key={property.id}
                property={property}
                index={index}
                onRequestBooking={handleRequestBooking}
              />
            ))}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selectedProperty && (
          <BookingModal
            key={selectedProperty.id}
            property={selectedProperty}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </>
  );
}
