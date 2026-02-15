import vizitProduct from "@/assets/vizit-product.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 hero-gradient" />

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-semibold text-sm md:text-base tracking-widest uppercase mb-4">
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

          <div className="flex justify-center">
            <img
              src={vizitProduct}
              alt="Продукция компании Визит — газированный напиток Анар Fresh"
              className="max-h-[500px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
