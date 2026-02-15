import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Контакты</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Свяжитесь с нами
          </h2>
          <p className="text-muted-foreground text-lg mt-4">
            Готовы попробовать наши напитки? Оставьте заявку, и мы свяжемся с вами в ближайшее время.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Телефон</h3>
                <p className="text-muted-foreground">+7 (727) 123-45-67</p>
                <p className="text-muted-foreground">+7 (700) 987-65-43</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Email</h3>
                <p className="text-muted-foreground">info@vizit.com.kz</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Адрес</h3>
                <p className="text-muted-foreground">г. Алматы, ул. Абая 150, офис 12</p>
              </div>
            </div>

            <div className="hero-gradient rounded-2xl p-8 mt-8">
              <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">
                Станьте нашим партнёром
              </h3>
              <p className="text-primary-foreground/80 mb-4 leading-relaxed">
                Мы открыты для сотрудничества с дистрибьюторами и розничными сетями по всему Казахстану.
              </p>
              <a href="mailto:info@vizit.com.kz" className="inline-flex items-center gap-2 text-accent font-semibold hover:underline">
                Написать нам <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card rounded-2xl p-8 card-elevated">
            <h3 className="font-display text-xl font-bold text-foreground mb-6">Форма обратной связи</h3>
            {sent && (
              <div className="bg-secondary text-secondary-foreground rounded-lg p-3 mb-4 text-center text-sm font-medium">
                Сообщение отправлено! Мы скоро свяжемся с вами.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Имя</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Ваше имя"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Сообщение</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder="Ваше сообщение..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
