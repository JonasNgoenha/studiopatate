import { ArrowDown } from "lucide-react";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-[-5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-[47%_53%_42%_58%/55%_45%_55%_45%] bg-primary/8 blur-2xl" />
        <div className="absolute bottom-10 left-[-8%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-[52%_48%_45%_55%/48%_52%_48%_52%] bg-primary/5 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
            Sites livrés en 7 jours
          </div>

          {/* Main heading */}
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-foreground mb-6">
            Votre site web pro,{" "}
            <span className="text-primary">clé en main</span>
            <br />
            <span className="text-foreground/70 font-medium">pour faire décoller votre activité</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            On crée des sites web sur-mesure pour les artisans et entreprises de services en France.
            Prix fixe, livré en 7 jours. Pas d'abonnement, pas de surprise.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection("offre")}
              className="px-8 py-4 text-base font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover:shadow-lg active:scale-[0.98]"
              data-testid="hero-cta-primary"
            >
              Voir ce qu'on peut faire pour vous
            </button>
            <button
              onClick={() => scrollToSection("comment-ca-marche")}
              className="px-8 py-4 text-base font-semibold border-2 border-border text-foreground rounded-full hover:bg-accent/50 transition-all active:scale-[0.98]"
              data-testid="hero-cta-secondary"
            >
              Comment ça marche ?
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-12 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 16 16" className="w-4 h-4 text-primary" fill="currentColor"><path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z"/></svg>
              Prix fixe dès 490 €
            </span>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 16 16" className="w-4 h-4 text-primary" fill="currentColor"><path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z"/></svg>
              Le site vous appartient à 100%
            </span>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 16 16" className="w-4 h-4 text-primary" fill="currentColor"><path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z"/></svg>
              Zéro abonnement
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("probleme")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        aria-label="Défiler vers le bas"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
}
