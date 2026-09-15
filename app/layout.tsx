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
    icon: "protfolio.svg",
    shortcut: "protfolio.svg",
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
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

