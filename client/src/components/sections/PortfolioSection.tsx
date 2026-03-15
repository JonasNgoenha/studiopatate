import { Wrench, Zap, TreePine, Car } from "lucide-react";

const showcases = [
  {
    icon: Wrench,
    category: "Plomberie",
    title: "Durand Plomberie",
    location: "Amiens",
    color: "bg-blue-500/10 text-blue-600",
    bgGradient: "from-blue-100 to-blue-50 dark:from-blue-950/30 dark:to-blue-950/10",
  },
  {
    icon: Zap,
    category: "Électricité",
    title: "Morel Électricité",
    location: "Valenciennes",
    color: "bg-amber-500/10 text-amber-600",
    bgGradient: "from-amber-100 to-amber-50 dark:from-amber-950/30 dark:to-amber-950/10",
  },
  {
    icon: TreePine,
    category: "Paysagisme",
    title: "Jardins du Nord",
    location: "Douai",
    color: "bg-green-500/10 text-green-600",
    bgGradient: "from-green-100 to-green-50 dark:from-green-950/30 dark:to-green-950/10",
  },
  {
    icon: Car,
    category: "Garage auto",
    title: "Garage Martin",
    location: "Arras",
    color: "bg-red-500/10 text-red-600",
    bgGradient: "from-red-100 to-red-50 dark:from-red-950/30 dark:to-red-950/10",
  },
];

export function PortfolioSection() {
  return (
    <section
      id="realisations"
      className="py-20 sm:py-28"
      data-testid="portfolio-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-4">
            Ce qu'on sait faire
          </h2>
          <p className="animate-on-scroll text-muted-foreground text-lg max-w-xl mx-auto">
            Des sites pensés pour votre métier. Chaque secteur a ses besoins, et on les connaît.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {showcases.map((item) => (
            <div
              key={item.title}
              className="animate-on-scroll group"
              data-testid={`portfolio-card-${item.category.toLowerCase()}`}
            >
              <div className={`relative rounded-2xl overflow-hidden border border-border bg-gradient-to-b ${item.bgGradient}`}>
                {/* Placeholder image area */}
                <div className="aspect-[4/3] flex items-center justify-center">
                  <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center`}>
                    <item.icon size={28} />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 bg-background/80 backdrop-blur-sm">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${item.color} mb-2`}>
                    {item.category}
                  </span>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.location}</p>

                  <button
                    disabled
                    className="mt-4 w-full py-2.5 text-xs font-medium border border-border rounded-lg text-muted-foreground cursor-not-allowed opacity-60"
                    data-testid={`portfolio-btn-${item.category.toLowerCase()}`}
                  >
                    Bientôt disponible
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
