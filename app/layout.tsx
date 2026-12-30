import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stade Militaire Hommage · En mémoire des victimes du 26 décembre",
  description: "Stade Militaire Hommage à Yaoundé : allumez une bougie et déposez un bouquet en mémoire des victimes du 26 décembre.",
  keywords: ["Stade Militaire", "hommage", "Yaoundé", "victimes du 26 décembre", "bougies", "bouquets"],
  openGraph: { title: "Stade Militaire Hommage", description: "Près de 94 bougies allumées et 76 bouquets déposés. Déposez les vôtres.", locale: "fr_CM", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
