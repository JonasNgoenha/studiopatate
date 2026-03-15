import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Combien ça coûte ?",
    answer:
      "Nos prix sont fixes et transparents. À partir de 490 € pour un site one-page, 990 € pour un site 5 pages, et 1 990 € pour un site complet avec blog. Pas d'abonnement mensuel, pas de frais cachés.",
  },
  {
    question: "Combien de temps ça prend ?",
    answer:
      "Votre site est prêt en 3 à 14 jours selon la formule choisie. La formule Présence Pro (la plus populaire) est livrée en 7 jours. On commence dès que vous validez le devis.",
  },
  {
    question: "Est-ce que le site m'appartient ?",
    answer:
      "Oui, à 100%. Vous recevez le code source complet et l'accès à tout. C'est votre site, hébergé où vous voulez. Pas de contrat, pas de dépendance.",
  },
  {
    question: "Je n'ai pas de photos ni de textes, c'est un problème ?",
    answer:
      "Pas du tout. On s'occupe de tout. On utilise des photos professionnelles adaptées à votre activité et on rédige les textes pour vous (inclus dans la formule Site Complet, en option pour les autres formules).",
  },
  {
    question: "Et si je veux des modifications après la livraison ?",
    answer:
      "Chaque formule inclut 1 à 3 tours de modifications. Au-delà, on vous fait un devis pour les changements souhaités. Les petits ajustements de texte sont généralement rapides et peu coûteux.",
  },
  {
    question: "Est-ce que vous faites du e-commerce ?",
    answer:
      "Pas pour le moment. On se concentre sur les sites vitrine pour artisans et entreprises de services. C'est notre spécialité, et on préfère faire une chose bien plutôt que tout faire à moitié.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 sm:py-28"
      data-testid="faq-section"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-4">
            Questions fréquentes
          </h2>
          <p className="animate-on-scroll text-muted-foreground text-lg">
            Tout ce que vous devez savoir avant de vous lancer.
          </p>
        </div>

        <div className="animate-on-scroll">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border border-border rounded-xl px-6 data-[state=open]:bg-card data-[state=open]:shadow-sm transition-all"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left text-base font-semibold py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
