import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { Phone, ChevronDown, X } from 'lucide-react';
import { contact } from '../config/assets';
import { servicesData } from '../config/servicesData';

interface NavbarProps {
  animateEntrance?: boolean;
}

export default function Navbar({ animateEntrance = false }: NavbarProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpOpen, setMobileExpOpen] = useState(false);
  const location = useLocation();
  const megaTimerRef = useRef<number | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!animateEntrance || !navRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: navRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, navRef);

    return () => ctx.revert();
  }, [animateEntrance]);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileExpOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (mobileOpen && mobileDrawerRef.current) {
      gsap.fromTo(
        mobileDrawerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openMega = () => {
    if (megaTimerRef.current) window.clearTimeout(megaTimerRef.current);
    setMegaOpen(true);
  };

  const closeMegaDelayed = () => {
    megaTimerRef.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const isServiceActive = servicesData.some((s) => s.slug === location.pathname);

  return (
    <>
      {/* Sticky header — enters with Section 03 on Home and sticks to top */}
      <nav
        ref={navRef}
        className="sticky top-0 z-50 w-full py-4 md:py-5 backdrop-blur-md shadow-sm"
        style={{
          background: 'rgba(248, 241, 229, 0.96)',
          borderBottom: '1px solid #DCC8AC',
        }}
        aria-label="Main navigation"
      >
        <div className="container-site flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            aria-label="The Big Wish Wedding Company — Home"
          >
            <img src="/favicon.svg" alt="" aria-hidden="true" className="w-9 h-9 object-contain" />
            <span className="flex flex-col leading-none">
              <span
                className="text-[10px] tracking-[0.36em] uppercase font-medium mb-1"
                style={{ color: '#6B1835', fontFamily: 'var(--font-body)' }}
              >
                THE BIG WISH
              </span>
              <span
                className="text-xs sm:text-sm tracking-[0.2em] uppercase font-normal"
                style={{ color: '#451327', fontFamily: 'var(--font-royal)' }}
              >
                WEDDING COMPANY
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-8" role="list">
            <li>
              <NavLink
                to="/"
                end
                className="hover-line text-xs tracking-[0.16em] uppercase font-normal transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                })}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/story"
                className="hover-line text-xs tracking-[0.16em] uppercase font-normal transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                })}
              >
                Our Story
              </NavLink>
            </li>

            {/* Experiences Mega-Menu Trigger */}
            <li
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMegaDelayed}
            >
              <button
                onClick={() => setMegaOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-xs tracking-[0.16em] uppercase font-normal transition-colors cursor-pointer"
                style={{
                  color: isServiceActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                }}
                aria-expanded={megaOpen}
                aria-haspopup="true"
              >
                Experiences
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {megaOpen && (
                <div
                  onMouseEnter={openMega}
                  onMouseLeave={closeMegaDelayed}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[620px] xl:w-[680px] z-50"
                >
                  <div
                    className="p-6 shadow-2xl border"
                    style={{
                      background: '#F8F1E5',
                      borderColor: '#C6A15B',
                    }}
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b" style={{ borderColor: '#DCC8AC' }}>
                      <span
                        className="text-xs tracking-[0.26em] uppercase font-medium"
                        style={{ color: '#6B1835', fontFamily: 'var(--font-body)' }}
                      >
                        Royal Experiences &amp; Services
                      </span>
                      <span
                        className="font-accent italic text-sm"
                        style={{ color: '#451327', fontFamily: 'var(--font-accent)' }}
                      >
                        Curated for your celebration
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {servicesData.map((s) => (
                        <Link
                          key={s.slug}
                          to={s.slug}
                          className="group p-2.5 transition-colors border border-transparent hover:border-[#C6A15B]/50"
                          style={{
                            background: location.pathname === s.slug ? '#F0E5D5' : 'transparent',
                          }}
                        >
                          <span
                            className="block text-[10px] tracking-[0.22em] mb-0.5"
                            style={{ color: '#C6A15B', fontFamily: 'var(--font-body)' }}
                          >
                            {s.num}
                          </span>
                          <span
                            className="block text-xs font-medium leading-snug group-hover:text-[#6B1835] transition-colors"
                            style={{ color: '#30201B', fontFamily: 'var(--font-body)' }}
                          >
                            {s.shortTitle}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>

            <li>
              <NavLink
                to="/gallery"
                className="hover-line text-xs tracking-[0.16em] uppercase font-normal transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                })}
              >
                Gallery
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blog"
                className="hover-line text-xs tracking-[0.16em] uppercase font-normal transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                })}
              >
                Journal
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className="hover-line text-xs tracking-[0.16em] uppercase font-normal transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? '#6B1835' : '#30201B',
                  fontFamily: 'var(--font-body)',
                })}
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-1.5 text-xs tracking-[0.12em] font-medium hover:opacity-75 transition-opacity"
              style={{ color: '#6B1835', fontFamily: 'var(--font-body)' }}
              aria-label={`Call ${contact.phone}`}
            >
              <Phone size={13} strokeWidth={1.7} />
              {contact.phone}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium transition-colors"
              style={{
                background: '#6B1835',
                border: '1px solid #C6A15B',
                color: '#F8F1E5',
                fontFamily: 'var(--font-body)',
              }}
            >
              Plan Your Occasion
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden flex flex-col justify-center items-end gap-1.5 p-2 -mr-2 z-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X size={24} style={{ color: '#F8F1E5' }} />
            ) : (
              <>
                <span className="block w-6 h-[1.5px]" style={{ background: '#451327' }} />
                <span className="block w-4 h-[1.5px]" style={{ background: '#C6A15B' }} />
                <span className="block w-6 h-[1.5px]" style={{ background: '#451327' }} />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Royal Invitation Drawer */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          className="fixed inset-0 z-50 overflow-y-auto px-6 sm:px-10 pt-20 pb-10"
          style={{ background: 'linear-gradient(165deg, #6B1835 0%, #451327 65%, #30201B 100%)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-5 right-5 p-2 cursor-pointer"
            aria-label="Close menu"
          >
            <X size={24} style={{ color: '#F8F1E5' }} />
          </button>

          <div className="max-w-md mx-auto flex flex-col gap-4">
            <Link to="/" className="font-royal text-3xl font-normal py-1" style={{ color: '#F8F1E5' }}>
              Home
            </Link>
            <Link to="/story" className="font-royal text-3xl font-normal py-1" style={{ color: '#F8F1E5' }}>
              Our Story
            </Link>

            <div>
              <button
                onClick={() => setMobileExpOpen((v) => !v)}
                className="w-full flex items-center justify-between font-royal text-3xl font-normal py-1 cursor-pointer"
                style={{ color: '#C6A15B' }}
                aria-expanded={mobileExpOpen}
              >
                <span>Experiences</span>
                <ChevronDown size={20} className={`transition-transform duration-300 ${mobileExpOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpOpen && (
                <div className="mt-2 pl-4 border-l flex flex-col gap-2.5 py-2" style={{ borderColor: 'rgba(198,161,91,0.45)' }}>
                  {servicesData.map((s) => (
                    <Link key={s.slug} to={s.slug} className="text-sm font-light py-0.5" style={{ color: '#E8D5B5' }}>
                      <span className="mr-2 text-xs" style={{ color: '#C6A15B' }}>{s.num}</span>
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/gallery" className="font-royal text-3xl font-normal py-1" style={{ color: '#F8F1E5' }}>
              Gallery
            </Link>
            <Link to="/blog" className="font-royal text-3xl font-normal py-1" style={{ color: '#F8F1E5' }}>
              Journal
            </Link>
            <Link to="/contact" className="font-royal text-3xl font-normal py-1" style={{ color: '#F8F1E5' }}>
              Contact
            </Link>

            <div className="mt-6 pt-6 border-t flex flex-col gap-4" style={{ borderColor: 'rgba(232,213,181,0.22)' }}>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2.5 text-base tracking-[0.14em]"
                style={{ color: '#C6A15B' }}
              >
                <Phone size={16} />
                {contact.phone}
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs tracking-[0.18em] uppercase font-medium"
                style={{ background: '#C6A15B', color: '#30201B' }}
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
