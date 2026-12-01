import { useState } from 'react';
import { parts, type Part, type PartCategory } from '@/data/catalog';
import { useLanguage } from '@/i18n/LanguageContext';
import { USD_RATE } from '@/i18n/translations';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SmartImage } from '@/components/SmartImage';
import { downloadSingleImage } from '@/utils/download';
import { ArrowRight, Download, Loader2, ShieldCheck } from 'lucide-react';

type Filter = 'Todas' | PartCategory;

function formatPrice(brl: number, lang: 'pt' | 'en') {
  if (lang === 'en') {
    const usd = brl / USD_RATE;
    return `$${usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  }
  return `R$ ${brl.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`;
}

function PartCard({ p, index }: { p: Part; index: number }) {
  const { lang, t } = useLanguage();
  const [downloading, setDownloading] = useState(false);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    try {
      const safeName = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await downloadSingleImage(p.image, `milsoncar-pecas-${safeName}.jpg`);
    } catch {
      window.open(p.image, '_blank');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-up' : ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <article className="group bg-white rounded-xl border border-black/5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10 flex flex-col h-full">
        <div className="relative h-44 bg-graphite overflow-hidden">
          <SmartImage
            src={p.image}
            alt={lang === 'pt' ? p.name : p.nameEn}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm bg-emerald-500/80 text-white border-emerald-500">
            {p.category}
          </span>
          <button
            onClick={handleDownload}
            disabled={downloading}
            aria-label={t.parts.btnDownload}
            className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:bg-racing-orange hover:border-racing-orange disabled:opacity-60"
          >
            {downloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          </button>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-semibold text-base text-graphite leading-tight">
            {lang === 'pt' ? p.name : p.nameEn}
          </h3>
          <p className="text-xs font-mono text-silver mt-1">{p.oem}</p>

          <div className="mt-3 text-xs border-t border-black/5 pt-3 mb-3">
            <p className="text-silver">{t.parts.compat}</p>
            <p className="font-medium text-graphite">
              {lang === 'pt' ? p.compatibility : p.compatibilityEn}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-700 mb-4">
            <ShieldCheck size={13} />
            <span className="font-medium">{lang === 'pt' ? p.warranty : p.warrantyEn}</span>
          </div>

          <div className="mt-auto">
            <div className="mb-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-silver">{t.parts.priceNational}</span>
                <span className="text-sm font-semibold text-graphite">
                  {formatPrice(p.priceNationalBRL, lang)}
                </span>
              </div>
              <div className="flex items-center justify-between bg-racing-orange/5 border border-racing-orange/15 rounded-lg px-2.5 py-1.5">
                <span className="text-xs font-medium text-racing-orange">{t.parts.priceExport}</span>
                <span className="text-lg font-display font-bold text-racing-orange">
                  {formatPrice(p.priceExportBRL, lang)}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href="#contato"
                onClick={() => {
                  sessionStorage.setItem('quote-item', lang === 'pt' ? p.name : p.nameEn);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-graphite hover:bg-racing-orange text-white font-semibold text-sm px-4 py-3 rounded-lg transition-all duration-300 group/btn"
              >
                {t.parts.btnQuote}
                <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={handleDownload}
                disabled={downloading}
                aria-label={t.parts.btnDownload}
                className="inline-flex items-center justify-center bg-white border border-black/10 hover:border-racing-orange hover:text-racing-orange text-graphite font-semibold text-sm px-4 py-3 rounded-lg transition-all duration-300 disabled:opacity-60"
              >
                {downloading ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function PartsShowcase() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<Filter>('Todas');
  const items = filter === 'Todas' ? parts : parts.filter((p) => p.category === filter);

  const tabs: { key: Filter; label: string }[] = [
    { key: 'Todas', label: t.parts.filterAll },
    { key: 'Motor', label: t.parts.filterMotor },
    { key: 'Suspensão', label: t.parts.filterSuspensao },
    { key: 'Freios', label: t.parts.filterFreios },
    { key: 'Iluminação', label: t.parts.filterIluminacao },
  ];

  return (
    <section id="pecas" className="bg-ice-gray py-20 md:py-28 scroll-mt-20 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-racing-orange">
            {t.parts.tag}
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-graphite mt-3">
            {t.parts.title}
          </h2>
          <p className="text-silver mt-4">{t.parts.desc}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                filter === tab.key
                  ? 'bg-graphite text-white border-graphite shadow-lg'
                  : 'bg-white text-graphite border-black/10 hover:border-racing-orange/50 hover:text-racing-orange'
              }`}
            >
              {lang === 'pt' ? tab.label : tab.key === 'Todas' ? 'All' : tab.key === 'Motor' ? 'Engine' : tab.key === 'Suspensão' ? 'Suspension' : tab.key === 'Freios' ? 'Brakes' : 'Lighting/Electrical'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <PartCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
