import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pallavikp.vercel.app"),
  title: "Pallavi K P — GenAI Engineer & AI/ML Systems Builder",
  description:
    "Production-grade AI systems, multi-agent orchestration, and multimodal ML pipelines. Final-year AI/ML student at BIT Bangalore & GenAI Engineer Intern at OxiqAI.",
  keywords: [
    "Pallavi K P",
    "GenAI Engineer",
    "AI/ML Systems Builder",
    "Multi-Agent Orchestration",
    "GraphRAG",
    "Machine Learning",
    "FastAPI",
    "Next.js",
    "PyTorch",
    "Bangalore Institute of Technology",
    "OxiqAI",
  ],
  authors: [{ name: "Pallavi K P", url: "https://github.com/pallavi24kp" }],
  creator: "Pallavi K P",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pallavikp.vercel.app",
    title: "Pallavi K P — GenAI Engineer & AI/ML Systems Builder",
    description:
      "Building full-stack AI systems, agentic architectures, and multimodal ML pipelines. Explore projects, research publications, and benchmarks.",
    siteName: "Pallavi K P Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pallavi K P — GenAI Engineer & AI/ML Systems Builder",
    description:
      "Building full-stack AI systems, agentic architectures, and multimodal ML pipelines.",
    creator: "@pallavi24kp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
