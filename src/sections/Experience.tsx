import { Salad, UtensilsCrossed, Beef, Soup, Armchair } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Salad,
    title: "Variedade gastronômica",
    text: "Uma oferta completa que agrada todos os paladares, do leve ao mais robusto.",
  },
  {
    icon: UtensilsCrossed,
    title: "Saladas e acompanhamentos",
    text: "Opções fresquinhas, selecionadas e preparadas todos os dias.",
  },
  {
    icon: Beef,
    title: "Carnes, peixes e massas",
    text: "Pratos quentes com carnes suculentas, peixes e massas ao ponto.",
  },
  {
    icon: Soup,
    title: "Pratos caseiros",
    text: "O sabor de comida feita como em casa, com tempero de verdade.",
  },
  {
    icon: Armchair,
    title: "Ambiente acolhedor",
    text: "Um espaço confortável no coração do Centro Histórico, ideal para o seu almoço.",
  },
];

const IMAGES = [
  {
    src: "https://images.pexels.com/photos/29724647/pexels-photo-29724647.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Picanha fatiada servida em prato",
  },
  {
    src: "https://images.pexels.com/photos/546945/pexels-photo-546945.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Massa com queijo parmesão",
  },
  {
    src: "https://images.pexels.com/photos/12639132/pexels-photo-12639132.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Saladas frescas no buffet",
  },
  {
    src: "https://images.pexels.com/photos/32689481/pexels-photo-32689481.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Arroz com abacaxi e acompanhamentos",
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="bg-brand-ink-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red-600">
            Nossa experiência
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[120%] text-brand-ink-900 sm:text-4xl">
            Sabores para todos os momentos
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`reveal group rounded-3xl bg-white p-7 shadow-sm ring-1 ring-brand-ink-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-brand-red-200 ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red-50 text-brand-red-600 transition-colors duration-300 group-hover:bg-brand-red-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-brand-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[150%] text-brand-ink-500">
                  {item.text}
                </p>
              </article>
            );
          })}

          <article className="reveal grid grid-cols-2 gap-3 overflow-hidden rounded-3xl bg-white p-4 shadow-sm ring-1 ring-brand-ink-100 lg:col-span-2 lg:grid-cols-4">
            {IMAGES.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-28 w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105 lg:h-36"
              />
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
