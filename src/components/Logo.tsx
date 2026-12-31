type LogoProps = {
  className?: string;
  variant?: "light" | "dark";
};

export function Logo({ className = "", variant = "dark" }: LogoProps) {
  const primary = variant === "light" ? "text-white" : "text-brand-ink-900";
  const accent = "text-brand-red-600";

  return (
    <a href="#inicio" className={`inline-flex items-center gap-3 group ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-red-600 ring-2 ring-brand-gold-400/70 transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-brand-gold-300" fill="currentColor" aria-hidden="true">
          <path d="M7 2v9a3 3 0 0 0 2 2.83V22h2v-8.17A3 3 0 0 0 13 11V2h-2v7H9V2H7zm10 0c-1.66 0-3 2.24-3 5v5h2v10h2V2h-1z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-semibold tracking-wide ${primary}`}>
          La <span className={accent}>Bocca</span>
        </span>
        <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.28em] text-brand-gold-500">
          Restaurante
        </span>
      </span>
    </a>
  );
}
