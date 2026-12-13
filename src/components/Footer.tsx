import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Sparkles } from 'lucide-react';
import { contact, serviceAreas } from '../config/assets';
import { servicesData } from '../config/servicesData';

interface FooterProps {
  onReplayGate?: () => void;
}

export default function Footer({ onReplayGate }: FooterProps) {
  return (
    <footer style={{ background: '#451327' }} aria-label="Site footer">
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(to right, transparent, #C6A15B, transparent)' }}
      />

      <div className="container-site py-14 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <p
                className="text-xs tracking-[0.34em] uppercase mb-1"
                style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
              >
                THE BIG WISH
              </p>
              <p
                className="text-lg tracking-[0.18em] uppercase font-normal"
                style={{ color: '#F8F1E5', fontFamily: 'var(--font-royal)' }}
              >
                WEDDING COMPANY
              </p>
            </div>
            <p
              className="font-accent italic text-base leading-relaxed max-w-xs mb-5"
              style={{ color: '#E8D5B5', fontFamily: 'var(--font-accent)' }}
            >
              &ldquo;An Invitation to Celebrate. A Story to Remember. A Memory to Last Forever.&rdquo;
            </p>
            {onReplayGate && (
              <button
                onClick={onReplayGate}
                className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase hover:opacity-80 transition-opacity cursor-pointer"
                style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
              >
                <Sparkles size={13} />
                Replay Royal Entrance
              </button>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="text-xs tracking-[0.28em] uppercase font-medium mb-4"
              style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
            >
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              <li>
                <Link to="/" className="hover-line text-sm font-light" style={{ color: '#F8F1E5' }}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover-line text-sm font-light" style={{ color: '#F8F1E5' }}>
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover-line text-sm font-light" style={{ color: '#F8F1E5' }}>
                  Royal Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover-line text-sm font-light" style={{ color: '#F8F1E5' }}>
                  Wedding Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover-line text-sm font-light" style={{ color: '#F8F1E5' }}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h3
              className="text-xs tracking-[0.28em] uppercase font-medium mb-4"
              style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
            >
              Experiences
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {servicesData.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.slug}
                    className="hover-line text-sm font-light"
                    style={{ color: '#E8D5B5' }}
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-xs tracking-[0.28em] uppercase font-medium mb-4"
              style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
            >
              Royal Desk
            </h3>
            <div className="flex flex-col gap-3.5 items-start">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 text-base font-normal hover:opacity-80 transition-opacity"
                style={{ color: '#F8F1E5', fontFamily: 'var(--font-body)' }}
                aria-label={`Call ${contact.phone}`}
              >
                <Phone size={15} style={{ color: '#C6A15B' }} />
                {contact.phone}
              </a>
              <a
                href={contact.phoneHref}
                className="hover-line text-xs tracking-[0.18em] uppercase"
                style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
              >
                Call Us
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover-line text-xs tracking-[0.18em] uppercase"
                style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
              >
                <MessageCircle size={14} />
                WhatsApp Us
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 text-sm font-light leading-relaxed hover:opacity-80 transition-opacity"
                style={{ color: '#E8D5B5' }}
                aria-label={`Office address: ${contact.address}`}
              >
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: '#C6A15B' }} />
                <span>{contact.address}</span>
              </a>
            </div>
          </div>
        </div>

        <p className="mb-6 text-xs font-light leading-relaxed" style={{ color: 'rgba(232,213,181,0.68)' }}>
          Wedding planning, wedding photography, cinematic films and commercial shoots in Bihar and Jharkhand, including{' '}
          {serviceAreas.join('; ')}.
        </p>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
          style={{ borderTop: '1px solid rgba(198,161,91,0.22)' }}
        >
          <p className="text-xs font-light" style={{ color: 'rgba(248,241,229,0.72)' }}>
            &copy; {new Date().getFullYear()} The Big Wish Wedding Company. All rights reserved.
          </p>
          <p className="text-xs font-light" style={{ color: 'rgba(232,213,181,0.68)' }}>
            Royal Indian Celebrations · Photography · Cinematic Films
          </p>
        </div>
      </div>
    </footer>
  );
}
