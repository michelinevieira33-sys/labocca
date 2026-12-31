const GALLERY = [
  {
    src: "https://images.pexels.com/photos/2291367/pexels-photo-2291367.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Buffet completo com pratos variados",
    tall: true,
  },
  {
    src: "https://images.pexels.com/photos/27643030/pexels-photo-27643030.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Carne grelhada com acompanhamentos",
  },
  {
    src: "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Massa cremosa com ervas",
  },
  {
    src: "https://images.pexels.com/photos/13164013/pexels-photo-13164013.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Seleção de saladas em bowls",
    tall: true,
  },
  {
    src: "https://images.pexels.com/photos/34636420/pexels-photo-34636420.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Prato caseiro com carne e legumes",
  },
  {
    src: "https://images.pexels.com/photos/36982121/pexels-photo-36982121.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Buffet de pratos quentes",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red-600">
            Galeria
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[120%] text-brand-ink-900 sm:text-4xl">
            O sabor que você vai encontrar
          </h2>
        </div>

        <div className="reveal mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY.map((img) => (
            <figure
              key={img.src}
              className={`group overflow-hidden rounded-2xl ${img.tall ? "row-span-2 h-full min-h-[320px]" : "aspect-[4/3]"}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
