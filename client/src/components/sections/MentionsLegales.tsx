export function MentionsLegales() {
  return (
    <section
      id="mentions-legales"
      className="py-16 sm:py-20 bg-card"
      data-testid="mentions-legales"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8">Mentions légales</h2>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Éditeur du site</h3>
            <p>
              Studio Patate<br />
              [Nom complet du responsable]<br />
              [Adresse complète]<br />
              SIRET : [à compléter]<br />
              Email : contact@studiopatate.fr<br />
              Téléphone : 06 XX XX XX XX
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Hébergement</h3>
            <p>
              Ce site est hébergé par [Hébergeur]<br />
              [Adresse de l'hébergeur]
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Propriété intellectuelle</h3>
            <p>
              L'ensemble du contenu de ce site (textes, images, logos, design) est la propriété
              exclusive de Studio Patate, sauf mention contraire. Toute reproduction, même partielle,
              est interdite sans autorisation préalable.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Données personnelles</h3>
            <p>
              Les données collectées via le formulaire de contact sont utilisées exclusivement
              pour répondre à votre demande. Conformément au RGPD, vous disposez d'un droit d'accès,
              de rectification et de suppression de vos données. Pour exercer ces droits,
              contactez-nous à contact@studiopatate.fr.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Cookies</h3>
            <p>
              Ce site n'utilise pas de cookies de suivi. Seuls des cookies strictement nécessaires
              au fonctionnement du site peuvent être utilisés.
            </p>
          </div>

          <p className="text-xs opacity-60 pt-4">
            TVA non applicable, article 293B du CGI.
          </p>
        </div>
      </div>
    </section>
  );
}
