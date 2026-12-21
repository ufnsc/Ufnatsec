import { Linkedin, Instagram, Mail } from 'lucide-react';
import { FaSlack } from 'react-icons/fa';
import { Reveal } from './motion/Reveal';
import { CLUB_EMAIL_COMPOSE_URL } from '../lib/contact';

export function Footer() {
  return (
    <footer className="tac-grid-bg" style={{ backgroundColor: 'var(--tac-black)', borderTop: '1px solid var(--tac-line)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Tagline */}
          <Reveal variant="fade" className="text-center md:text-left">
            <div>
              <span className="tac-mono" style={{ color: 'var(--tac-accent)', fontWeight: 700, letterSpacing: '0.1em' }}>
                UF NSC
              </span>
              <p className="tac-sans text-sm mt-1" style={{ color: 'var(--tac-text-faint)' }}>
                Building Tomorrow's National Security Leaders.
              </p>
            </div>
          </Reveal>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/ufnsc/"
              target="_blank"
              rel="noopener noreferrer"
              className="tac-icon-btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://join.slack.com/t/ufnsc/shared_invite/zt-3gnhxlssn-JQbxI3jCo2JZjTtX~Dpl8Q"
              target="_blank"
              rel="noopener noreferrer"
              className="tac-icon-btn"
              aria-label="Slack"
            >
              <FaSlack size={18} />
            </a>
            <a
              href="https://www.instagram.com/uf.nsc/"
              target="_blank"
              rel="noopener noreferrer"
              className="tac-icon-btn"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={CLUB_EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tac-icon-btn"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="tac-divider-soft" style={{ marginTop: '2rem', marginBottom: '1.25rem' }} />

        <p className="tac-classification text-center md:text-left">
          {/* Drawn as a shape so it is exactly as tall as the capital letters that follow it. */}
          <svg
            viewBox="0 0 20 20"
            role="img"
            aria-label="Copyright"
            style={{ display: 'inline-block', height: '0.73em', width: '0.73em', marginRight: '0.6em', verticalAlign: 'baseline' }}
          >
            <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13 7.5A4 4 0 1 0 13 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          {new Date().getFullYear()} UF National Security Club
        </p>
      </div>
    </footer>
  );
}
