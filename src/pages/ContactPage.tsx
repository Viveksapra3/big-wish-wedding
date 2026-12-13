import { useState } from 'react';
import { Phone, MessageCircle, MapPin, CheckCircle2 } from 'lucide-react';
import { contact, serviceAreas, shootServices } from '../config/assets';
import { servicesData } from '../config/servicesData';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  celebrationType: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    celebrationType: servicesData[0].shortTitle,
    eventDate: '',
    eventLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [readyForWhatsapp, setReadyForWhatsapp] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please share a few details about your celebration.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildWhatsappLink = () => {
    const text = [
      'Hello The Big Wish Wedding Company!',
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : '',
      `Celebration Type: ${form.celebrationType}`,
      form.eventDate ? `Expected Date: ${form.eventDate}` : '',
      form.eventLocation ? `Location: ${form.eventLocation}` : '',
      `Requirements: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/916201801514?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setReadyForWhatsapp(true);
    window.open(buildWhatsappLink(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div style={{ background: '#F8F1E5' }}>
      {/* Header */}
      <section className="pt-14 pb-12 sm:pt-18 sm:pb-14" style={{ background: '#F0E5D5' }}>
        <div className="container-site max-w-4xl text-center">
          <div className="section-label justify-center">
            <span className="section-label-line" />
            <span className="section-label-text">Royal Invitation Desk</span>
            <span className="section-label-line" />
          </div>
          <h1 className="section-heading mb-4">
            Let&apos;s Begin Your{' '}
            <em className="font-accent italic" style={{ color: '#6B1835' }}>
              Beautiful Story.
            </em>
          </h1>
          <p className="text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto" style={{ color: '#30201B' }}>
            Every unforgettable celebration begins with a conversation. Tell us what you are dreaming of, and let&apos;s make it happen.
          </p>
        </div>
      </section>

      <section className="pb-14 sm:pb-20" aria-labelledby="service-area-heading">
        <div className="container-site">
          <div className="border p-6 sm:p-8" style={{ background: '#F0E5D5', borderColor: '#DCC8AC' }}>
            <h2 id="service-area-heading" className="font-royal text-2xl mb-3" style={{ color: '#451327' }}>
              Wedding & Photography Services Across Bihar and Jharkhand
            </h2>
            <p className="text-sm font-light leading-relaxed mb-5" style={{ color: '#30201B' }}>
              From our Jamui, Bihar office, we welcome enquiries for weddings, wedding photography, candid photography,
              cinematic films, pre-wedding and engagement sessions, bridal portraits, Haldi, Mehendi, Sangeet,
              receptions, maternity and baby-shower photography, fashion and model portfolios, commercial and product
              shoots, corporate portraits, event coverage, wedding planning and celebration styling.
            </p>
            <p className="text-sm font-light leading-relaxed" style={{ color: '#30201B' }}>
              Our service areas include {serviceAreas.join('; ')}. Share your event location and requirements so we can
              discuss availability and travel arrangements.
            </p>
            <h3 className="font-medium text-sm mt-5 mb-2" style={{ color: '#451327' }}>
              Photography and production services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-light" style={{ color: '#30201B' }}>
              {shootServices.map((service) => <li key={service}>{service}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Left — Direct Contact Card */}
            <div className="lg:col-span-5 p-8 sm:p-10 border" style={{ background: '#6B1835', borderColor: '#C6A15B' }}>
              <p className="text-xs tracking-[0.28em] uppercase mb-2" style={{ color: '#C6A15B' }}>
                Direct Concierge
              </p>
              <h2 className="font-royal text-3xl mb-4" style={{ color: '#F8F1E5' }}>
                THE BIG WISH WEDDING COMPANY
              </h2>
              <p className="text-sm font-light leading-relaxed mb-8" style={{ color: '#E8D5B5' }}>
                Reach us directly by phone or WhatsApp to discuss your wedding dates, venue ideas, or photography requirements.
              </p>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm font-light leading-relaxed hover:opacity-80 transition-opacity"
                style={{ color: '#F8F1E5' }}
              >
                <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: '#C6A15B' }} />
                <span>
                  <strong className="block font-medium">Office Address</strong>
                  {contact.address}
                </span>
              </a>

              <div className="space-y-4 mb-8 pt-6 border-t" style={{ borderColor: 'rgba(198,161,91,0.3)' }}>
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-3 text-xl font-royal hover:opacity-80 transition-opacity"
                  style={{ color: '#F8F1E5' }}
                >
                  <Phone size={18} style={{ color: '#C6A15B' }} />
                  {contact.phone}
                </a>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 text-xs tracking-[0.18em] uppercase font-medium"
                  style={{ background: '#C6A15B', color: '#30201B' }}
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right — Enquiry Form (opens pre-filled WhatsApp message on valid submission) */}
            <div className="lg:col-span-7 p-6 sm:p-10 border" style={{ background: '#F0E5D5', borderColor: '#C6A15B' }}>
              <h2 className="font-royal text-2xl sm:text-3xl mb-2" style={{ color: '#451327' }}>
                Send Your Celebration Details
              </h2>
              <p className="text-xs sm:text-sm font-light mb-7" style={{ color: '#30201B' }}>
                Submitting validates your enquiry and opens WhatsApp directly with your details pre-filled.
              </p>

              {readyForWhatsapp && (
                <div
                  className="mb-6 p-4 border flex items-start gap-3"
                  style={{ background: '#F8F1E5', borderColor: '#C6A15B', color: '#451327' }}
                  role="status"
                >
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: '#6B1835' }} />
                  <div className="text-xs sm:text-sm leading-relaxed">
                    Your WhatsApp enquiry is ready! If WhatsApp did not open automatically,{' '}
                    <a
                      href={buildWhatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                      style={{ color: '#6B1835' }}
                    >
                      click here to send via WhatsApp
                    </a>
                    .
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: errors.fullName ? '#6B1835' : '#DCC8AC', color: '#30201B' }}
                      placeholder="Your full name"
                    />
                    {errors.fullName && <p className="text-xs mt-1" style={{ color: '#6B1835' }}>{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: errors.phone ? '#6B1835' : '#DCC8AC', color: '#30201B' }}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && <p className="text-xs mt-1" style={{ color: '#6B1835' }}>{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: errors.email ? '#6B1835' : '#DCC8AC', color: '#30201B' }}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="text-xs mt-1" style={{ color: '#6B1835' }}>{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="celebrationType" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Type of Celebration
                    </label>
                    <select
                      id="celebrationType"
                      value={form.celebrationType}
                      onChange={(e) => setForm({ ...form, celebrationType: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: '#DCC8AC', color: '#30201B' }}
                    >
                      {servicesData.map((s) => (
                        <option key={s.slug} value={s.shortTitle}>
                          {s.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="eventDate" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Expected Event Date
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: '#DCC8AC', color: '#30201B' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="eventLocation" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                      Event Location
                    </label>
                    <input
                      id="eventLocation"
                      type="text"
                      value={form.eventLocation}
                      onChange={(e) => setForm({ ...form, eventLocation: e.target.value })}
                      className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                      style={{ background: '#F8F1E5', borderColor: '#DCC8AC', color: '#30201B' }}
                      placeholder="City or venue"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs tracking-[0.14em] uppercase mb-1.5" style={{ color: '#451327' }}>
                    Message / Requirements *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm border outline-none focus:border-[#6B1835]"
                    style={{ background: '#F8F1E5', borderColor: errors.message ? '#6B1835' : '#DCC8AC', color: '#30201B' }}
                    placeholder="Tell us about your celebration, dates, and vision..."
                  />
                  {errors.message && <p className="text-xs mt-1" style={{ color: '#6B1835' }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 text-xs tracking-[0.18em] uppercase font-medium cursor-pointer transition-colors"
                  style={{ background: '#6B1835', color: '#F8F1E5' }}
                >
                  <MessageCircle size={16} />
                  Send Enquiry via WhatsApp
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
