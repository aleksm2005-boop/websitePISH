export default function Footer() {
  const navLinks = [
    { label: "О компании", href: "#mission" },
    { label: "Портфель", href: "#products" },
    { label: "Производство", href: "#labs" },
    { label: "Качество", href: "#licenses" },
    { label: "Команда", href: "#team" },
    { label: "Партнёры", href: "#partners" },
    { label: "Отчётность", href: "#reporting" },
    { label: "Контакты", href: "#contacts" },
  ];

  const legalLinks = [
    { label: "Политика конфиденциальности", href: "#" },
    { label: "Политика cookie", href: "#" },
    { label: "Обработка персональных данных", href: "#" },
    { label: "Ограничение ответственности", href: "#" },
    { label: "Антикоррупционная политика", href: "#" },
  ];

  return (
    <footer className="border-t border-white/5 relative z-10">
      {/* Main footer */}
      <div className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <span className="font-tech font-bold text-white text-base tracking-wide block mb-4">
                НПО «Моторы будущего»
              </span>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Научно-производственное объединение, специализирующееся на разработке и производстве электрических машин нового поколения.
              </p>
              <div className="flex gap-4">
                {["VK", "Telegram"].map((l) => (
                  <a key={l} href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-[11px] font-tech font-bold text-white uppercase tracking-widest mb-4">Навигация</h4>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-muted-foreground hover:text-white transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacts */}
            <div>
              <h4 className="text-[11px] font-tech font-bold text-white uppercase tracking-widest mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>+7 (347) 272-30-00</li>
                <li>info@npo-mb.ru</li>
                <li>г. Уфа, ул. К. Маркса, 12/4</li>
              </ul>
              <h4 className="text-[11px] font-tech font-bold text-white uppercase tracking-widest mt-6 mb-3">Режим работы</h4>
              <p className="text-sm text-muted-foreground">Пн–Пт: 09:00 – 18:00</p>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[11px] font-tech font-bold text-white uppercase tracking-widest mb-4">Документы</h4>
              <ul className="space-y-2">
                {legalLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-muted-foreground hover:text-white transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-4 md:py-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-muted-foreground/60">
            <p>&copy; 2024–2026 НПО «Моторы будущего». Все права защищены.</p>
            <div className="flex flex-wrap gap-4 items-center">
              <span>ИНН: XXXXXXXXXX</span>
              <span className="hidden md:inline">|</span>
              <span>ОГРН: XXXXXXXXXXXXX</span>
              <span className="hidden md:inline">|</span>
              <span>КПП: XXXXXXXXX</span>
            </div>
            <p>Минобрнауки РФ</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
