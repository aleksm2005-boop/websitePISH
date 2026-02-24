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
  { label: "Канал НПО", href: "#" },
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
    <section id="contacts" className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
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
          className="grid lg:grid-cols-5 gap-8 items-stretch"
        >
          {/* Left info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="glass-card p-6">
              <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Контакты</h3>
              <div className="space-y-4">
                {[
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>, label: "+7 (347) 272-30-00" },
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>, label: "info@npo-mb.ru" },
                  { icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>, label: "г. Уфа, ул. К. Маркса, 12/4" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3 text-base text-muted-foreground">
                    <span className="text-white w-6 flex-shrink-0 mt-0.5">{c.icon}</span>
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>


            <div className="glass-card p-6 flex-1 flex flex-col">
              <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Мессенджеры и каналы</h3>
              <div className="flex flex-col gap-3 flex-1 justify-between">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
