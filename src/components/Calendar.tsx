import { useMemo, useRef, useState } from 'react';
import { Reveal } from './motion/Reveal';
import { events, type CalendarEvent } from '../data/events';
import { downloadMonthPdf } from '../lib/pdf';
import { SubscribeDialog } from './CalendarSubscribeDialog';

const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
];
const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const pad = (n: number) => String(n).padStart(2, '0');
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// The calendar can't go back past the month of the earliest event.
const earliestDate = events.reduce<string | null>((min, e) => (min === null || e.date < min ? e.date : min), null);
const earliestIndex = earliestDate
  ? Number(earliestDate.slice(0, 4)) * 12 + (Number(earliestDate.slice(5, 7)) - 1)
  : null;

/** "6:00 PM – 7:30 PM", "6:00 PM", or "All day" when no time is given. */
const timeLabel = (event: CalendarEvent) =>
  event.time ? (event.endTime ? `${event.time} – ${event.endTime}` : event.time) : 'All day';

/* ---------- page ---------- */

export function Calendar() {
  const today = new Date();
  const startIndex = Math.max(today.getFullYear() * 12 + today.getMonth(), earliestIndex ?? -Infinity);
  const [month, setMonth] = useState(startIndex % 12);
  const [year, setYear] = useState(Math.floor(startIndex / 12));
  const atEarliest = earliestIndex !== null && year * 12 + month <= earliestIndex;
  // The event whose box is expanded (click again to collapse).
  const [selected, setSelected] = useState<{ id: string; event: CalendarEvent } | null>(null);

  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const subscribeBtn = useRef<HTMLButtonElement>(null);

  const closeSubscribe = () => {
    setSubscribeOpen(false);
    subscribeBtn.current?.focus();
  };

  // Saves the month on screen straight to the device as NSC_<Month>.pdf.
  const saveAsPdf = () => {
    void downloadMonthPdf(year, month, monthName, events);
  };

  const monthName = MONTHS[month][0] + MONTHS[month].slice(1).toLowerCase();

  const goPrev = () => {
    if (atEarliest) return;
    setSelected(null);
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else setMonth(month - 1);
  };
  const goNext = () => {
    setSelected(null);
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else setMonth(month + 1);
  };

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach((event) => {
      map.set(event.date, [...(map.get(event.date) ?? []), event]);
    });
    return map;
  }, []);

  // Sunday-first grid (US style) with only as many rows as the month needs (4-6).
  const lead = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const total = Math.ceil((lead + daysInMonth) / 7) * 7;
  const cells = Array.from({ length: total }, (_, i) => {
    const date = new Date(year, month, 1 - lead + i);
    return {
      date,
      key: keyOf(date),
      inMonth: date.getMonth() === month,
      isToday: keyOf(date) === keyOf(today),
    };
  });

  return (
    <section style={{ backgroundColor: 'var(--tac-navy)' }} className="py-12 md:py-20 tac-grid-bg tac-cal-section">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shown only when printing, so the page says where it came from. */}
        <div className="tac-cal-print-brand">
          <img src="/NSC_Logo.png" alt="" />
          <div>
            <div className="tac-cal-print-name">National Security Club</div>
            <div className="tac-cal-print-sub">University of Florida</div>
          </div>
        </div>

        <div className="mb-10 tac-cal-noprint">
          <Reveal>
            <div className="tac-eyebrow mb-4">
              <span className="tac-bracket">[</span> CALENDAR <span className="tac-bracket">]</span>
            </div>
          </Reveal>
          <Reveal variant="line">
            <div className="tac-divider" />
          </Reveal>
        </div>

        <div className="tac-cal-header">
          <div className="tac-cal-header-side tac-cal-noprint">
            <button
              type="button"
              className="tac-cal-btn"
              onClick={goPrev}
              disabled={atEarliest}
              aria-label="Previous month"
              title={atEarliest ? 'This is the earliest month with events' : undefined}
            >
              &lt;
            </button>
            <button type="button" className="tac-cal-btn" onClick={goNext} aria-label="Next month">
              &gt;
            </button>
            <span className="tac-mono tac-cal-year-inline">{year}</span>
          </div>

          <h1 className="tac-mono tac-cal-title" aria-live="polite">
            {MONTHS[month]}
            <span className="tac-cal-year-print"> {year}</span>
          </h1>

          <div className="tac-cal-header-side tac-cal-header-end tac-cal-noprint">
            <button
              type="button"
              className="tac-cal-btn"
              ref={subscribeBtn}
              onClick={() => setSubscribeOpen(true)}
              disabled={events.length === 0}
              aria-haspopup="dialog"
              aria-label="Subscribe to calendar"
              title="Subscribe to calendar (auto-updates)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path d="M4 5h16v16H4zM4 9.5h16M8 3v4M16 3v4M12 12.5v5M9.5 15h5" />
              </svg>
            </button>
            <button
              type="button"
              className="tac-cal-btn"
              onClick={saveAsPdf}
              disabled={events.length === 0}
              aria-label={`Download ${monthName} as PDF`}
              title={`Download ${monthName} as NSC_${monthName}.pdf`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
              </svg>
            </button>
            <button type="button" className="tac-cal-btn" onClick={() => window.print()} aria-label="Print calendar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path d="M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="tac-bracket-frame tac-cal-frame">
          <div className="tac-cal-grid">
            {WEEKDAYS.map((day) => (
              <div key={day} className="tac-cal-weekday">
                <span className="tac-cal-wd-full">{day}</span>
                <span className="tac-cal-wd-short">{day.slice(0, 3)}</span>
              </div>
            ))}

            {cells.map((cell) => {
              const dayEvents = cell.inMonth ? eventsByDate.get(cell.key) ?? [] : [];
              return (
                <div key={cell.key} className={`tac-cal-cell${cell.inMonth ? '' : ' is-outside'}`}>
                  <div className={`tac-cal-num${cell.isToday ? ' is-today' : ''}`}>{cell.date.getDate()}</div>
                  {dayEvents.length > 0 && (
                    <div className="tac-cal-events">
                      {dayEvents.map((event, i) => {
                        const id = `${cell.key}#${i}`;
                        const isOpen = selected?.id === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            className={`tac-cal-event${isOpen ? ' is-open' : ''}`}
                            aria-expanded={isOpen}
                            onClick={() => setSelected(isOpen ? null : { id, event })}
                          >
                            <span className="tac-cal-event-title">{event.title}</span>
                            {!isOpen && event.time && <span className="tac-cal-event-time">{event.time}</span>}
                            {isOpen && (
                              <span className="tac-cal-event-details">
                                <span className="tac-cal-event-row">
                                  <span className="tac-cal-event-label">Time</span>
                                  {timeLabel(event)}
                                </span>
                                {event.location && (
                                  <span className="tac-cal-event-row">
                                    <span className="tac-cal-event-label">Location</span>
                                    {event.location}
                                  </span>
                                )}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* On phones the day cells are too narrow to expand, so the selected
            event's details show here instead. */}
        {selected && (
          <div className="tac-cal-detail tac-cal-noprint" aria-live="polite">
            <div className="tac-cal-detail-title">{selected.event.title}</div>
            <div className="tac-cal-event-row">
              <span className="tac-cal-event-label">Time</span>
              {timeLabel(selected.event)}
            </div>
            {selected.event.location && (
              <div className="tac-cal-event-row">
                <span className="tac-cal-event-label">Location</span>
                {selected.event.location}
              </div>
            )}
          </div>
        )}
      </div>

      {subscribeOpen && <SubscribeDialog onClose={closeSubscribe} />}
    </section>
  );
}
