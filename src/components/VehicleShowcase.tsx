import { useState } from 'react';
import { vehicles, type Vehicle, type VehicleType } from '@/data/catalog';
import { useLanguage } from '@/i18n/LanguageContext';
import { USD_RATE } from '@/i18n/translations';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SmartImage } from '@/components/SmartImage';
import { downloadSingleImage } from '@/utils/download';
import { ArrowRight, Download, Loader2, Ship, Gauge, Check } from 'lucide-react';

type Filter = 'Todos' | VehicleType;

function formatPrice(brl: number, lang: 'pt' | 'en') {
  if (lang === 'en') {
    const usd = brl / USD_RATE;
    return `$${usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  }
  return `R$ ${brl.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`;
}

function VehicleCard({ v, index }: { v: Vehicle; index: number }) {
  const { lang, t } = useLanguage();
  const [downloading, setDownloading] = useState(false);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    try {
      const safeName = v.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await downloadSingleImage(v.image, `milsoncar-${safeName}.jpg`);
    } catch {
      window.open(v.image, '_blank');
    } finally {
      setDownloading(false);
    }
  };

  const specs = lang === 'pt'
    ? { motor: v.specs.motor, cambio: v.specs.cambio, combustivel: v.specs.combustivel }
    : { motor: v.specs.motorEn, cambio: v.specs.cambioEn, combustivel: v.specs.combustivelEn };

  const features = lang === 'pt' ? v.features : v.featuresEn;
  const isExport = v.type === 'Exportação';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-up' : ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <article className="group bg-white rounded-xl border border-black/5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/10 flex flex-col h-full">
        <div className="relative h-52 bg-graphite overflow-hidden">
          <SmartImage
            src={v.image}
            alt={lang === 'pt' ? v.name : v.nameEn}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm ${
            isExport
              ? 'bg-racing-orange/90 text-white border-racing-orange'
              : 'bg-blue-500/80 text-white border-blue-500'
          }`}>
            {isExport ? (
              <span className="inline-flex items-center gap-1">
                <Ship size={10} /> {t.vehicles.sealExport}
              </span>
            ) : (
              t.vehicles.sealNational
            )}
          </span>
          <button
            onClick={handleDownload}
            disabled={downloading}
            aria-label={t.vehicles.btnDownload}
            className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center transition-all duration-300 hover:bg-racing-orange hover:border-racing-orange disabled:opacity-60"
          >
            {downloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          </button>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-display font-semibold text-lg text-graphite leading-tight">
              {lang === 'pt' ? v.name : v.nameEn}
            </h3>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-mono text-silver">{v.year}</span>
            <span className="text-xs text-silver flex items-center gap-1">
              <Gauge size={12} className="text-racing-orange" />
              {lang === 'pt' ? v.km : v.kmEn}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs border-t border-black/5 pt-3 mb-3">
            <div>
              <p className="text-silver">{t.vehicles.specsMotor}</p>
              <p className="font-medium text-graphite">{specs.motor}</p>
            </div>
            <div>
              <p className="text-silver">{t.vehicles.specsCambio}</p>
              <p className="font-medium text-graphite">{specs.cambio}</p>
            </div>
            <div>
              <p className="text-silver">{t.vehicles.specsCombustivel}</p>
              <p className="font-medium text-graphite">{specs.combustivel}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {features.map((f, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 text-[10px] font-medium text-graphite bg-ice-gray/60 px-2 py-1 rounded-md"
              >
                <Check size={9} className="text-emerald-600" />
                {f}
              </span>
            ))}
          </div>

          <div className="mt-auto">
            <div className="mb-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-silver">{t.vehicles.priceNational}</span>
                <span className="text-sm font-semibold text-graphite">
                  {formatPrice(v.priceNationalBRL, lang)}
                </span>
              </div>
              <div className="flex items-center justify-between bg-racing-orange/5 border border-racing-orange/15 rounded-lg px-2.5 py-1.5">
                <span className="text-xs font-medium text-racing-orange">{t.vehicles.priceExport}</span>
                <span className="text-lg font-display font-bold text-racing-orange">
                  {formatPrice(v.priceExportBRL, lang)}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href="#contato"
                onClick={() => {
                  sessionStorage.setItem('quote-item', lang === 'pt' ? v.name : v.nameEn);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-graphite hover:bg-racing-orange text-white font-semibold text-sm px-4 py-3 rounded-lg transition-all duration-300 group/btn"
              >
                {t.vehicles.btnQuote}
                <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={handleDownload}
                disabled={downloading}
                aria-label={t.vehicles.btnDownload}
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

export function VehicleShowcase() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('Todos');
  const items = filter === 'Todos' ? vehicles : vehicles.filter((v) => v.type === filter);

  const tabs: { key: Filter; label: string }[] = [
    { key: 'Todos', label: t.vehicles.filterAll },
    { key: 'Nacional', label: t.vehicles.filterNational },
    { key: 'Exportação', label: t.vehicles.filterExport },
  ];

  return (
    <section id="veiculos" className="bg-ice-gray py-20 md:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-racing-orange">
            {t.vehicles.tag}
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-graphite mt-3">
            {t.vehicles.title}
          </h2>
          <p className="text-silver mt-4">{t.vehicles.desc}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                filter === tab.key
                  ? 'bg-graphite text-white border-graphite shadow-lg'
                  : 'bg-white text-graphite border-black/10 hover:border-racing-orange/50 hover:text-racing-orange'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((v, i) => (
            <VehicleCard key={v.id} v={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
