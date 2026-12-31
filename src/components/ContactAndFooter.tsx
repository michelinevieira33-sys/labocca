import { useEffect, useState } from "react";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon, WhatsAppButton } from "./WhatsAppButton";
import { RESTAURANT, WHATSAPP_RESERVATION_MESSAGE, whatsappUrl } from "../config";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {showTip && (
        <div className="hidden max-w-xs rounded-2xl bg-white px-4 py-3 text-sm text-brand-ink-700 shadow-xl sm:block">
          Reserve sua mesa ou tire dúvidas pelo WhatsApp.
          <button
            type="button"
            onClick={() => setShowTip(false)}
            className="mt-2 block text-xs font-semibold uppercase tracking-wider text-brand-red-600"
          >
            Fechar
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setShowTip((v) => !v)}
        aria-label="Dúvidas sobre o WhatsApp"
        className="hidden h-9 w-9 rounded-full border border-brand-ink-200 bg-white text-xs font-bold text-brand-ink-500 shadow-md transition-colors hover:text-brand-red-600 sm:flex sm:items-center sm:justify-center"
      >
        ?
      </button>
      <WhatsAppButton
        message={WHATSAPP_RESERVATION_MESSAGE}
        className="!px-5 !py-4 shadow-2xl"
      >
        <span className="hidden sm:inline">Reserve pelo WhatsApp</span>
      </WhatsAppButton>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contato" className="bg-brand-ink-950 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl rounded-3xl bg-brand-ink-900/80 p-8 text-center ring-1 ring-brand-gold-500/20 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold-400">
            Reservas e informações
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Garanta sua mesa no La Bocca
          </h2>
          <p className="mt-4 leading-[150%] text-brand-ink-200">
            Chame a gente no WhatsApp para solicitar sua reserva ou tirar
            qualquer dúvida sobre o restaurante.
          </p>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton message={WHATSAPP_RESERVATION_MESSAGE}>
              Solicitar reserva pelo WhatsApp
            </WhatsAppButton>
          </div>

          <div className="mt-10 grid gap-5 border-t border-white/10 pt-8 text-left sm:grid-cols-2">
            <a href={RESTAURANT.phoneHref} className="flex items-center gap-3 text-brand-ink-100 transition-colors hover:text-brand-gold-300">
              <Phone className="h-5 w-5 shrink-0 text-brand-gold-400" />
              {RESTAURANT.phone}
            </a>
            <a
              href={RESTAURANT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-brand-ink-100 transition-colors hover:text-brand-gold-300"
            >
              <Instagram className="h-5 w-5 shrink-0 text-brand-gold-400" />
              {RESTAURANT.instagram}
            </a>
            <p className="flex items-start gap-3 text-brand-ink-100">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-400" />
              {RESTAURANT.address} — {RESTAURANT.addressCity}
            </p>
            <p className="flex items-start gap-3 text-brand-ink-100">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-400" />
              {RESTAURANT.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-ink-950 py-12">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <Logo variant="light" />
          <div className="grid w-full gap-6 text-sm text-brand-ink-300 sm:grid-cols-2 lg:grid-cols-4 lg:text-left">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-gold-400">
                Endereço
              </p>
              <p className="leading-relaxed">
                {RESTAURANT.address}
                <br />
                {RESTAURANT.addressCity}
              </p>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-gold-400">
                Horário
              </p>
              <p className="leading-relaxed">{RESTAURANT.hours}</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-gold-400">
                Instagram
              </p>
              <a
                href={RESTAURANT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-relaxed transition-colors hover:text-brand-gold-300"
              >
                {RESTAURANT.instagram}
              </a>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-gold-400">
                Contato
              </p>
              <a
                href={RESTAURANT.phoneHref}
                className="flex items-center justify-center gap-2 leading-relaxed transition-colors hover:text-brand-gold-300 lg:justify-start"
              >
                <Phone className="h-4 w-4" />
                {RESTAURANT.phone}
              </a>
              <a
                href={whatsappUrl(WHATSAPP_RESERVATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 leading-relaxed transition-colors hover:text-brand-gold-300 lg:justify-start"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
          <p className="border-t border-white/10 pt-6 text-xs text-brand-ink-400">
            © {new Date().getFullYear()} Restaurante La Bocca. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
