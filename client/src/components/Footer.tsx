import { Logo } from "./Logo";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12" data-testid="footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size={28} />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Sites web professionnels pour artisans et entreprises de services en France.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Comment ça marche", id: "comment-ca-marche" },
                { label: "Nos offres", id: "offre" },
                { label: "Réalisations", id: "realisations" },
                { label: "FAQ", id: "faq" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="mailto:contact@studiopatate.fr" className="hover:text-foreground transition-colors">
                  contact@studiopatate.fr
                </a>
              </li>
              <li>
                <a href="tel:+33600000000" className="hover:text-foreground transition-colors">
                  06 XX XX XX XX
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Légal</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <button
                  onClick={() => scrollToSection("mentions-legales")}
                  className="hover:text-foreground transition-colors"
                >
                  Mentions légales
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("mentions-legales")}
                  className="hover:text-foreground transition-colors"
                >
                  Politique de confidentialité
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Studio Patate. Fait avec 🥔 en France.
          </p>
          <a
            href="https://www.perplexity.ai/computer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Created with Perplexity Computer
          </a>
        </div>
      </div>
    </footer>
  );
}
