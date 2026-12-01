import { useLanguage } from '@/i18n/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ClipboardList, FileCheck, Ship, MapPin, FileText, CreditCard, Banknote } from 'lucide-react';

export function ExportProcess() {
  const { t } = useLanguage();
  const { ref: stepsRef, visible: stepsVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: cardsRef, visible: cardsVisible } = useScrollReveal<HTMLDivElement>();

  const steps = [
    { icon: ClipboardList, title: t.exportSection.step1Title, desc: t.exportSection.step1Desc },
    { icon: FileCheck, title: t.exportSection.step2Title, desc: t.exportSection.step2Desc },
    { icon: Ship, title: t.exportSection.step3Title, desc: t.exportSection.step3Desc },
    { icon: MapPin, title: t.exportSection.step4Title, desc: t.exportSection.step4Desc },
  ];

  return (
    <section id="como-exportar" className="relative bg-graphite py-20 md:py-28 scroll-mt-20 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-racing-orange">
            {t.exportSection.tag}
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mt-3 max-w-2xl mx-auto">
            {t.exportSection.title}
          </h2>
          <p className="text-silver mt-4 max-w-xl mx-auto">{t.exportSection.desc}</p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative group bg-black/40 border border-white/5 rounded-xl p-5 hover:border-racing-orange/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display font-bold text-3xl text-white/10 group-hover:text-racing-orange/30 transition-colors">
                  0{i + 1}
                </span>
                <div className="w-10 h-10 rounded-lg bg-racing-orange/15 border border-racing-orange/30 flex items-center justify-center">
                  <s.icon size={18} className="text-racing-orange" />
                </div>
              </div>
              <h3 className="font-display font-semibold text-sm text-white mb-2 leading-snug">
                {s.title}
              </h3>
              <p className="text-xs text-silver leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Incoterms & Payments */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Incoterms */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-6">
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-5 flex items-center gap-2">
              <Ship size={16} className="text-racing-orange" />
              {t.exportSection.incotermsTitle}
            </h3>
            <div className="space-y-3">
              {t.exportSection.incoterms.map((inc, i) => (
                <div key={i} className="border-l-2 border-racing-orange/40 pl-3">
                  <p className="text-xs font-bold text-white">
                    {inc.code} <span className="font-normal text-silver">— {inc.name}</span>
                  </p>
                  <p className="text-xs text-silver mt-0.5">{inc.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Documentation */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-6">
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-5 flex items-center gap-2">
              <FileText size={16} className="text-racing-orange" />
              {t.exportSection.docsTitle}
            </h3>
            <div className="space-y-2.5">
              {t.exportSection.docs.map((doc, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-racing-orange shrink-0" />
                  <span className="text-silver">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payments */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-6">
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-5 flex items-center gap-2">
              <CreditCard size={16} className="text-racing-orange" />
              {t.exportSection.paymentTitle}
            </h3>
            <div className="space-y-3">
              {t.exportSection.payments.map((pay, i) => (
                <div key={i}>
                  <p className="text-xs font-semibold text-white flex items-center gap-2">
                    <Banknote size={12} className="text-racing-orange" />
                    {pay.name}
                  </p>
                  <p className="text-xs text-silver mt-0.5 pl-5">{pay.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
