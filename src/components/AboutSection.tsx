import { Droplets, Leaf, Sparkles, Shield, Zap } from "lucide-react";
import vizitMohito from "@/assets/vizit-mohito.jpg";
import vizitTarhun from "@/assets/vizit-tarhun.jpg";
import vizitBuratino from "@/assets/vizit-buratino.jpg";
import { FadeIn, StaggerContainer, StaggerItem, Parallax } from "./animations";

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

const composition = [
  "Артезианская вода высшей категории",
  "Натуральные фруктовые экстракты",
  "Без консервантов и ГМО",
  "Сертификация ISO 22000",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 section-gradient relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-4 py-1.5 text-sm font-semibold mb-5">
            О продукте
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            Почему выбирают{" "}
            <span className="text-gradient">«Визит»</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Мы создаём напитки, которые дарят настоящее удовольствие. Каждая банка — это сочетание
            природной свежести, инновационных технологий и заботы о вашем здоровье.
          </p>
        </FadeIn>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" staggerDelay={0.08}>
          {advantages.map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-card rounded-2xl p-8 card-elevated group h-full border border-transparent hover:border-accent/20 transition-colors duration-500">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-accent group-hover:shadow-lg group-hover:glow transition-all duration-500">
                  <item.icon className="w-7 h-7 text-secondary-foreground group-hover:text-accent-foreground transition-colors duration-500" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3 line-decoration">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mt-6">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2} className="mt-20">
          <div className="bg-card rounded-3xl overflow-hidden card-elevated border border-border/50">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold mb-5 w-fit">
                  Технология
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-5">
                  Состав и технология
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Наши напитки производятся на современном оборудовании с применением технологии мягкой газации,
                  которая сохраняет все полезные свойства натуральных ингредиентов.
                </p>
                <ul className="space-y-4">
                  {composition.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground group/item">
                      <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-accent/20 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative bg-muted/30 flex items-center justify-center p-10 min-h-[300px]">
                <Parallax speed={0.15} className="flex items-end justify-center gap-4 md:gap-6">
                  <img src={vizitBuratino} alt="Визит Буратино" className="h-48 md:h-64 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" />
                  <img src={vizitTarhun} alt="Визит Тархун" className="h-52 md:h-72 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" />
                  <img src={vizitMohito} alt="Визит Мохито" className="h-48 md:h-64 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" />
                </Parallax>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
