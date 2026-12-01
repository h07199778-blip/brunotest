import { ArrowRight, Package } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { heroImage } from '@/data/catalog';
import { SmartImage } from '@/components/SmartImage';

export function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-20 bg-graphite overflow-hidden"
    >
      <div className="absolute inset-0">
        <SmartImage
          src={heroImage}
          alt="MilsonCar vehicles"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/60" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-racing-orange/15 rounded-full blur-[120px] animate-pulse" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-10 pb-28">
        <div className="max-w-3xl fade-up">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-racing-orange/40 bg-racing-orange/10">
            <span className="w-2 h-2 rounded-full bg-racing-orange pulse-dot" />
            <span className="text-xs font-semibold text-racing-orange tracking-wide uppercase">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white">
            {t.hero.title1}{' '}
            <span className="text-racing-orange">{t.hero.title2}</span>{' '}
            {t.hero.title3}{' '}
            <span className="relative inline-block">
              {t.hero.title4}
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                <path d="M2 8 Q 100 -2 198 6" stroke="#F05A28" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-7 text-base sm:text-lg text-silver leading-relaxed max-w-2xl">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href="#veiculos"
              className="group inline-flex items-center justify-center gap-2 bg-racing-orange hover:bg-[#d94e22] text-white font-semibold px-7 py-4 rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-racing-orange/30 hover:-translate-y-0.5"
            >
              {t.hero.btn1}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#pecas"
              className="inline-flex items-center justify-center gap-2 border border-white/50 hover:border-white text-white font-semibold px-7 py-4 rounded-lg transition-all duration-300 hover:bg-white/5"
            >
              <Package size={18} />
              {t.hero.btn2}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
            {[
              { label: t.hero.stat1Label, value: t.hero.stat1Value },
              { label: t.hero.stat2Label, value: t.hero.stat2Value },
              { label: t.hero.stat3Label, value: t.hero.stat3Value },
            ].map((s, i) => (
              <div
                key={i}
                className="border-l-2 border-racing-orange/40 pl-3 sm:pl-4 fade-up"
                style={{ animationDelay: `${300 + i * 150}ms` }}
              >
                <p className="text-xs text-silver leading-tight">{s.label}</p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-b from-transparent to-ice-gray pointer-events-none" />
    </section>
  );
}
