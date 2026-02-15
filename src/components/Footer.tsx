import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden">
      {/* Top wave */}
      <div className="hero-gradient">
        <div className="absolute inset-0 noise" />
        <div className="relative container mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-1">
              <span className="font-display text-2xl font-black text-primary-foreground tracking-tight">ВИЗИТ</span>
              <p className="text-primary-foreground/60 mt-4 text-sm leading-relaxed max-w-xs">
                Производитель натуральных газированных напитков в Казахстане. Свежесть, качество и вкус с 2010 года.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm tracking-wider uppercase">Навигация</h4>
              <nav className="space-y-3">
                {[
                  { label: "Главная", href: "#hero" },
                  { label: "О продукте", href: "#about" },
                  { label: "Как это работает", href: "#how" },
                  { label: "Отзывы", href: "#reviews" },
                  { label: "Контакты", href: "#contact" },
                ].map((l, i) => (
                  <a key={i} href={l.href} className="block text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-300">
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm tracking-wider uppercase">Продукция</h4>
              <nav className="space-y-3">
                {["Газированные напитки", "Натуральные соки", "Fresh линейка", "Энерджи"].map((l, i) => (
                  <span key={i} className="block text-sm text-primary-foreground/50">
                    {l}
                  </span>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="font-display font-bold text-primary-foreground mb-4 text-sm tracking-wider uppercase">Контакты</h4>
              <div className="space-y-3 text-sm text-primary-foreground/50">
                <p>+7 (727) 123-45-67</p>
                <p>info@vizit.com.kz</p>
                <p>г. Алматы, ул. Абая 150</p>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/40">
              © {new Date().getFullYear()} Визит. Все права защищены.
            </p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/40 hover:text-primary-foreground hover:border-primary-foreground/40 transition-all"
              aria-label="Наверх"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
