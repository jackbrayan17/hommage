import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "En mémoire", description: "Un espace de recueillement et de souvenirs." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
