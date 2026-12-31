import { Clock, ExternalLink, Instagram, MapPin, Phone } from "lucide-react";
import { RESTAURANT } from "../config";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Restaurante+La+Bocca+Rua+S%C3%A3o+Bento+21+Sobreloja+Centro+Hist%C3%B3rico+S%C3%A3o+Paulo";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Rua%20S%C3%A3o%20Bento%2C%2021%20-%20Centro%20Hist%C3%B3rico%20de%20S%C3%A3o%20Paulo%20-%20SP&output=embed";

const INFO = [
  {
    icon: MapPin,
    label: "Endereço",
    content: (
      <>
        {RESTAURANT.address}
        <br />
        {RESTAURANT.addressCity}
      </>
    ),
  },
  { icon: Clock, label: "Horário", content: RESTAURANT.hours },
  {
    icon: Phone,
    label: "Telefone",
    content: (
      <a href={RESTAURANT.phoneHref} className="transition-colors hover:text-brand-red-600">
        {RESTAURANT.phone}
      </a>
    ),
  },
  {
    icon: Instagram,
    label: "Instagram",
    content: (
      <a
        href={RESTAURANT.instagramHref}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-brand-red-600"
      >
        {RESTAURANT.instagram}
      </a>
    ),
  },
];

export function Location() {
  return (
    <section id="localizacao" className="bg-brand-ink-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red-600">
            Contato e localização
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[120%] text-brand-ink-900 sm:text-4xl">
            Visite o La Bocca
          </h2>
          <p className="mt-4 text-base leading-[150%] text-brand-ink-600">
            Estamos no Centro Histórico de São Paulo, prontos para receber
            você no almoço.
          </p>
        </div>

        <div className="reveal mt-12 grid overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-brand-ink-100 lg:grid-cols-2">
          <div className="p-8 sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-brand-ink-900">
              Restaurante La Bocca
            </h3>
            <ul className="mt-8 space-y-6">
              {INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-50 text-brand-red-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand-ink-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-[150%] text-brand-ink-800 sm:text-base">
                        {item.content}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-ink-900 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-brand-red-600"
            >
              Abrir no Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="min-h-[320px] lg:min-h-full">
            <iframe
              title="Mapa do Restaurante La Bocca"
              src={MAPS_EMBED}
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
