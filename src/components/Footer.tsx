const Footer = () => {
  return (
    <footer className="hero-gradient py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="font-display text-2xl font-black text-primary-foreground">ВИЗИТ</span>
            <p className="text-primary-foreground/70 mt-3 text-sm leading-relaxed">
              Освежающие напитки нового поколения. Натуральность, качество, вкус.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-3">Навигация</h4>
            <nav className="space-y-2">
              {["Главная", "О продукте", "Как это работает", "Отзывы", "Контакты"].map((l, i) => (
                <a key={i} href={`#${["hero","about","how","reviews","contact"][i]}`} className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {l}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="font-display font-bold text-primary-foreground mb-3">Контакты</h4>
            <p className="text-sm text-primary-foreground/70">+7 (727) 123-45-67</p>
            <p className="text-sm text-primary-foreground/70">info@vizit.com.kz</p>
            <p className="text-sm text-primary-foreground/70 mt-1">г. Алматы, ул. Абая 150</p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-sm text-primary-foreground/50">© 2026 Визит. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
