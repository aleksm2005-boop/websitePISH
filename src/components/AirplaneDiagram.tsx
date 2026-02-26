import { motion } from "framer-motion";
import airplaneImg from "@/assets/airplane.png";

const labels = [
  { name: "Стартер-генератор СГ-35", x: "8%", y: "18%", ax: "38%", ay: "38%" },
  { name: "Тяговый двигатель ДАТ-72", x: "5%", y: "72%", ax: "35%", ay: "62%" },
  { name: "BLDC-контроллер серии МВ", x: "68%", y: "14%", ax: "58%", ay: "36%" },
  { name: "Осевой двигатель BLDC-12", x: "70%", y: "78%", ax: "62%", ay: "58%" },
  { name: "Генератор ГПА-200", x: "82%", y: "48%", ax: "68%", ay: "48%" },
];

export default function AirplaneDiagram() {
  return (
    <motion.div
      className="relative w-full max-w-4xl mx-auto mb-16 md:mb-20"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Airplane image */}
      <div className="flex justify-center">
        <img
          src={airplaneImg}
          alt="Самолёт"
          className="w-[55%] md:w-[50%] opacity-80 drop-shadow-[0_0_30px_rgba(59,130,246,0.15)]"
          style={{ filter: "brightness(0.85) contrast(1.1)" }}
        />
      </div>

      {/* SVG arrows overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <marker
            id="arrow-dot"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="4"
            markerHeight="4"
          >
            <circle cx="5" cy="5" r="4" fill="rgba(0,243,255,0.8)" />
          </marker>
          <marker
            id="arrow-tip"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="3"
            markerHeight="3"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.4)" />
          </marker>
        </defs>
        {labels.map((l, i) => (
          <motion.line
            key={i}
            x1={l.x}
            y1={l.y}
            x2={l.ax}
            y2={l.ay}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.15"
            markerStart="url(#arrow-dot)"
            markerEnd="url(#arrow-tip)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
          />
        ))}
      </svg>

      {/* Labels */}
      {labels.map((l, i) => (
        <motion.div
          key={l.name}
          className="absolute pointer-events-none"
          style={{ left: l.x, top: l.y, transform: "translate(-50%, -50%)" }}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
        >
          <span className="block whitespace-nowrap text-[9px] md:text-[11px] font-tech font-bold uppercase tracking-wider text-white/90 px-2 py-1 rounded-md border border-white/10 bg-background/60 backdrop-blur-sm">
            {l.name}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}
