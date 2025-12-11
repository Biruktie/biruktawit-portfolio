import "./globals.css";

export const metadata = {
  title: "Biruktawit – Portfolio",
  description: "Modern animated portfolio built with Next.js & Framer Motion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
