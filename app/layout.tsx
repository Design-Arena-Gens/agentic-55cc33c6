import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "দৈনিক রুটিন ট্র্যাকার",
  description: "আপনার দৈনিক কাজের সময়সূচী পরিচালনা করুন",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
