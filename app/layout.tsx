import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Agen — AI Social Studio", description: "Pusat kendali agen media sosial berbasis Gemini dan n8n" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
