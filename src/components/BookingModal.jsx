import { useEffect, useMemo, useRef, useState } from 'react';
import {
  addDays,
  differenceInCalendarDays,
  format,
  parse,
  startOfDay,
} from 'date-fns';
import { enAU } from 'date-fns/locale/en-AU';
import { motion as Motion } from 'framer-motion';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import './BookingModal.css';
import { BLOCKED_DATE_RANGES } from '../config/blockedDates';

function expandRangesToDates(ranges) {
  const dates = [];
  for (const { start, end } of ranges) {
    const startDate = parse(start, 'yyyy-MM-dd', new Date());
    const endDate = parse(end, 'yyyy-MM-dd', new Date());
    for (let day = startDate; day <= endDate; day = addDays(day, 1)) {
      dates.push(day);
    }
  }
  return dates;
}

export default function BookingModal({ property, onClose }) {
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [hasSelectedDates, setHasSelectedDates] = useState(false);
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [range, setRange] = useState(() => [
    {
      startDate: startOfDay(new Date()),
      endDate: addDays(startOfDay(new Date()), 1),
      key: 'selection',
    },
  ]);

  const disabledDates = useMemo(
    () =>
      expandRangesToDates(
        BLOCKED_DATE_RANGES[property.id] ?? BLOCKED_DATE_RANGES.default
      ),
    [property.id]
  );

  const [{ startDate, endDate }] = range;
  const checkIn = hasSelectedDates ? format(startDate, 'd MMM yyyy') : '';
  const checkOut = hasSelectedDates ? format(endDate, 'd MMM yyyy') : '';
  const nights = hasSelectedDates
    ? differenceInCalendarDays(endDate, startDate)
    : 0;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href]'
        )
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut || !name || !email) {
      setError('Please fill in all required fields.');
      return;
    }
    if (nights <= 0) {
      setError('Check-out must be after check-in.');
      return;
    }
    if (!Number.isInteger(guests) || guests < 1) {
      setError('Enter the number of guests.');
      return;
    }

    // FAKE submission – replace this with real API / email later
    console.log('Fake booking submitted:', {
      property: property.title || property.alias || property.address,
      checkIn,
      checkOut,
      guests,
      name,
      email,
      notes,
      nights,
    });

    setSubmitted(true);
  }

  if (!property) return null;

  return (
    <Motion.div
      className="booking-backdrop"
      onClick={onClose}
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <Motion.div
        ref={modalRef}
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 48, scale: 0.94, rotateX: -8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 28, scale: 0.97, rotateX: 4 }}
        transition={{
          type: 'spring',
          stiffness: 330,
          damping: 30,
          mass: 0.8,
        }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="booking-close"
          aria-label="Close booking request"
          onClick={onClose}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h2 id="booking-modal-title" className="booking-title">
              Enquire about this stay
            </h2>
            <p className="booking-subtitle">
              {property.title || property.alias || property.address}
            </p>

            <div className="booking-calendar">
              <DateRange
                ranges={range}
                onChange={({ selection }) => {
                  setRange([selection]);
                  setHasSelectedDates(true);
                }}
                moveRangeOnFirstSelection={false}
                months={1}
                minDate={startOfDay(new Date())}
                disabledDates={disabledDates}
                showDateDisplay={false}
                locale={enAU}
                ariaLabels={{
                  prevButton: 'Previous month',
                  nextButton: 'Next month',
                  monthPicker: 'Select month',
                  yearPicker: 'Select year',
                }}
                rangeColors={['#32635c']}
              />
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-row booking-row--summary">
                <div>
                  <strong>Check-in:</strong>{' '}
                  {checkIn || <span className="muted">select a date</span>}
                </div>
                <div>
                  <strong>Check-out:</strong>{' '}
                  {checkOut || <span className="muted">select a date</span>}
                </div>
                <div>
                  <strong>Nights:</strong> {nights}
                </div>
              </div>

              <div className="booking-row">
                <label>
                  Guests
                  <input
                    type="number"
                    min={1}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="booking-row">
                <label>
                  Name<span>*</span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  Email<span>*</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
              </div>

              <label className="booking-notes-label">
                Notes
                <textarea
                  placeholder="Tell us about your trip…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </label>

              {error && <p className="booking-error">{error}</p>}

              <button type="submit" className="btn btn-primary">
                Send enquiry
              </button>
            </form>
          </>
        ) : (
          <div className="booking-success">
            <h2 id="booking-modal-title">Enquiry sent</h2>
            <p>
              Thanks, {name.split(' ')[0] || 'there'}! We’ve received your
              request for{' '}
              <strong>
                {property.title || property.alias || property.address}
              </strong>
              .
            </p>
            <p>
              We’ll review availability for {nights} night
              {nights === 1 ? '' : 's'} from <strong>{checkIn}</strong> to{' '}
              <strong>{checkOut}</strong> and get back to you at{' '}
              <strong>{email}</strong>.
            </p>
            <button className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </Motion.div>
    </Motion.div>
  );
}
