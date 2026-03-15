import { Check, Star } from "lucide-react";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const packages = [
  {
    name: "Vitrine Express",
    price: "490",
    delivery: "3 jours",
    description: "L'essentiel pour exister en ligne",
    featured: false,
    features: [
      "1 page scrollable complète",
      "Design professionnel responsive",
      "Formulaire de contact",
      "Optimisation Google de base",
      "Mobile-first",
      "1 tour de modifications",
      "30 jours de support email",
    ],
  },
  {
    name: "Présence Pro",
    price: "990",
    delivery: "7 jours",
    description: "Le choix le plus populaire",
    featured: true,
    features: [
      "5 pages (Accueil, Services, À propos, Galerie, Contact)",
      "Design semi-personnalisé",
      "Formulaire de contact + Google Maps",
      "SEO complet (titres, descriptions, balises)",
      "Google Analytics + Search Console",
      "Page mentions légales + cookies",
      "2 tours de modifications",
      "30 jours de support email",
    ],
  },
  {
    name: "Site Complet",
    price: "1 990",
    delivery: "14 jours",
    description: "Pour les entreprises ambitieuses",
    featured: false,
    features: [
      "8 à 12 pages sur-mesure",
      "Design entièrement personnalisé",
      "Blog intégré",
      "Formulaires multiples (contact, devis, newsletter)",
      "Calendly / système de réservation",
      "SEO avancé + sitemap + schema",
      "Rédaction IA incluse (5 pages)",
      "3 tours de modifications",
      "60 jours de support email",
    ],
  },
];

const addons = [
  { name: "Blog / CMS", price: "300" },
  { name: "Intégration Calendly", price: "150" },
  { name: "Rédaction (par page)", price: "150" },
  { name: "Page supplémentaire", price: "200" },
  { name: "Fiche Google Business", price: "150" },
];

export function PricingSection() {
  return (
    <section
      id="offre"
      className="py-20 sm:py-28 bg-card"
      data-testid="pricing-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-4">
            Prix fixe, pas d'abonnement, pas de surprise
          </h2>
          <p className="animate-on-scroll text-muted-foreground text-lg max-w-2xl mx-auto">
            Le site vous appartient à 100%. Code source inclus. Pas de contrat, pas d'engagement mensuel.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 stagger-children mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`animate-on-scroll relative rounded-2xl p-8 transition-all ${
                pkg.featured
                  ? "bg-foreground text-background ring-2 ring-primary shadow-xl scale-[1.02] lg:scale-105"
                  : "bg-background border border-border shadow-sm hover:shadow-md"
              }`}
              data-testid={`pricing-card-${pkg.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Le plus populaire
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-1">{pkg.name}</h3>
                <p className={`text-sm ${pkg.featured ? "opacity-70" : "text-muted-foreground"}`}>
                  {pkg.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  <span className={`text-lg ${pkg.featured ? "opacity-60" : "text-muted-foreground"}`}>€</span>
                </div>
                <p className={`text-sm mt-1 ${pkg.featured ? "opacity-60" : "text-muted-foreground"}`}>
                  Livré en {pkg.delivery}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className={`mt-0.5 shrink-0 ${
                        pkg.featured ? "text-primary" : "text-primary"
                      }`}
                    />
                    <span className={pkg.featured ? "opacity-90" : ""}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollToSection("contact")}
                className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all active:scale-[0.98] ${
                  pkg.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
                data-testid={`pricing-cta-${pkg.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                Demander un devis gratuit
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="animate-on-scroll max-w-2xl mx-auto">
          <h3 className="text-center text-lg font-semibold mb-6">
            Options à la carte
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="flex items-center justify-between px-5 py-3 bg-background rounded-xl border border-border"
              >
                <span className="text-sm font-medium">{addon.name}</span>
                <span className="text-sm font-semibold text-primary">+{addon.price} €</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
