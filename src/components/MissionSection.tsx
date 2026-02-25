import { motion } from "framer-motion";

const metrics = [
  { value: "7000+", label: "кв.м. производственных площадей" },
  { value: "50+",   label: "выполненных проектов" },
  { value: ">15",   label: "лет опыта разработок" },
  { value: "100%",  label: "уникальные авторские решения" },
];

export default function MissionSection() {
  return (
    <section id="mission" className="py-12 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-8 md:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">О компании</p>
          <h2 className="section-title">
            Переходим к новым вершинам
          </h2>
          <motion.p
            className="section-desc max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            НПО «Моторы будущего» — научно-производственное объединение, специализирующееся на разработке и производстве электрических машин нового поколения.
          </motion.p>
        </motion.div>

        {/* 3 metrics — text on background, dividers between */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 mb-12 md:mb-20 md:divide-x divide-white/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="glass-card p-4 border border-white/10 md:p-0 md:bg-transparent md:backdrop-blur-none md:border-0 md:rounded-none md:before:hidden flex flex-col gap-1.5 items-center text-center md:gap-2 md:px-8 md:first:pl-0 md:last:pr-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <div className="font-tech font-bold text-white text-xl md:text-4xl">{m.value}</div>
              <div className="text-[11px] md:text-sm text-white/80 leading-snug">{m.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* R&D block - text on background with dividers */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl md:text-4xl font-tech font-bold text-white mb-6">
            R&D и производство
          </h3>
          <div className="w-16 h-px bg-white/20 mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-base md:text-lg text-white leading-relaxed">
            Собственные КБ. Проектирование от идеи до чертежа и серийного производства.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
