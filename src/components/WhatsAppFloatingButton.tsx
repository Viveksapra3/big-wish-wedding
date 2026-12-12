import { contact } from '../config/assets';

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message The Big Wish Wedding Company on WhatsApp"
      title="Chat on WhatsApp"
      className="whatsapp-floating-button fixed z-50 grid h-14 w-14 place-items-center rounded-full shadow-lg transition-[box-shadow,filter] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      style={{ backgroundColor: '#25D366' }}
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 3.5a12 12 0 0 0-10.2 18.3L4.5 28l6.4-1.7A12 12 0 1 0 16 3.5Z"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12.1 10.4c.3-.5.6-.6.9-.6h.7c.2 0 .5.1.6.5l1 2.2c.1.3.1.5-.1.7l-.8.9c-.2.2-.2.4-.1.7.7 1.2 1.7 2.1 2.9 2.8.3.2.5.1.7-.1l.9-1c.2-.2.4-.3.7-.1l2.3 1.1c.3.1.4.4.4.7v.7c0 .3-.2.7-.5.9-.7.6-1.8.8-2.8.6-1.4-.3-3.3-1.3-5.2-3.1-1.9-1.8-3-3.8-3.3-5.1-.2-1 .1-2 .7-2.8Z"
          fill="white"
        />
      </svg>
    </a>
  );
}
