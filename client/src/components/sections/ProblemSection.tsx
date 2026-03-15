export function ProblemSection() {
  return (
    <section
      id="probleme"
      className="py-20 sm:py-28 bg-foreground text-background"
      data-testid="problem-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="animate-on-scroll text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold leading-tight mb-6">
            Vos concurrents ont un site web.
            <br />
            <span className="opacity-60">Pas vous ?</span>
          </h2>
          <p className="animate-on-scroll text-lg sm:text-xl opacity-75 leading-relaxed mb-12 max-w-2xl mx-auto">
            Quand un client cherche "plombier Amiens" ou "électricien Douai" sur Google,
            c'est votre concurrent qui apparaît. Pas vous.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6 max-w-4xl mx-auto stagger-children">
          <div className="animate-on-scroll text-center p-6">
            <div className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold text-primary mb-2">
              47%
            </div>
            <p className="opacity-70 text-sm leading-relaxed">
              des artisans en France n'ont toujours pas de site internet
            </p>
          </div>

          <div className="animate-on-scroll text-center p-6">
            <div className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold text-primary mb-2">
              70%
            </div>
            <p className="opacity-70 text-sm leading-relaxed">
              des recherches locales se font sur mobile. Votre futur client vous cherche maintenant
            </p>
          </div>

          <div className="animate-on-scroll text-center p-6">
            <div className="text-[clamp(2.5rem,5vw,3.5rem)] font-bold text-primary mb-2">
              1
            </div>
            <p className="opacity-70 text-sm leading-relaxed">
              Un seul nouveau chantier suffit pour rentabiliser votre site web
            </p>
          </div>
        </div>

        <div className="animate-on-scroll text-center mt-12">
          <p className="text-lg font-medium opacity-90">
            Un site pro, c'est votre vitrine. Et en 2026, ne pas en avoir, c'est comme ne pas avoir de carte de visite.
          </p>
        </div>
      </div>
    </section>
  );
}
