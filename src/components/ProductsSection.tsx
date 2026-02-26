import { motion } from "framer-motion";
import motorDisk1 from "@/assets/motor-disk1.jpg";
import motorDisk2 from "@/assets/motor-disk2.jpg";
import motorCoil  from "@/assets/motor-coil.jpg";
import AirplaneDiagram from "./AirplaneDiagram";

const currentProjects = [
  { name: "Тяговый привод ЭП-110", stage: "Изготовление", progress: 65, glowColor: "rgba(59,130,246,0.5)" },
  { name: "Генератор переменного тока ГПА-200", stage: "Испытания", progress: 85, glowColor: "rgba(0,243,255,0.5)" },
  { name: "BLDC-контроллер серии МВ", stage: "Разработка", progress: 30, glowColor: "rgba(168,85,247,0.5)" },
];

const products = [
  {
    image: motorDisk1,
    tag: "Наземный транспорт",
    name: "Тяговый двигатель ДАТ-72",
    desc: "Разработан специально для низкопольных трамваев нового поколения. Высокая энергоэффективность и компактные габариты.",
    stats: [
      { value: "94%",    label: "КПД двигателя" },
      { value: "72 кВт", label: "Номинальная мощность" },
    ],
    reverse: false,
  },
  {
    image: motorDisk2,
    tag: "Авиация",
    name: "Стартер-генератор СГ-35",
    desc: "Уникальная разработка для перспективного двигателя ПД-35. Совмещает функции запуска двигателя и генерации электроэнергии.",
    stats: [
      { value: "60 000",    label: "Об/мин" },
      { value: "−50…+150°C", label: "Рабочий диапазон" },
    ],
    reverse: true,
  },
  {
    image: motorCoil,
    tag: "Беспилотные системы",
    name: "Осевой двигатель BLDC-12",
    desc: "Высокомоментный двигатель с осевым потоком для тяжёлых дронов и воздушных такси. Рекордная удельная мощность.",
    stats: [
      { value: "8 кг", label: "Масса" },
      { value: "96%",  label: "КПД" },
    ],
    reverse: false,
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Портфель</p>
          <h2 className="section-title">Наши проекты</h2>
          <p className="section-desc max-w-2xl mx-auto">
            Разработка и серийное производство электрических машин для наземного транспорта, авиации и беспилотных систем
          </p>
        </motion.div>

        {/* Airplane diagram */}
        <AirplaneDiagram />

        {/* Current projects with progress bars */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-sm font-tech text-muted-foreground uppercase tracking-widest mb-8 text-center">
            Текущие НИОКР
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {currentProjects.map((p, i) => (
              <motion.div
                key={p.name}
                className="glass-card p-6 portfolio-card-glow"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white border border-white/10 px-2 py-0.5 rounded-full mb-4">
                  <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                  {p.stage}
                </span>
                <h4 className="text-base font-bold text-white mb-4">{p.name}</h4>
                <div className="flex justify-between text-[11px] text-muted-foreground mb-2 uppercase tracking-widest">
                  <span>Готовность</span>
                  <span>{p.progress}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${p.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 + i * 0.1 }}
                    style={{ boxShadow: `0 0 12px ${p.glowColor}` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Finished products */}
        <p className="text-sm font-tech text-muted-foreground uppercase tracking-widest mb-8 text-center">
          Готовые изделия
        </p>
        <div className="space-y-10">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              className={`glass-card overflow-hidden flex flex-col ${p.reverse ? "md:flex-row-reverse" : "md:flex-row"}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="md:w-5/12 relative overflow-hidden">
                <img src={p.image} alt={p.name}
                  className="w-full h-72 md:h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
              </div>

              <div className="md:w-7/12 p-5 md:p-12 flex flex-col justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest text-white mb-3">
                  {p.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{p.name}</h3>
                <p className="section-desc mt-0 mb-8">{p.desc}</p>

                <div className="flex gap-6 md:gap-12 mb-6 md:mb-8">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <div className="text-white font-bold text-xl font-tech">{s.value}</div>
                      <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                <a href="#contacts" className="btn-primary inline-block w-full md:w-fit text-center">
                  Запросить спецификацию
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
