import { useState } from "react";
import { Star, Send } from "lucide-react";

const initialReviews = [
  {
    name: "Айгуль К.",
    rating: 5,
    text: "Отличные напитки! Вся семья в восторге от вкуса граната. Натуральный и освежающий!",
    date: "15 января 2026",
  },
  {
    name: "Дмитрий С.",
    rating: 5,
    text: "Давно искал качественные газированные напитки без химии. Визит — это именно то, что нужно.",
    date: "2 февраля 2026",
  },
  {
    name: "Марина Т.",
    rating: 4,
    text: "Прекрасный вкус и красивая упаковка. Рекомендую всем, кто ценит натуральные продукты.",
    date: "10 февраля 2026",
  },
];

const ReviewsSection = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setReviews([
      { name, rating, text, date: "Только что" },
      ...reviews,
    ]);
    setName("");
    setText("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="reviews" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Отзывы</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Что говорят наши клиенты
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {reviews.map((review, i) => (
            <div key={i} className="bg-card rounded-2xl p-8 card-elevated">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-5 h-5 ${j < review.rating ? "fill-accent text-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">«{review.text}»</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">{review.name}</span>
                <span className="text-sm text-muted-foreground">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Leave review form */}
        <div className="max-w-xl mx-auto bg-card rounded-2xl p-8 card-elevated">
          <h3 className="font-display text-xl font-bold text-foreground mb-6 text-center">
            Оставьте свой отзыв
          </h3>
          {submitted && (
            <div className="bg-secondary text-secondary-foreground rounded-lg p-3 mb-4 text-center text-sm font-medium">
              Спасибо за ваш отзыв!
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setRating(j + 1)}
                  className="p-1"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${j < rating ? "fill-accent text-accent" : "text-border hover:text-accent/50"}`}
                  />
                </button>
              ))}
            </div>
            <textarea
              placeholder="Ваш отзыв..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              required
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Отправить отзыв
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
