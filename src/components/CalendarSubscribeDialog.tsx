import { useEffect, useRef, useState } from 'react';
import { CALENDAR_NAME, FEED_FILENAME } from '../lib/ics';

interface SubscribeDialogProps {
  onClose: () => void;
}

/** Popup opened by the calendar's subscribe button; explains what subscribing does before the user agrees. */
export function SubscribeDialog({ onClose }: SubscribeDialogProps) {
  const panel = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const feedUrl = `${window.location.origin}/${FEED_FILENAME}`;
  const webcalUrl = feedUrl.replace(/^https?:/, 'webcal:');

  useEffect(() => {
    const focusable = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>('button, a[href]') ?? []);
    focusable()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      // Keep keyboard focus inside the popup.
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this calendar link:', feedUrl);
    }
  };

  return (
    <div className="tac-dialog-overlay tac-cal-noprint" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panel}
        className="tac-dialog tac-bracket-frame"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tac-dialog-title"
        aria-describedby="tac-dialog-desc"
      >
        <div className="tac-dialog-head">
          <h2 id="tac-dialog-title" className="tac-mono tac-dialog-title">
            <span className="tac-bracket">[</span> SUBSCRIBE TO CALENDAR <span className="tac-bracket">]</span>
          </h2>
          <button type="button" className="tac-cal-btn tac-dialog-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div id="tac-dialog-desc">
          <p className="tac-dialog-option-text">By subscribing, you agree to the following:</p>
          <ul className="tac-dialog-list">
            <li>A calendar named “{CALENDAR_NAME}” will be added to your calendar app.</li>
            <li>Upcoming club events appear on it automatically, and new or changed events update on their own.</li>
            <li>Updates arrive on your app’s schedule, so they can take a few hours to show up.</li>
            <li>Past events are removed from the calendar on their own once they are over.</li>
            <li>This is one-way. The club cannot see or change anything else in your calendar.</li>
            <li>You can unsubscribe at any time by removing the calendar in your calendar app.</li>
          </ul>
        </div>

        <span className="tac-dialog-row">
          <a className="tac-dialog-link is-primary" href={webcalUrl} onClick={onClose}>
            Subscribe
          </a>
          <button type="button" className="tac-dialog-link" onClick={copyLink}>
            {copied ? 'Copied!' : 'Copy link'}
          </button>
          <button type="button" className="tac-dialog-link" onClick={onClose}>
            Cancel
          </button>
        </span>
        <span className="tac-dialog-option-text">
          Using Google Calendar or Outlook? Choose “Copy link”, then add it with “From URL” in your calendar settings.
        </span>
      </div>
    </div>
  );
}
