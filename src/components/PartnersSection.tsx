import { motion } from "framer-motion";
import logoUzga from "@/assets/partners/uzga.png";
import logoBesk from "@/assets/partners/besk.png";
import logoBgk from "@/assets/partners/bgk.png";
import logoSukhoi from "@/assets/partners/sukhoi.png";
import logoKamaz from "@/assets/partners/kamaz.png";
import logoCiam from "@/assets/partners/ciam.png";
import logoRostec from "@/assets/partners/rostec.png";
import logoVegagaz from "@/assets/partners/vegagaz.png";

const partners: { name: string; logo?: string }[] = [
  { name: "КамАЗ", logo: logoKamaz },
  { name: "Ростех", logo: logoRostec },
  { name: "УЗГА", logo: logoUzga },
  { name: "АО «БЭСК»", logo: logoBesk },
  { name: "БГК", logo: logoBgk },
  { name: "Сухой", logo: logoSukhoi },
  { name: "ЦИАМ", logo: logoCiam },
  { name: "Вега-Газ", logo: logoVegagaz },
  { name: "ОДК" },
  { name: "Газпром" },
  { name: "Минобрнауки РФ" },
  { name: "МФТИ" },
  { name: "ФПИ" },
  { name: "РЖД" },
  { name: "Роскосмос" },
  { name: "АО «Авиаагрегат»" },
  { name: "УГАТУ" },
  { name: "НПО «Сатурн»" },
  { name: "УралВагонЗавод" },
];

const cooperationTypes = [
  {
    title: "Совместные НИОКР",
    desc: "Разработка по ТЗ партнёра с полной передачей прав на результат. Гибкое структурирование договоров.",
  },
  {
    title: "Опытное производство",
    desc: "Мелко- и среднесерийное производство компонентов и узлов по согласованной КД.",
  },
  {
    title: "Целевая подготовка",
    desc: "Подготовка инженеров по специализации партнёра с трудоустройством после защиты диплома.",
  },
  {
    title: "Испытания и сертификация",
    desc: "Доступ к испытательной базе: ЭМС, динамические нагрузки, климатические камеры.",
  },
];

export default function PartnersSection() {
  const marqueeItems = [...partners, ...partners];

  return (
    <section id="partners" className="py-12 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Кооперация</p>
          <h2 className="section-title max-w-4xl mx-auto">
            РАСШИРЯЕМ КООПЕРАЦИОННЫЕ ЦЕПОЧКИ В ИНТЕРЕСАХ РАЗВИТИЯ СТРАНЫ
          </h2>
          <p className="section-desc max-w-2xl mx-auto">
            Стратегическое партнёрство с ведущими промышленными предприятиями и научными организациями России
          </p>
        </motion.div>
      </div>

      {/* Auto-scroll marquee */}
      <div className="relative mb-20">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div
          className="flex gap-6"
          style={{ animation: "marquee 40s linear infinite", width: "max-content" }}
        >
          {marqueeItems.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex-shrink-0 h-20 px-8 glass-card flex items-center justify-center gap-3"
            >
              {p.logo && (
                <img
                  src={p.logo}
                  alt={p.name}
                  className="h-10 w-auto object-contain brightness-0 invert opacity-80"
                />
              )}
              <span className="font-tech font-bold text-base text-white hover:text-white transition-colors tracking-wider whitespace-nowrap">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Cooperation types - 2x2 grid */}
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-6 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Форматы сотрудничества</p>
          <h3 className="section-title text-2xl md:text-4xl">
            Как мы работаем с партнёрами
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          {cooperationTypes.map((c, i) => (
            <motion.div
              key={c.title}
              className="glass-card p-5 md:p-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h4 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">{c.title}</h4>
              <p className="section-desc mt-0 text-sm md:text-base">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
