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
  { year: "2022", title: "Создание ПИШ «Моторы будущего»",          text: "Победа в федеральном конкурсе Минобрнауки РФ. Выделение 1,8 млрд руб. на развитие." },
  { year: "2023", title: "Запуск инжинирингового центра",            text: "Открытие производственных и испытательных площадок, линии SMT, безэховой камеры." },
  { year: "2024", title: "Основание НПО «Моторы будущего»",         text: "Выделение НПО как самостоятельной ветви. Подписание первых коммерческих договоров." },
  { year: "2025", title: "Серийное производство ДАТ-72",            text: "Поставка первой партии тяговых двигателей для трамваев Москвы и Санкт-Петербурга." },
  { year: "2026", title: "Масштабирование и новые направления",     text: "Выход на рынок авиационных компонентов. Партнёрство с ОДК по программе ПД-35." },
];

export default function ReportingSection() {
  return (
    <section id="reporting" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Прозрачность деятельности</p>
          <h2 className="section-title">Результаты и показатели</h2>
          <p className="section-desc max-w-2xl mx-auto">
            Ключевые показатели эффективности НПО «Моторы будущего» в рамках федерального проекта по развитию передовых инженерных школ
          </p>
        </motion.div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-20">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              className="glass-card p-6 text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="text-3xl md:text-4xl font-tech font-bold text-white mb-1">
                {k.value}
              </div>
              <div className="text-xs font-tech text-muted-foreground uppercase tracking-widest mb-2">
                {k.unit}
              </div>
              <div className="text-sm text-muted-foreground leading-snug">{k.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="pt-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Хронология</p>
            <h3 className="section-title text-2xl md:text-4xl">Ключевые вехи развития</h3>
          </motion.div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  className={`flex flex-col md:flex-row gap-6 md:gap-0 items-center ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className={`w-full md:w-5/12 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="glass-card p-6">
                      <span className="text-white text-[11px] font-tech font-bold tracking-widest">{m.year}</span>
                      <h4 className="text-base font-bold text-white mt-1 mb-2">{m.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{m.text}</p>
                    </div>
                  </div>

                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background glow-blue relative z-10" />
                  </div>

                  <div className="hidden md:block w-5/12" />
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
              НПО «Моторы будущего» ежеквартально предоставляет отчёты в Минобрнауки РФ в рамках программы ПИШ.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-tech text-white uppercase tracking-wider">В соответствии с ФП</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
