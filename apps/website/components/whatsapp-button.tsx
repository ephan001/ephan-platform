
const phoneNumber = "254790694325";

const message =
  "Hello Ephan Technologies, I'd like to make an enquiry about your services.";

const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

export default function WhatsAppButton() {
  return (
    <>
      <style>{`
        @keyframes whatsapp-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes whatsapp-glow {
          0%, 100% {
            box-shadow: 0 5px 20px rgba(37, 211, 102, 0.25);
          }
          50% {
            box-shadow: 0 5px 30px rgba(37, 211, 102, 0.55);
          }
        }

        .whatsapp-float {
          animation: whatsapp-float 4s ease-in-out infinite,
                     whatsapp-glow 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .whatsapp-float {
            animation: none;
          }
        }
      `}</style>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ephan Technologies on WhatsApp"
        title="Chat with us on WhatsApp"
        className="whatsapp-float fixed bottom-6 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 hover:scale-110 sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3.01 8.83 3.01 16c0 2.29.6 4.53 1.74 6.52L3 29l6.65-1.74A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.17 29 16S23.18 3 16.01 3Zm0 23.8c-2.02 0-4-.55-5.73-1.6l-.41-.24-3.95 1.04 1.05-3.85-.27-.43A10.75 10.75 0 0 1 5.2 16c0-5.96 4.85-10.8 10.81-10.8S26.81 10.04 26.81 16s-4.85 10.8-10.8 10.8Zm5.92-8.09c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.52-.55-.72-.56h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.67s1.14 3.1 1.3 3.31c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>

        <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#081426] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
          Chat with us
        </span>
      </a>
    </>
  );
}
