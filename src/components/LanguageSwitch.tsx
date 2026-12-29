import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === 'es' ? 'EN' : 'ES';

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      aria-label="Cambiar idioma"
      className="group fixed top-6 right-6 z-40 isolate flex h-7 w-14 items-center justify-center overflow-hidden rounded-2xl bg-transparent font-mono text-xs uppercase tracking-widest text-light transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 rounded-full bg-dark/15 backdrop-blur-[2px] transition-colors duration-300 group-hover:bg-olive/25" />
      <span className="relative z-10">{nextLanguage}</span>
    </button>
  );
}
