import { Search, ShoppingCart, Truck, ThumbsUp } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Выберите продукт",
    description: "Ознакомьтесь с нашей линейкой напитков и выберите любимый вкус.",
    color: "from-blue-500/10 to-cyan-500/10",
  },
  {
    icon: ShoppingCart,
    step: "02",
    title: "Оформите заказ",
    description: "Оставьте заявку на сайте или свяжитесь с нами по телефону.",
    color: "from-cyan-500/10 to-teal-500/10",
  },
  {
    icon: Truck,
    step: "03",
    title: "Доставка",
    description: "Мы доставим продукцию в кратчайшие сроки по всему Казахстану.",
    color: "from-teal-500/10 to-emerald-500/10",
  },
  {
    icon: ThumbsUp,
    step: "04",
    title: "Наслаждайтесь",
    description: "Откройте банку и насладитесь освежающим вкусом «Визит»!",
    color: "from-emerald-500/10 to-green-500/10",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative container mx-auto px-4 sm:px-6">
        <FadeIn className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-4 py-1.5 text-sm font-semibold mb-5">
            Процесс
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Как это работает
          </h2>
          <p className="text-muted-foreground text-lg mt-4">
            Четыре простых шага от выбора до наслаждения
          </p>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.12}>
          {steps.map((s, i) => (
            <StaggerItem key={i}>
              <div className="relative group h-full">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-14 left-[calc(50%+48px)] w-[calc(100%-48px)] h-px">
                    <div className="w-full h-full bg-gradient-to-r from-accent/30 to-accent/5" />
                  </div>
                )}

                <div className={`relative bg-gradient-to-br ${s.color} rounded-2xl p-8 h-full border border-border/50 hover:border-accent/30 transition-all duration-500`}>
                  {/* Step badge */}
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center shadow-md glow font-display">
                    {s.step}
                  </div>

                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-card flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-500">
                    <s.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-3 text-center">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed text-center">{s.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default HowItWorksSection;
