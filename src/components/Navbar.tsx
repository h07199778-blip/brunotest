import { useEffect, useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/i18n/translations';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t.nav.inicio, href: '#inicio' },
    { label: t.nav.carros, href: '#veiculos' },
    { label: t.nav.exportacao, href: '#exportacao' },
    { label: t.nav.autopecas, href: '#pecas' },
    { label: t.nav.comoExportar, href: '#como-exportar' },
    { label: t.nav.contato, href: '#contato' },
  ];

  const toggleLang = () => setLang(lang === 'pt' ? 'en' : 'pt');
  const switchLang = (l: Lang) => setLang(l);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/30'
          : 'bg-black/50 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-2 group">
            <span className="font-display font-bold text-xl tracking-tight text-white">
              MILSON<span className="text-racing-orange">CAR</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-silver hover:text-white transition-colors duration-300 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-racing-orange after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center border border-white/15 rounded-lg overflow-hidden">
              <button
                onClick={() => switchLang('pt')}
                className={`px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  lang === 'pt' ? 'bg-racing-orange text-white' : 'text-silver hover:text-white'
                }`}
              >
                PT
              </button>
              <button
                onClick={() => switchLang('en')}
                className={`px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  lang === 'en' ? 'bg-racing-orange text-white' : 'text-silver hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
            <a
              href="#contato"
              className="hidden sm:inline-flex items-center gap-2 bg-racing-orange hover:bg-[#d94e22] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-racing-orange/30 hover:-translate-y-0.5"
            >
              {t.nav.cta}
            </a>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden pb-5 border-t border-white/5 pt-3">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-silver hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Globe size={16} className="text-racing-orange" />
                  {l.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center bg-racing-orange text-white font-semibold px-5 py-3 rounded-lg"
              >
                {t.nav.cta}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
