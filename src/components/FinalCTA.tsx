import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import { contact } from '../config/assets';

export default function FinalCTA() {
  return (
    <section
      className="py-20 sm:py-24 md:py-28"
      style={{ background: '#F8F1E5' }}
    >
      <div className="container-site">
        <div
          className="max-w-4xl mx-auto text-center px-6 py-12 sm:px-12 sm:py-16 border"
          style={{ background: '#F0E5D5', borderColor: '#C6A15B' }}
        >
          <div className="flex items-center justify-center gap-4 mb-7">
            <div className="h-px w-14" style={{ background: 'linear-gradient(to right, transparent, #C6A15B)' }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: '#C6A15B' }} />
            <div className="h-px w-14" style={{ background: 'linear-gradient(to left, transparent, #C6A15B)' }} />
          </div>

          <h2 className="section-heading mb-4">
            Your story deserves
            <br />
            <em
              className="font-accent italic"
              style={{ fontFamily: 'var(--font-accent)', color: '#6B1835', fontWeight: 500 }}
            >
              to be told beautifully.
            </em>
          </h2>

          <p
            className="text-sm sm:text-base font-light mb-9 leading-relaxed max-w-md mx-auto"
            style={{ color: '#30201B', fontFamily: 'var(--font-body)' }}
          >
            Let&apos;s create a royal celebration you will remember for a lifetime.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3.5 text-xs tracking-[0.18em] uppercase font-medium w-full sm:w-auto transition-colors"
              style={{ background: '#6B1835', color: '#F8F1E5' }}
            >
              <MessageCircle size={16} />
              Let&apos;s Talk About Your Day
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 text-xs tracking-[0.18em] uppercase font-normal border w-full sm:w-auto transition-colors"
              style={{ borderColor: '#6B1835', color: '#6B1835' }}
            >
              Send Royal Enquiry
            </Link>
          </div>

          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-2.5 text-2xl sm:text-3xl font-royal hover:opacity-75 transition-opacity"
            style={{ color: '#451327', fontFamily: 'var(--font-royal)' }}
            aria-label={`Call us at ${contact.phone}`}
          >
            <Phone size={18} style={{ color: '#6B1835' }} />
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
