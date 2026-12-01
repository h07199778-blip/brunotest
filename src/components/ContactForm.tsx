import { useState, useEffect } from 'react';
import { Send, CheckCircle2, Truck, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function ContactForm() {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const item = sessionStorage.getItem('quote-item');
    if (item) {
      const prefix = lang === 'pt' ? 'Tenho interesse no item: ' : 'I am interested in: ';
      setMessage(`${prefix}${item}. `);
      sessionStorage.removeItem('quote-item');
      setInterest(lang === 'pt' ? 'Compra Nacional' : 'National Purchase');
    }
  }, [lang]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="bg-ice-gray py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-bold uppercase tracking-widest text-racing-orange">
              {t.form.tag}
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-graphite mt-3">
              {t.form.title}
            </h2>
            <p className="text-silver mt-4 max-w-md">{t.form.desc}</p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 bg-white rounded-lg p-4 border border-black/5">
                <div className="w-10 h-10 rounded-lg bg-racing-orange/10 flex items-center justify-center">
                  <Truck size={18} className="text-racing-orange" />
                </div>
                <div>
                  <p className="font-semibold text-graphite text-sm">{t.form.opNational}</p>
                  <p className="text-xs text-silver">{t.form.opNationalDesc}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-lg p-4 border border-black/5">
                <div className="w-10 h-10 rounded-lg bg-racing-orange/10 flex items-center justify-center">
                  <Globe size={18} className="text-racing-orange" />
                </div>
                <div>
                  <p className="font-semibold text-graphite text-sm">{t.form.opInternational}</p>
                  <p className="text-xs text-silver">{t.form.opInternationalDesc}</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-black/5 shadow-xl p-6 md:p-8 space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold text-graphite mb-1.5 uppercase tracking-wide">
                {t.form.name}
              </label>
              <input
                required
                type="text"
                placeholder={t.form.namePh}
                className="w-full px-4 py-3 rounded-lg border border-black/10 bg-ice-gray/30 text-graphite text-sm focus:outline-none focus:border-racing-orange focus:ring-2 focus:ring-racing-orange/20 transition-all"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-graphite mb-1.5 uppercase tracking-wide">
                  {t.form.email}
                </label>
                <input
                  required
                  type="email"
                  placeholder={t.form.emailPh}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-ice-gray/30 text-graphite text-sm focus:outline-none focus:border-racing-orange focus:ring-2 focus:ring-racing-orange/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite mb-1.5 uppercase tracking-wide">
                  {t.form.phone}
                </label>
                <input
                  required
                  type="tel"
                  placeholder={t.form.phonePh}
                  className="w-full px-4 py-3 rounded-lg border border-black/10 bg-ice-gray/30 text-graphite text-sm focus:outline-none focus:border-racing-orange focus:ring-2 focus:ring-racing-orange/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite mb-1.5 uppercase tracking-wide">
                {t.form.country}
              </label>
              <input
                type="text"
                placeholder={t.form.countryPh}
                className="w-full px-4 py-3 rounded-lg border border-black/10 bg-ice-gray/30 text-graphite text-sm focus:outline-none focus:border-racing-orange focus:ring-2 focus:ring-racing-orange/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite mb-2 uppercase tracking-wide">
                {t.form.interest}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {t.form.interestOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setInterest(opt)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-medium border text-center transition-all duration-300 ${
                      interest === opt
                        ? 'bg-racing-orange text-white border-racing-orange'
                        : 'bg-ice-gray/30 text-graphite border-black/10 hover:border-racing-orange/50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite mb-1.5 uppercase tracking-wide">
                {t.form.message}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.form.messagePh}
                className="w-full px-4 py-3 rounded-lg border border-black/10 bg-ice-gray/30 text-graphite text-sm focus:outline-none focus:border-racing-orange focus:ring-2 focus:ring-racing-orange/20 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-racing-orange hover:bg-[#d94e22] text-white font-semibold px-6 py-4 rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-racing-orange/30"
            >
              {submitted ? (
                <>
                  <CheckCircle2 size={18} /> {t.form.success}
                </>
              ) : (
                <>
                  <Send size={18} /> {t.form.submit}
                </>
              )}
            </button>
            <p className="text-xs text-silver text-center">{t.form.note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
