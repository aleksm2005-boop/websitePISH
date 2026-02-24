import { motion } from "framer-motion";
import okhotnikov from "@/assets/okhotnikov.png";
import work1 from "@/assets/work-1.jpg";

const competencies = [
  "Проектирование электрических машин и силовых преобразователей",
  "Математическое моделирование и виртуальные испытания",
  "Разработка систем управления тяговыми приводами",
  "Конструирование авиационного электрооборудования",
  "Испытания и сертификация по ГОСТ, DO-160, MIL-STD",
  "Технологии поверхностного монтажа и производства PCB",
  "Аддитивные технологии и прецизионная механообработка",
  "Управление жизненным циклом изделий (PLM/PDM)",
];

export default function TeamSection() {
  return (
    <section id="team" className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Команда</p>
          <h2 className="section-title">
            ВНЕДРЯЕМ ОПЫТ ДЛЯ ЛУЧШИХ РЕЗУЛЬТАТОВ
          </h2>
          <p className="section-desc max-w-2xl mx-auto">
            Высококвалифицированные специалисты с многолетним опытом в области электроэнергетики
          </p>
        </motion.div>

        {/* Director card */}
        <motion.div
          className="glass-card p-8 md:p-12 mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img src={okhotnikov} alt="Охотников М.В." className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-xl flex-shrink-0" />
            <div className="flex-1 text-center md:text-left">
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-tech mb-2">Руководитель НПО</p>
              <h3 className="text-2xl md:text-3xl font-tech font-bold text-white mb-2">Охотников Максим Валерьевич</h3>
              <p className="section-desc mt-0 mb-6">
                Более 25 лет в области электроэнергетики и силовой электроники. Автор более 80 научных публикаций и 35 патентов. Руководитель федеральных НИОКР НПО «Моторы будущего».
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <a href="https://t.me/" target="_blank" rel="noopener noreferrer" className="btn-primary text-[10px] px-5 py-2.5">
                  Telegram
                </a>
                <a href="mailto:director@pish-ugntu.ru" className="btn-primary text-[10px] px-5 py-2.5">
                  Email
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Competencies + team photo */}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-tech text-muted-foreground uppercase tracking-widest mb-8">
              Ключевые компетенции
            </p>
            <ol className="space-y-4">
              {competencies.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg border border-white/15 flex items-center justify-center text-[11px] font-tech text-white font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base text-muted-foreground group-hover:text-foreground transition-colors duration-200 leading-relaxed pt-0.5">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <motion.div
            className="relative rounded-xl overflow-hidden border border-white/10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <img src={work1} alt="Команда НПО" className="w-full h-full object-cover min-h-[400px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] font-tech text-white uppercase tracking-widest">Команда НПО «Моторы будущего»</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
