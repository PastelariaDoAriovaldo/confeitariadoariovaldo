import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "confeitaria do ariovaldo",
  description: "confeitaria em next",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
