import { useState } from "react";
import { motion } from "framer-motion";

type FormState = {
  name: string;
  phone: string;
  email: string;
  org: string;
  position: string;
  subject: string;
  message: string;
  consent: boolean;
};

const initialForm: FormState = {
  name: "", phone: "", email: "", org: "", position: "",
  subject: "", message: "", consent: false,
};

const qrCodes = [
  { label: "Telegram", href: "https://t.me/" },
  { label: "ВКонтакте", href: "https://vk.com/" },
  { label: "Канал ПИШ", href: "#" },
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) errs.name = "Введите имя";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Некорректный email";
    if (!form.message.trim()) errs.message = "Введите сообщение";
    if (!form.consent) errs.consent = "Необходимо согласие";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
    setTimeout(() => { setSent(false); setForm(initialForm); }, 6000);
  };

  const inputClass = (field: keyof FormState) =>
    `w-full bg-white/5 border ${errors[field] ? "border-red-500/60" : "border-white/10"} rounded-lg p-3.5 text-white placeholder-white/30 focus:border-primary focus:outline-none transition text-sm`;

  return (
    <section id="contacts" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Контакты</p>
          <h2 className="section-title">Обсудим проект</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-5 gap-8 items-start"
        >
          {/* Left info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Контакты</h3>
              <div className="space-y-4">
                {[
                  { icon: "📞", label: "+7 (347) 272-30-00" },
                  { icon: "✉️", label: "info@pish-ugntu.ru" },
                  { icon: "📍", label: "г. Уфа, ул. К. Маркса, 12/4" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3 text-base text-muted-foreground">
                    <span className="text-base w-6 flex-shrink-0 mt-0.5">{c.icon}</span>
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-base font-bold text-white mb-4 uppercase tracking-wider">Руководитель</h3>
              <p className="text-sm text-muted-foreground mb-1">Директор НПО «Моторы будущего»</p>
              <p className="text-base text-white font-bold mb-1">Охотников Максим Валерьевич</p>
              <p className="text-sm text-muted-foreground mb-3">director@pish-ugntu.ru</p>
              <p className="text-sm text-muted-foreground">+7 (347) 272-30-01</p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Мессенджеры и каналы</h3>
              <div className="flex flex-col gap-3">
                {qrCodes.map((q) => (
                  <a
                    key={q.label}
                    href={q.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-center text-[11px] whitespace-nowrap overflow-visible"
                  >
                    {q.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="glass-card p-8 min-h-full flex flex-col overflow-visible">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 text-center py-16"
                >
                  <div className="text-5xl">✅</div>
                  <h3 className="text-xl font-bold text-white">Заявка отправлена!</h3>
                  <p className="text-muted-foreground text-base">Мы свяжемся с вами в ближайшее время.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-4" noValidate>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input name="name" value={form.name} onChange={handleChange} required
                        placeholder="Имя и фамилия *" className={inputClass("name")} />
                      {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input name="phone" value={form.phone} onChange={handleChange}
                        placeholder="Телефон" className={inputClass("phone")} />
                    </div>
                  </div>

                  <div>
                    <input name="email" value={form.email} onChange={handleChange} type="email" required
                      placeholder="Email *" className={inputClass("email")} />
                    {errors.email && <p className="text-red-400 text-[10px] mt-1">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input name="org" value={form.org} onChange={handleChange}
                      placeholder="Организация" className={inputClass("org")} />
                    <input name="position" value={form.position} onChange={handleChange}
                      placeholder="Должность" className={inputClass("position")} />
                  </div>

                  <select name="subject" value={form.subject} onChange={handleChange}
                    className={`${inputClass("subject")} text-white/50`}>
                    <option value="">Тема обращения</option>
                    <option>Совместные НИОКР</option>
                    <option>Заказ производства</option>
                    <option>Целевая подготовка кадров</option>
                    <option>Испытания и сертификация</option>
                    <option>Партнёрство</option>
                    <option>Прочее</option>
                  </select>

                  <div className="flex-1 flex flex-col">
                    <textarea name="message" value={form.message} onChange={handleChange}
                      placeholder="Кратко о задаче или вопросе *"
                      className={`${inputClass("message")} resize-none flex-1 min-h-[120px]`} />
                    {errors.message && <p className="text-red-400 text-[10px] mt-1">{errors.message}</p>}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" name="consent" checked={form.consent}
                        onChange={handleChange}
                        className="mt-0.5 w-4 h-4 accent-primary flex-shrink-0 cursor-pointer" />
                      <span className="text-sm text-muted-foreground leading-relaxed group-hover:text-white/70 transition-colors">
                        Я даю согласие на{" "}
                        <a href="#" className="text-primary hover:underline">обработку персональных данных</a>{" "}
                        в соответствии с Федеральным законом №152-ФЗ
                      </span>
                    </label>
                    {errors.consent && <p className="text-red-400 text-[10px] mt-1">{errors.consent}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full text-center mt-auto">
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
