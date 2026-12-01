import { Car, Package, Globe, ShieldAlert, MessageCircle, Mail, Clock } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const links = [
    { label: t.nav.inicio, href: '#inicio' },
    { label: t.nav.carros, href: '#veiculos' },
    { label: t.nav.exportacao, href: '#exportacao' },
    { label: t.nav.autopecas, href: '#pecas' },
    { label: t.nav.comoExportar, href: '#como-exportar' },
    { label: t.nav.contato, href: '#contato' },
  ];

  return (
    <footer className="bg-black text-silver">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="font-display font-bold text-2xl text-white tracking-tight">
              MILSON<span className="text-racing-orange">CAR</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed max-w-sm">{t.footer.about}</p>
            <div className="flex gap-3 mt-5">
              <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Car size={13} className="text-racing-orange" /> {t.nav.carros}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Package size={13} className="text-racing-orange" /> {t.nav.autopecas}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Globe size={13} className="text-racing-orange" /> {t.nav.exportacao}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} className="text-sm hover:text-racing-orange transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-4">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm">
                <MessageCircle size={15} className="text-racing-orange" />
                <span>{t.footer.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Mail size={15} className="text-racing-orange" />
                <span>export@milsoncar.com.br</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Clock size={15} className="text-racing-orange" />
                <span>{t.footer.hours}</span>
              </div>
            </div>
            <div className="mt-4 bg-white/5 border-l-2 border-racing-orange/50 rounded-r-lg p-3">
              <p className="text-xs leading-relaxed flex items-start gap-2">
                <ShieldAlert size={14} className="text-racing-orange shrink-0 mt-0.5" />
                {t.footer.notice}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-silver/70">
            © {new Date().getFullYear()} MilsonCar. {t.footer.copyright}
          </p>
          <p className="text-xs text-silver/70">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
