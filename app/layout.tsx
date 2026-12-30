import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Stade Militaire · Hommage", description: "Un espace de recueillement et de souvenirs à Yaoundé." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
