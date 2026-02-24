import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import motorTest from "@/assets/motor-test.jpg";

const SUBTITLE = "Научно-производственное объединение «Моторы будущего»";

export default function HeroSection() {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Start typing slowly on mount
    intervalRef.current = setInterval(() => {
      indexRef.current++;
      setDisplayed(SUBTITLE.slice(0, indexRef.current));
      if (indexRef.current >= SUBTITLE.length && intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 70);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background z-10" />
        <img src={motorTest} alt="Испытание двигателя" className="w-full h-full object-cover opacity-30" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20 flex flex-col items-center justify-center text-center w-full" style={{ paddingTop: "15vh", paddingBottom: "20vh" }}>
        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-tech font-bold text-white leading-none mb-6 md:mb-8 tracking-tight"
        >
          СОЗДАЁМ<br />СЕРДЦЕ ТЕХНИКИ
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center"
        >
          <p className="text-white text-base sm:text-xl md:text-2xl lg:text-3xl font-tech font-medium">
            {displayed}
            <span className="inline-block w-0.5 h-5 md:h-7 bg-white ml-1 animate-pulse align-middle" />
          </p>
        </motion.div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
}
