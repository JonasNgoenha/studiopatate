import { Star } from "lucide-react";

{/* PLACEHOLDER TESTIMONIALS — Replace with real testimonials when available */}
const testimonials = [
  {
    name: "Marc D.",
    trade: "Plombier à Amiens",
    rating: 5,
    text: "J'avais essayé PagesJaunes, c'était cher et le résultat nul. Avec Studio Patate, mon site était prêt en 5 jours. J'ai eu 3 appels la première semaine.",
    initials: "MD",
  },
  {
    name: "Sophie L.",
    trade: "Paysagiste à Douai",
    rating: 5,
    text: "Je n'y connaissais rien en web. Ils se sont occupés de tout : textes, photos, mise en ligne. Mon site est superbe et mes clients me le disent.",
    initials: "SL",
  },
  {
    name: "Karim B.",
    trade: "Électricien à Valenciennes",
    rating: 5,
    text: "Le prix est honnête et surtout, le site m'appartient. Pas d'abonnement à 50€/mois comme chez Simplébo. Je recommande.",
    initials: "KB",
  },
];

export function TestimonialsSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-card"
      data-testid="testimonials-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-4">
            Ce que disent nos clients
          </h2>
          <p className="animate-on-scroll text-muted-foreground text-lg">
            Des artisans comme vous, satisfaits de leur nouveau site.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 stagger-children">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="animate-on-scroll bg-background rounded-2xl p-7 border border-border shadow-sm"
              data-testid={`testimonial-${t.initials.toLowerCase()}`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="text-primary fill-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed mb-6 text-foreground/85">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-semibold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.trade}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
