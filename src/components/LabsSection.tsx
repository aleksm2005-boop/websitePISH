import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import labSmt from "@/assets/lab-smт.jpg";
import labProduction from "@/assets/lab-production.jpg";
import anechoicChamber from "@/assets/anechoic-chamber.jpg";
import motorTest from "@/assets/motor-test.jpg";

const labBlocks = [
  {
    title: "ЛИНИЯ ПОВЕРХНОСТНОГО МОНТАЖА",
    desc: "Полностью автоматизированная SMT-линия. Трафаретная пайка, автоматическое размещение компонентов, профильный контроль качества.",
  },
  {
    title: "ЛАБОРАТОРИЯ ЭМС",
    desc: "Безэховая камера для сертификационных испытаний на электромагнитную совместимость. Диапазон 30 МГц — 18 ГГц.",
  },
  {
    title: "УЧАСТОК СБОРКИ",
    desc: "Производственная площадка с парком станков ЧПУ токарной и фрезерной группы, электроэрозионными станками. Допуски до 2 мкм.",
  },
  {
    title: "ИСПЫТАТЕЛЬНЫЙ УЧАСТОК",
    desc: "Уникальные стенды нагрузочного тестирования электродвигателей до 500 кВт. Полный цикл сертификационных проверок.",
  },
];

const images = [labProduction, anechoicChamber, labSmt, motorTest];
const N = labBlocks.length;

/* Средняя скорость смены блоков */
const blockRanges = labBlocks.map((_, i) => ({
  opacityIn:  [i / N - 0.05, i / N + 0.03, (i + 1) / N - 0.03, (i + 1) / N + 0.05],
  opacityOut: [0, 1, 1, 0],
  yIn:        [i / N - 0.05, i / N + 0.03, (i + 1) / N - 0.03, (i + 1) / N + 0.05],
  yOut:       [40, 0, 0, -40],
  imgOpIn:    [i / N - 0.04, i / N + 0.04, (i + 1) / N - 0.04, (i + 1) / N + 0.04],
  imgOpOut:   [0, 1, 1, 0],
}));

function LabBlock({ block, range, scrollYProgress }: {
  block: typeof labBlocks[0];
  range: typeof blockRanges[0];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(scrollYProgress, range.opacityIn, range.opacityOut);
  const y = useTransform(scrollYProgress, range.yIn, range.yOut);
  return (
    <motion.div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-8 lg:px-16" style={{ opacity, y }}>
      <p className="section-label mb-8">Производство</p>
      <h2 className="text-xl sm:text-2xl md:text-4xl font-tech font-bold text-white mb-4 md:mb-6">
        {block.title}
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg">{block.desc}</p>
    </motion.div>
  );
}

function LabImage({ src, range, scrollYProgress }: {
  src: string;
  range: typeof blockRanges[0];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(scrollYProgress, range.imgOpIn, range.imgOpOut);
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <img src={src} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/10 to-background/80" />
    </motion.div>
  );
}

export default function LabsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  return (
    <section id="labs">
      {/* Sticky scroll collage — средняя скорость скролла */}
      <div ref={sectionRef} className="relative hidden lg:block" style={{ height: `${N * 64}vh` }}>
        <div className="sticky top-0 h-screen flex overflow-hidden">
          {/* Left: animated text blocks */}
          <div className="w-1/2 relative z-10 flex items-center">
            {labBlocks.map((block, i) => (
              <LabBlock key={block.title} block={block} range={blockRanges[i]} scrollYProgress={scrollYProgress} />
            ))}
          </div>

          {/* Right: sticky image collage */}
          <div className="w-1/2 relative">
            {images.map((src, i) => (
              <LabImage key={i} src={src} range={blockRanges[i]} scrollYProgress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: simple stacked cards with images */}
      <div className="lg:hidden py-12">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-8">ПРОИЗВОДСТВО</h2>
          <div className="space-y-6">
            {labBlocks.map((block, i) => (
              <motion.div
                key={block.title}
                className="glass-card overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <img src={images[i]} alt={block.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-tech font-bold text-white mb-2">{block.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{block.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* MTB subsection */}
      <div className="py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">Оснащение</p>
            <h3 className="section-title">
              МАТЕРИАЛЬНО-ТЕХНИЧЕСКАЯ БАЗА
            </h3>
            <p className="section-desc max-w-2xl">
              Более 200 единиц высокоточного оборудования, сертифицированные испытательные стенды и уникальные лаборатории — всё для полного цикла разработки и производства.
            </p>
            <a href="#contacts" className="btn-primary mt-8 w-full md:w-auto text-center">
              Запросить каталог оборудования
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
