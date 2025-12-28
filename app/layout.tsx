import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Agentic Answering Assistant",
  description: "Ask anything and get an instant answer from the onsite agent.",
  metadataBase: new URL("https://agentic-bdb8918e.vercel.app"),
  openGraph: {
    title: "Agentic Answering Assistant",
    description: "Ask anything and get an instant answer from the onsite agent.",
    url: "https://agentic-bdb8918e.vercel.app",
    siteName: "Agentic Answering Assistant",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Answering Assistant",
    description: "Ask anything and get an instant answer from the onsite agent.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-background text-white">
        {children}
      </body>
    </html>
  );
}
