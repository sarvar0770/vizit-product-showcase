import { useState } from "react";
import { Phone, Mail, MapPin, Send, ArrowRight, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./animations";

const contacts = [
  {
    icon: Phone,
    title: "Телефон",
    lines: ["+7 (727) 123-45-67", "+7 (700) 987-65-43"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@vizit.com.kz"],
  },
  {
    icon: MapPin,
    title: "Адрес",
    lines: ["г. Алматы, ул. Абая 150, офис 12"],
  },
  {
    icon: Clock,
    title: "Режим работы",
    lines: ["Пн–Пт: 9:00–18:00", "Сб: 10:00–15:00"],
  },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputClasses = (field: string) =>
    `w-full rounded-xl border bg-muted/30 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300 ${
      focused === field
        ? "border-accent/50 ring-2 ring-accent/20 bg-background"
        : "border-input hover:border-accent/30"
    }`;

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative container mx-auto px-4 sm:px-6">
        <FadeIn className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-4 py-1.5 text-sm font-semibold mb-5">
            Контакты
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Свяжитесь с нами
          </h2>
          <p className="text-muted-foreground text-lg mt-4">
            Готовы попробовать наши напитки? Оставьте заявку, и мы свяжемся с вами в ближайшее время.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Contact info — 2 cols */}
          <FadeIn direction="left" className="lg:col-span-2 space-y-6">
            {contacts.map((c, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:shadow-md transition-all duration-300">
                  <c.icon className="w-5 h-5 text-secondary-foreground group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1 text-sm">{c.title}</h3>
                  {c.lines.map((line, j) => (
                    <p key={j} className="text-muted-foreground text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="hero-gradient rounded-2xl p-8 mt-4 relative overflow-hidden">
              <div className="absolute inset-0 noise" />
              <div className="relative">
                <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">
                  Станьте партнёром
                </h3>
                <p className="text-primary-foreground/70 mb-5 text-sm leading-relaxed">
                  Мы открыты для сотрудничества с дистрибьюторами и розничными сетями по всему Казахстану.
                </p>
                <a
                  href="mailto:info@vizit.com.kz"
                  className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-all"
                >
                  Написать нам <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Form — 3 cols */}
          <FadeIn direction="right" className="lg:col-span-3">
            <div className="bg-card rounded-2xl p-8 md:p-10 card-elevated border border-border/50">
              <h3 className="font-display text-xl font-bold text-foreground mb-1">Форма обратной связи</h3>
              <p className="text-muted-foreground text-sm mb-8">Заполните форму и мы ответим в течение 24 часов</p>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-accent/10 text-accent rounded-xl p-4 mb-6 text-center text-sm font-medium border border-accent/20"
                  >
                    ✓ Сообщение отправлено! Мы скоро свяжемся с вами.
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Имя</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      className={inputClasses("name")}
                      placeholder="Ваше имя"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Телефон</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                      className={inputClasses("phone")}
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={inputClasses("email")}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Сообщение</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    rows={4}
                    className={`${inputClasses("message")} resize-none`}
                    placeholder="Расскажите, чем мы можем помочь..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Отправить сообщение
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
