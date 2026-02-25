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
          <p className="section-desc max-w-xl mx-auto">
            Вся деятельность НПО регламентируется действующими лицензиями, сертификатами и аккредитациями
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {licenses.map((lic, i) => (
            <motion.div
              key={lic.title}
              className="glass-card p-5 md:p-8 relative group"
            >
              {/* Document icon as clickable link on mobile, static on desktop */}
              <a href="#contacts" className="md:pointer-events-none">
                <div className="mb-4 md:mb-6">
                  <div className="w-14 h-18 md:w-16 md:h-20 border border-white/10 rounded-lg bg-white/5 flex flex-col items-center justify-center gap-2 group-hover:border-white/20 transition-colors">
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>

                <span className="text-[11px] font-tech font-bold uppercase tracking-widest text-white mb-1 md:mb-2 block">
                  {lic.subtitle}
                </span>
                <h3 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3">{lic.title}</h3>
                <p className="section-desc mt-0 text-sm md:text-base">{lic.desc}</p>
              </a>

              <a href="#contacts" className="btn-primary hidden md:inline-block mt-6 text-center w-auto">
                Скачать документ
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
