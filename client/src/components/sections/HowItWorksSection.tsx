import { Search, Paintbrush, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "On analyse votre activité",
    description:
      "Vous remplissez un questionnaire rapide. On étudie votre métier, vos concurrents locaux et ce qui fonctionne dans votre secteur.",
  },
  {
    icon: Paintbrush,
    number: "02",
    title: "On crée votre site sur-mesure",
    description:
      "Design professionnel, textes adaptés à votre activité, optimisation pour Google. Tout est fait pour vous.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Vous validez et c'est en ligne",
    description:
      "On vous présente le résultat. Vous demandez les ajustements, on les fait. Votre site est en ligne en 7 jours.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="comment-ca-marche"
      className="py-20 sm:py-28"
      data-testid="how-it-works-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-4">
            Comment ça marche
          </h2>
          <p className="animate-on-scroll text-muted-foreground text-lg max-w-xl mx-auto">
            Trois étapes. Pas de réunions interminables, pas de jargon technique.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 sm:gap-12 stagger-children">
          {steps.map((step) => (
            <div
              key={step.number}
              className="animate-on-scroll relative group"
            >
              {/* Connector line (hidden on last + mobile) */}
              <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-border group-last:hidden" />

              <div className="flex flex-col items-start">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <step.icon size={24} />
                  </div>
                  <span className="text-4xl font-bold text-primary/20">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
