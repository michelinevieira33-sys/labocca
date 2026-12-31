import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_RESERVATION_MESSAGE } from "../config";

const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Nossa experiência", href: "#experiencia" },
  { label: "Galeria", href: "#galeria" },
  { label: "Localização", href: "#localizacao" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/95 shadow-md backdrop-blur"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo variant={scrolled || open ? "dark" : "light"} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                scrolled
                  ? "text-brand-ink-700 hover:text-brand-red-600"
                  : "text-white/90 hover:text-brand-gold-300"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton className="px-6 py-3 text-xs" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={`rounded-full p-2 transition-colors lg:hidden ${
            scrolled || open ? "text-brand-ink-900 hover:bg-brand-ink-100" : "text-white hover:bg-white/10"
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-brand-ink-100 bg-white px-5 pb-6 pt-2 lg:hidden" aria-label="Navegação móvel">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-brand-ink-50 py-3 text-sm font-medium text-brand-ink-800 transition-colors hover:text-brand-red-600"
            >
              {item.label}
            </a>
          ))}
          <WhatsAppButton className="mt-5 w-full" message={WHATSAPP_RESERVATION_MESSAGE}>
            Fale pelo WhatsApp
          </WhatsAppButton>
        </nav>
      )}
    </header>
  );
}
