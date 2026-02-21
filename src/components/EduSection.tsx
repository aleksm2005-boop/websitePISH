import { motion } from "framer-motion";

const programs = [
  {
    icon: "📐",
    level: "Бакалавриат",
    color: "border-primary/40",
    iconColor: "text-primary",
    codes: ["09.03.03 Прикладная информатика", "13.03.02 Электроэнергетика и электротехника"],
    tag: "Фундаментальная база",
  },
  {
    icon: "🏅",
    level: "Специалитет",
    color: "border-accent/40",
    iconColor: "text-accent",
    codes: ["13.05.02 Специальные электромеханические системы"],
    tag: "Инженерные проекты",
    featured: true,
  },
  {
    icon: "🚀",
    level: "Магистратура",
    color: "border-purple-500/40",
    iconColor: "text-purple-400",
    codes: ["Передовые исследования", "Руководство проектами"],
    tag: "Работа в индустрии",
  },
];

export default function EduSection() {
  return (
    <section id="edu" className="py-24 border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Кадры</p>
          <h2 className="text-3xl md:text-4xl font-tech font-bold text-foreground uppercase">
            Образование и <span className="text-primary">карьера</span>
          </h2>
          <p className="text-muted-foreground text-sm mt-4 max-w-2xl mx-auto">
            Студенты всех уровней работают на реальных заказах промышленности рядом с ведущими инженерами страны
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {programs.map((p, i) => (
            <motion.div
              key={p.level}
              className={`card-panel p-8 text-center group hover:${p.color} relative overflow-hidden`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {p.featured && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent" />
              )}
              <div className={`text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 ${p.iconColor}`}>
                {p.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{p.level}</h3>
              <div className="text-xs text-muted-foreground mb-4 space-y-1.5">
                {p.codes.map((c) => <p key={c}>{c}</p>)}
              </div>
              <span className={`text-[9px] font-tech uppercase tracking-[0.2em] ${p.iconColor}`}>{p.tag}</span>
            </motion.div>
          ))}
        </div>

        {/* benefit strips */}
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: "💼", title: "Реальные заказы с 1 курса", text: "Каждый студент участвует в коммерческих или государственных проектах, получая опыт настоящей инженерной работы." },
            { icon: "💡", title: "Менторство от инженеров-практиков", text: "Ведущие специалисты НПО сопровождают студентов на всём пути — от проектирования до испытаний." },
            { icon: "📄", title: "Гарантированное трудоустройство", text: "Лучшие выпускники получают офферы ещё до защиты диплома от партнёров НПО и самого производства." },
            { icon: "🔧", title: "Доступ к уникальному оборудованию", text: "Студенты работают на том же оборудовании, что и производственный персонал — без учебных симуляторов." },
          ].map((b, i) => (
            <motion.div
              key={b.title}
              className="card-panel p-5 flex gap-4 hover:border-primary/30"
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="text-2xl flex-shrink-0">{b.icon}</span>
              <div>
                <h4 className="text-sm font-bold text-foreground mb-1">{b.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
