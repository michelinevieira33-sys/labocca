import { ChevronDown } from "lucide-react";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { WHATSAPP_DEFAULT_MESSAGE } from "../config";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <img
        src="https://images.pexels.com/photos/2291367/pexels-photo-2291367.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Buffet com pratos variados e saborosos"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-ink-950/80 via-brand-ink-950/60 to-brand-ink-950/85" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 pb-24 pt-32 text-center">
        <p className="reveal reveal-visible mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold-300">
          Centro Histórico de São Paulo
        </p>
        <h1 className="reveal reveal-visible font-display text-4xl font-semibold leading-[120%] text-white sm:text-5xl lg:text-6xl">
          Uma experiência de sabor que faz a diferença.
        </h1>
        <p className="reveal reveal-visible mx-auto mt-6 max-w-2xl text-base leading-[150%] text-white/85 sm:text-lg">
          Tradição, variedade e qualidade para transformar sua refeição em um
          momento especial.
        </p>
        <div className="reveal reveal-visible mt-10 flex justify-center">
          <WhatsAppButton message={WHATSAPP_DEFAULT_MESSAGE}>
            Entre em contato pelo WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70 transition-colors hover:text-brand-gold-300"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}
