import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-95" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          <p className="text-accent font-semibold text-sm md:text-base tracking-widest uppercase mb-4 animate-fade-in">
            Компания «Визит»
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-tight mb-6">
            Освежающие напитки{" "}
            <span className="text-accent">нового поколения</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-10 leading-relaxed">
            Натуральные ингредиенты, яркий вкус и бодрящая свежесть в каждой банке.
            Откройте мир вкусов от компании «Визит».
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-8 py-4 text-base font-bold text-accent-foreground hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
            >
              Узнать больше
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 px-8 py-4 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-all"
            >
              Заказать
            </a>
          </div>
        </div>
      </div>

      {/* Product image */}
      <div className="hidden lg:block absolute right-10 xl:right-20 bottom-0 w-[500px] h-[600px]">
        <img
          src={heroBanner}
          alt="Продукция компании Визит — освежающие напитки"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;
