import { Search, ShoppingCart, Truck, ThumbsUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Выберите продукт",
    description: "Ознакомьтесь с нашей линейкой напитков и выберите любимый вкус.",
  },
  {
    icon: ShoppingCart,
    step: "02",
    title: "Оформите заказ",
    description: "Оставьте заявку на сайте или свяжитесь с нами по телефону.",
  },
  {
    icon: Truck,
    step: "03",
    title: "Доставка",
    description: "Мы доставим продукцию в кратчайшие сроки по всему Казахстану.",
  },
  {
    icon: ThumbsUp,
    step: "04",
    title: "Наслаждайтесь",
    description: "Откройте банку и насладитесь освежающим вкусом «Визит»!",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Процесс</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Как это работает
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative text-center group">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <s.icon className="w-10 h-10 text-secondary-foreground group-hover:text-primary-foreground transition-colors duration-300" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                  {s.step}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
