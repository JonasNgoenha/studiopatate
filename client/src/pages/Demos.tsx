import { Lock } from "lucide-react";
import { Logo } from "@/components/Logo";

/**
 * Demos route placeholder — will later host password-protected client demos.
 * Structure is in place for future development.
 */
export default function Demos() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4" data-testid="demos-page">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <Logo size={36} />
        </div>
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Lock size={28} className="text-primary" />
        </div>
        <h1 className="text-2xl font-bold mb-3">Espace démos clients</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Cet espace est réservé à nos clients pour prévisualiser leur site avant mise en ligne.
          Un mot de passe vous sera communiqué par email.
        </p>
        <div className="space-y-3 max-w-xs mx-auto">
          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            data-testid="demo-password-input"
          />
          <button
            className="w-full py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-primary/90 transition-all"
            data-testid="demo-access-button"
          >
            Accéder à la démo
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-6">
          <a href="/#/" className="text-primary hover:underline">← Retour au site</a>
        </p>
      </div>
    </div>
  );
}
