import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === 'es' ? 'EN' : 'ES';

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      aria-label="Cambiar idioma"
      className="group fixed top-6 right-6 z-40 isolate flex h-7 w-14 items-center justify-center overflow-hidden rounded-2xl border border-light/20 bg-dark/35 font-mono text-xs uppercase tracking-widest text-light shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-full bg-gradient-to-br from-light/10 via-transparent to-olive/10 transition-colors duration-300 group-hover:from-light/15 group-hover:to-olive/20" />
      <span className="relative z-10">{nextLanguage}</span>
    </button>
  );
}
