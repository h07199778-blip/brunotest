import { ShieldCheck, Globe2, Truck, Wrench } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Credibility() {
  const { t } = useLanguage();
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const pillars = [
    { icon: ShieldCheck, title: t.credibility.p1Title, desc: t.credibility.p1Desc },
    { icon: Globe2, title: t.credibility.p2Title, desc: t.credibility.p2Desc },
    { icon: Truck, title: t.credibility.p3Title, desc: t.credibility.p3Desc },
    { icon: Wrench, title: t.credibility.p4Title, desc: t.credibility.p4Desc },
  ];

  return (
    <section className="bg-black py-12 md:py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="text-center text-xs font-bold uppercase tracking-widest text-racing-orange mb-8">
          {t.credibility.title}
        </h2>
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <div
              key={i}
              className={`reveal ${visible ? 'reveal-up' : ''} group bg-graphite/60 border border-white/5 rounded-xl p-5 hover:border-racing-orange/40 transition-all duration-300 hover:-translate-y-1`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-racing-orange/15 border border-racing-orange/30 flex items-center justify-center mb-4 group-hover:bg-racing-orange/25 transition-colors">
                <p.icon size={22} className="text-racing-orange" />
              </div>
              <h3 className="font-display font-semibold text-sm text-white mb-2 leading-snug">
                {p.title}
              </h3>
              <p className="text-xs text-silver leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
