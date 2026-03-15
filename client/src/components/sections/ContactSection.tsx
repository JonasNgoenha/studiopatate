import { useState } from "react";
import { Send, Mail, Phone } from "lucide-react";

const businessTypes = [
  "Plomberie / Chauffage",
  "Électricité",
  "Maçonnerie / BTP",
  "Paysagisme / Jardinage",
  "Garage auto / Mécanique",
  "Coiffure / Beauté",
  "Nettoyage / Entretien",
  "Autre activité de service",
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, this would send the form data to a backend
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-foreground text-background"
      data-testid="contact-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Heading + info */}
          <div className="animate-on-scroll">
            <h2 className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-bold tracking-tight mb-6">
              Prêt à avoir un site pro ?
            </h2>
            <p className="text-lg opacity-75 leading-relaxed mb-8 max-w-lg">
              Remplissez le formulaire et on revient vers vous sous 24h avec une proposition
              adaptée à votre activité. C'est gratuit et sans engagement.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:contact@studiopatate.fr"
                className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity"
                data-testid="contact-email"
              >
                <Mail size={20} className="text-primary" />
                <span>contact@studiopatate.fr</span>
              </a>
              <a
                href="tel:+33600000000"
                className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity"
                data-testid="contact-phone"
              >
                <Phone size={20} className="text-primary" />
                <span>06 XX XX XX XX</span>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="animate-on-scroll">
            {submitted ? (
              <div className="bg-background/5 border border-background/10 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Message envoyé !</h3>
                <p className="opacity-70">
                  On revient vers vous dans les 24 prochaines heures.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-testid="contact-form"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium opacity-70 mb-1.5">
                      Nom complet
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 rounded-xl bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium opacity-70 mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jean@exemple.fr"
                      className="w-full px-4 py-3 rounded-xl bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium opacity-70 mb-1.5">
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="06 12 34 56 78"
                      className="w-full px-4 py-3 rounded-xl bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      data-testid="input-phone"
                    />
                  </div>
                  <div>
                    <label htmlFor="business-type" className="block text-sm font-medium opacity-70 mb-1.5">
                      Type d'activité
                    </label>
                    <select
                      id="business-type"
                      name="business-type"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-background/5 border border-background/15 text-background focus:outline-none focus:ring-2 focus:ring-primary text-sm appearance-none"
                      defaultValue=""
                      data-testid="select-business-type"
                    >
                      <option value="" disabled className="text-foreground">
                        Choisir...
                      </option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type} className="text-foreground bg-background">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium opacity-70 mb-1.5">
                    Votre message (optionnel)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Décrivez brièvement votre activité et ce que vous attendez de votre site web..."
                    className="w-full px-4 py-3 rounded-xl bg-background/5 border border-background/15 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  data-testid="submit-contact"
                >
                  <Send size={18} />
                  Envoyer ma demande
                </button>

                <p className="text-xs opacity-50 text-center">
                  En envoyant ce formulaire, vous acceptez d'être contacté par Studio Patate.
                  Vos données ne sont jamais partagées avec des tiers.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
