import type { Metadata } from "next";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aadil Dev | Full Stack Developer",
    template: "%s | Full Stack Developer",
  },
  description:
    "Full Stack Developer portfolio featuring modern 3D UI, Three.js interactive skills, Next.js, and high-performance web architectures.",
  icons: {
    icon: [
      { url: "/protfolio.svg", type: "image/svg+xml" },
      { url: "/dark-logo.jpg" },
    ],
    shortcut: "/protfolio.svg",
    apple: "/protfolio.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className="h-full antialiased"
    >
      <head>
        <link rel="icon" href="/protfolio.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/dark-logo.jpg" />
        <link rel="apple-touch-icon" href="/protfolio.svg" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

