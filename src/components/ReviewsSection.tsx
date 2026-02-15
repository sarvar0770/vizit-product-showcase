import { useState } from "react";
import { Star, Send, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "./animations";

const initialReviews = [
  {
    name: "Айгуль Касымова",
    role: "Постоянный покупатель",
    rating: 5,
    text: "Отличные напитки! Вся семья в восторге от вкуса граната. Натуральный и освежающий — идеален для жаркого лета!",
    date: "15 января 2026",
    avatar: "АК",
  },
  {
    name: "Дмитрий Соколов",
    role: "Владелец магазина",
    rating: 5,
    text: "Давно искал качественные газированные напитки без химии для своего магазина. Визит — это именно то, что нужно. Клиенты довольны!",
    date: "2 февраля 2026",
    avatar: "ДС",
  },
  {
    name: "Марина Темирова",
    role: "Фуд-блогер",
    rating: 5,
    text: "Прекрасный вкус и красивая упаковка. Рекомендую всем, кто ценит натуральные продукты. Снимала обзор — подписчики в восторге.",
    date: "10 февраля 2026",
    avatar: "МТ",
  },
];

const ReviewsSection = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setReviews([
      { name, role: "Новый клиент", rating, text, date: "Только что", avatar: name.split(" ").map(w => w[0]).join("").slice(0, 2) },
      ...reviews,
    ]);
    setName("");
    setText("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="reviews" className="py-24 md:py-32 section-gradient relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <FadeIn className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-4 py-1.5 text-sm font-semibold mb-5">
            Отзывы
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Что говорят наши клиенты
          </h2>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 mb-20" staggerDelay={0.1}>
          {reviews.slice(0, 3).map((review, i) => (
            <StaggerItem key={i}>
              <div className="relative bg-card rounded-2xl p-8 card-elevated h-full border border-border/50 group hover:border-accent/20 transition-colors duration-500">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/10 group-hover:text-accent/20 transition-colors" />

                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${j < review.rating ? "fill-accent text-accent" : "text-border"}`}
                    />
                  ))}
                </div>

                <p className="text-foreground leading-relaxed mb-8 text-[15px]">«{review.text}»</p>

                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full hero-gradient-subtle flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{review.avatar}</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-foreground text-sm">{review.name}</span>
                    <span className="text-xs text-muted-foreground">{review.role}</span>
                  </div>
                  <span className="ml-auto text-xs text-muted-foreground">{review.date}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Leave review form */}
        <FadeIn className="max-w-xl mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-10 card-elevated border border-border/50">
            <h3 className="font-display text-xl font-bold text-foreground mb-2 text-center">
              Оставьте свой отзыв
            </h3>
            <p className="text-muted-foreground text-sm text-center mb-8">Ваше мнение помогает нам стать лучше</p>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-accent/10 text-accent rounded-xl p-4 mb-6 text-center text-sm font-medium border border-accent/20"
                >
                  ✓ Спасибо за ваш отзыв!
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Ваше имя</label>
                <input
                  type="text"
                  placeholder="Имя и фамилия"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-input bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Оценка</label>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <button
                      key={j}
                      type="button"
                      onClick={() => setRating(j + 1)}
                      onMouseEnter={() => setHoverRating(j + 1)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 transition-all duration-200 ${
                          j < (hoverRating || rating)
                            ? "fill-accent text-accent scale-100"
                            : "text-border hover:text-accent/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Ваш отзыв</label>
                <textarea
                  placeholder="Расскажите о вашем опыте..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-input bg-muted/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98]"
              >
                <Send className="w-4 h-4" />
                Отправить отзыв
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ReviewsSection;
