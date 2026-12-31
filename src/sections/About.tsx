export function About() {
  return (
    <section id="sobre" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="reveal relative">
          <img
            src="https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Ambiente acolhedor do restaurante"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            loading="lazy"
          />
          <img
            src="https://images.pexels.com/photos/13164013/pexels-photo-13164013.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Saladas frescas em bowls"
            className="absolute -bottom-8 -right-4 hidden w-48 rounded-2xl border-8 border-white object-cover shadow-2xl sm:block lg:-right-8 lg:w-56"
            loading="lazy"
          />
          <span className="absolute -left-4 -top-4 hidden rounded-full bg-brand-gold-400 px-5 py-3 text-xs font-bold uppercase tracking-widest text-brand-ink-900 shadow-lg lg:block">
            Desde o coração da cidade
          </span>
        </div>

        <div className="reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red-600">
            Sobre nós
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[120%] text-brand-ink-900 sm:text-4xl">
            Conheça o La Bocca
          </h2>
          <p className="mt-6 text-base leading-[150%] text-brand-ink-600 sm:text-lg">
            O La Bocca é um restaurante que valoriza a boa gastronomia,
            oferecendo uma experiência com variedade, qualidade e sabores para
            diferentes momentos do dia. Um ambiente pensado para quem aprecia
            uma boa refeição e um atendimento acolhedor.
          </p>
          <p className="mt-4 text-base leading-[150%] text-brand-ink-600">
            No Centro Histórico de São Paulo, recebemos você todos os dias
            úteis no almoço, com uma mesa sempre posta com carinho.
          </p>
        </div>
      </div>
    </section>
  );
}
