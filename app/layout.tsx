import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TensorWave Stock Tracker",
  description: "Real-time stock market data powered by AlphaVantage API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
