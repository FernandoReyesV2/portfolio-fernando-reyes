import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitch() {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === 'es' ? 'EN' : 'ES';

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      aria-label="Cambiar idioma"
      className="fixed top-6 right-6 z-40 isolate overflow-hidden rounded-2xl bg-dark/15 px-5 py-2 font-mono text-xs uppercase tracking-widest text-light transition-all duration-300 hover:bg-olive/25"
    >

      <span className="relative z-10">{nextLanguage}</span>
    </button>
  );
}
