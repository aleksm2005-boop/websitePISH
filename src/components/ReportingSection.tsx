import { motion } from "framer-motion";

const kpis = [
  { value: "8",    unit: "проектов",    label: "Завершено в 2024 году" },
  { value: "3",    unit: "патента",     label: "Получено на разработки" },
  { value: "120+", unit: "млн руб.",    label: "Объём выполненных НИОКР" },
  { value: "94%",  unit: "КПД",         label: "Среднее КПД серийных изделий" },
  { value: "47",   unit: "студентов",   label: "Трудоустроено за 2024 г." },
  { value: "2",    unit: "контракта",   label: "Действующие ОКР по Гособоронзаказу" },
];

const milestones = [
  { year: "2022", title: "Создание «Моторы будущего»",               text: "Победа в федеральном конкурсе Минобрнауки РФ. Выделение 1,8 млрд руб. на развитие." },
  { year: "2023", title: "Запуск инжинирингового центра",            text: "Открытие производственных и испытательных площадок, линии SMT, безэховой камеры." },
  { year: "2024", title: "Основание НПО «Моторы будущего»",         text: "Выделение НПО как самостоятельной структуры. Подписание первых коммерческих договоров." },
  { year: "2025", title: "Серийное производство ДАТ-72",            text: "Поставка первой партии тяговых двигателей для трамваев Москвы и Санкт-Петербурга." },
  { year: "2026", title: "Масштабирование и новые направления",     text: "Выход на рынок авиационных компонентов. Партнёрство с ОДК по программе ПД-35." },
];

export default function ReportingSection() {
  return (
    <section id="reporting" className="py-12 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Прозрачность деятельности</p>
          <h2 className="section-title">Результаты и показатели</h2>
          <p className="section-desc max-w-2xl mx-auto">
            Ключевые показатели эффективности НПО «Моторы будущего» в рамках федерального проекта
          </p>
        </motion.div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mb-12 md:mb-20">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              className="glass-card p-4 md:p-6 text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="text-2xl md:text-4xl font-tech font-bold text-white mb-1">
                {k.value}
              </div>
              <div className="text-xs font-tech text-muted-foreground uppercase tracking-widest mb-2">
                {k.unit}
              </div>
              <div className="text-sm text-muted-foreground leading-snug">{k.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Timeline — compact horizontal */}
        <div className="pt-10">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Хронология</p>
            <h3 className="section-title text-2xl md:text-3xl">Ключевые вехи</h3>
          </motion.div>

          <div className="relative">
            {/* horizontal line */}
            <div className="absolute left-0 right-0 top-3 h-px bg-white/10 hidden md:block" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  className="relative pt-8 md:pt-10"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  {/* dot on line */}
                  <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2">
                    <div className="w-3 h-3 rounded-full bg-primary border-2 border-background glow-blue" />
                  </div>
                  <div className="glass-card p-4">
                    <span className="text-white text-[11px] font-tech font-bold tracking-widest">{m.year}</span>
                    <h4 className="text-sm font-bold text-white mt-1 mb-1 leading-snug">{m.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{m.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Federal compliance banner */}
        <motion.div
          className="mt-16 glass-card p-8 flex flex-col md:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-4xl">🏛️</div>
          <div className="flex-1">
            <h4 className="font-bold text-white mb-1 text-lg">Государственная отчётность</h4>
            <p className="text-base text-muted-foreground leading-relaxed">
              НПО «Моторы будущего» ежеквартально предоставляет отчёты в Минобрнауки РФ.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-tech text-white uppercase tracking-wider">Актуально</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
