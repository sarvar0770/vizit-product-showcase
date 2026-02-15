import { Droplets, Leaf, Sparkles, Shield, Zap } from "lucide-react";

const advantages = [
  {
    icon: Leaf,
    title: "Натуральные ингредиенты",
    description: "Используем только натуральные экстракты фруктов и ягод без искусственных красителей.",
  },
  {
    icon: Droplets,
    title: "Чистая горная вода",
    description: "Основа каждого напитка — артезианская вода из экологически чистых источников.",
  },
  {
    icon: Sparkles,
    title: "Уникальные рецептуры",
    description: "Авторские рецепты, разработанные лучшими технологами отрасли.",
  },
  {
    icon: Shield,
    title: "Контроль качества",
    description: "Многоступенчатая система контроля на каждом этапе производства.",
  },
  {
    icon: Zap,
    title: "Бодрящий эффект",
    description: "Натуральный тонизирующий эффект без кофеина и энергетиков.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">О продукте</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Почему выбирают <span className="text-gradient">«Визит»</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Мы создаём напитки, которые дарят настоящее удовольствие. Каждая банка — это сочетание
            природной свежести, инновационных технологий и заботы о вашем здоровье.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {advantages.map((item, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-8 card-elevated group"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary transition-colors">
                <item.icon className="w-7 h-7 text-secondary-foreground group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-card rounded-2xl p-8 md:p-12 card-elevated">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Состав и технология
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Наши напитки производятся на современном оборудовании с применением технологии мягкой газации,
                которая сохраняет все полезные свойства натуральных ингредиентов.
              </p>
              <ul className="space-y-3">
                {["Артезианская вода высшей категории", "Натуральные фруктовые экстракты", "Без консервантов и ГМО", "Сертификация ISO 22000"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-sm aspect-square rounded-2xl hero-gradient flex items-center justify-center">
                <span className="font-display text-6xl font-black text-primary-foreground/20">В</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
