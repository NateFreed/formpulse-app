import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FormPulse — Beautiful Forms That Convert",
  description: "Build forms, surveys, and lead capture pages in minutes. Drag-and-drop editor, conditional logic, and integrations. From $10/mo.",
  openGraph: {
    title: "FormPulse - Form Builder & Lead Capture",
    description: "Build beautiful forms in minutes. Typeform alternative from $10/mo.",
    type: "website",
    siteName: "FormPulse",
  },
  twitter: {
    card: "summary_large_image",
    title: "FormPulse - Form Builder & Lead Capture",
    description: "Build beautiful forms in minutes. Typeform alternative from $10/mo.",
  },
  keywords: ["form builder", "online forms", "typeform alternative", "lead capture", "survey builder", "contact form"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
