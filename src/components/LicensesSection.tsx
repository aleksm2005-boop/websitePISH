import { motion } from "framer-motion";

const licenses = [
  {
    title: "Сертификат СМК",
    subtitle: "ISO 9001:2015",
    desc: "Система менеджмента качества сертифицирована в соответствии с требованиями международного стандарта",
  },
  {
    title: "Лицензия АТ",
    subtitle: "Авиационная техника",
    desc: "Лицензия на разработку и производство авиационной техники, выданная уполномоченным органом РФ",
  },
  {
    title: "Аккредитация лаборатории",
    subtitle: "ГОСТ ISO/IEC 17025",
    desc: "Испытательная лаборатория аккредитована для проведения сертификационных испытаний",
  },
];

export default function LicensesSection() {
  return (
    <section id="licenses" className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Качество</p>
          <h2 className="section-title">РАБОТАЕМ КАЧЕСТВЕННО</h2>
          <p className="section-desc max-w-xl mx-auto md:block hidden">
            Вся деятельность НПО регламентируется действующими лицензиями, сертификатами и аккредитациями
          </p>
        </motion.div>

        {/* Desktop: original 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {licenses.map((lic) => (
            <motion.div
              key={lic.title}
              className="glass-card p-8 relative group"
            >
              <div className="mb-6">
                <div className="w-16 h-20 border border-white/10 rounded-lg bg-white/5 flex flex-col items-center justify-center gap-2 group-hover:border-white/20 transition-colors">
                  <svg className="w-6 h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <span className="text-[11px] font-tech font-bold uppercase tracking-widest text-white mb-2 block">
                {lic.subtitle}
              </span>
              <h3 className="text-lg font-bold text-white mb-3">{lic.title}</h3>
              <p className="section-desc mt-0">{lic.desc}</p>
              <a href="#contacts" className="btn-primary inline-block mt-6 text-center w-auto">
                Скачать документ
              </a>
            </motion.div>
          ))}
        </div>

        {/* Mobile: single compact card */}
        <motion.div
          className="md:hidden glass-card p-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-12 border border-white/10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white">Сертификаты</h3>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Деятельность НПО подтверждена сертификатом СМК ISO 9001:2015, лицензией на разработку авиационной техники и аккредитацией испытательной лаборатории ГОСТ ISO/IEC 17025.
          </p>

          <a href="#contacts" className="btn-primary w-full text-center block">
            Скачать сертификаты
          </a>
        </motion.div>
      </div>
    </section>
  );
}
