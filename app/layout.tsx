import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ARA 519 — Casa, no seu ritmo", description: "Painel de casa inteligente com comandos naturais, segurança com confirmação e modo offline." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
