import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#mission",   label: "О НПО" },
  { href: "#products",  label: "НИОКР" },
  { href: "#labs",      label: "Производство" },
  { href: "#licenses",  label: "Лицензии" },
  { href: "#team",      label: "Команда" },
  { href: "#reporting", label: "Отчётность" },
  { href: "#partners",  label: "Партнёры" },
  { href: "#contacts",  label: "Контакты" },
];

function GearIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={{ animation: "spin 8s linear infinite" }}>
      <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" fill="currentColor" opacity="0.9"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-500 ${scrolled ? "top-2" : "top-4"}`}>
      <div
        className="rounded-2xl px-5 py-3 flex items-center justify-between"
        style={{
          background: "rgba(4, 8, 20, 0.3)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid",
          borderImage: "linear-gradient(to right, transparent, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.15) 70%, transparent) 1",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
          <GearIcon className="w-7 h-7 text-primary" />
          <span className="font-tech font-bold text-white text-sm md:text-base tracking-wide whitespace-nowrap">
            МОТОРЫ БУДУЩЕГО
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-5 mx-4">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}
              className="text-[11px] font-bold text-white uppercase tracking-widest hover:text-white transition-colors duration-200 whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contacts" className="hidden sm:block btn-primary text-[10px] px-5 py-2.5 flex-shrink-0">
          Связаться с нами
        </a>

        {/* Burger */}
        <button className="xl:hidden text-white ml-3" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden rounded-b-2xl mt-1"
            style={{
              background: "rgba(4, 8, 20, 0.3)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setTimeout(() => {
                    const id = l.href.replace('#', '');
                    const el = document.getElementById(id);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 300);
                }}
                  className="text-sm font-bold uppercase tracking-wider text-white hover:text-white transition">
                  {l.label}
                </a>
              ))}
              <a href="#contacts" onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                setTimeout(() => {
                  const el = document.getElementById('contacts');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 300);
              }} className="btn-primary text-center mt-2">
                Связаться с нами
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
