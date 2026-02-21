export default function Footer() {
  const legalLinks = [
    { label: "Политика конфиденциальности", href: "#" },
    { label: "Политика cookie", href: "#" },
    { label: "Ограничение ответственности", href: "#" },
    { label: "Обработка персональных данных", href: "#" },
  ];

  return (
    <footer className="border-t border-white/5">
      <div className="border-b border-white/5 py-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {legalLinks.map((l) => (
              <a key={l.label} href={l.href}
                className="text-[11px] text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="font-tech font-bold text-white text-sm">НПО «Моторы будущего»</span>
            <span className="text-[11px] text-muted-foreground">Минобрнауки РФ</span>
          </div>

          <div className="text-center text-[11px] space-y-1">
            <p>&copy; 2026 НПО «Моторы будущего». Все права защищены.</p>
            <p>ИНН: XXXXXXXXXX &nbsp;|&nbsp; ОГРН: XXXXXXXXXXXXX</p>
            <p>г. Уфа, ул. К. Маркса, 12/4</p>
          </div>

          <div className="flex gap-5">
            {["VK", "Telegram", "НПО «МБ»"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition-colors duration-200">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
