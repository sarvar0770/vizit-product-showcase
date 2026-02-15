import { motion } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import vizitProduct from "@/assets/vizit-product-nobg.png";
import { MagneticButton, Counter } from "./animations";

const stats = [
  { value: 15, suffix: "+", label: "Лет на рынке" },
  { value: 30, suffix: "+", label: "Видов напитков" },
  { value: 500, suffix: "K+", label: "Довольных клиентов" },
];

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 noise" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(199, 100%, 48%) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/6 w-[300px] h-[300px] rounded-full opacity-8"
        style={{ background: "radial-gradient(circle, hsl(214, 100%, 45%) 0%, transparent 70%)" }}
        animate={{ scale: [1.2, 1, 1.2], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative container mx-auto px-4 sm:px-6 pt-28 pb-20 md:pt-32 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 mb-6 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-primary-foreground/80 text-sm font-medium">Компания «Визит» — с 2010 года</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-primary-foreground leading-[1.05] mb-6"
            >
              Освежающие
              <br />
              напитки{" "}
              <span className="relative">
                <span className="text-accent">нового</span>
                <motion.svg
                  viewBox="0 0 286 73"
                  fill="none"
                  className="absolute -bottom-2 -left-2 w-[calc(100%+16px)]"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                >
                  <motion.path
                    d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 284.891 72.7998 284.07 32.4314C283.767 18.5038 222.108 25.3484 205.765 31.4078"
                    stroke="hsl(199, 100%, 48%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ pathLength: 0 }}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
                  />
                </motion.svg>
              </span>
              <br />
              поколения
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-lg md:text-xl text-primary-foreground/70 max-w-xl mb-10 leading-relaxed"
            >
              Натуральные ингредиенты, яркий вкус и бодрящая свежесть в каждой банке.
              Откройте мир вкусов от компании «Визит».
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <MagneticButton>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-accent-foreground hover:brightness-110 transition-all shadow-lg glow"
                >
                  Узнать больше
                  <ChevronRight className="w-4 h-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 backdrop-blur-sm px-8 py-4 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-all"
                >
                  Заказать
                </a>
              </MagneticButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex gap-8 md:gap-12"
            >
              {stats.map((s, i) => (
                <div key={i} className="text-left">
                  <span className="block font-display text-3xl md:text-4xl font-black text-primary-foreground">
                    <Counter target={s.value} suffix={s.suffix} />
                  </span>
                  <span className="text-primary-foreground/50 text-sm">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Product image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center relative"
          >
            <div className="absolute inset-0 m-auto w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
            <motion.img
              src={vizitProduct}
              alt="Продукция компании Визит — газированный напиток Анар Fresh"
              className="relative max-h-[550px] object-contain drop-shadow-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Прокрутите вниз</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
