import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from '@next/third-parties/google';
// The funky, elegant heading font
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space" 
});

// The crisp developer font
const jetBrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-mono" 
});

export const metadata = {
  title: "OhMyPy",
  description: "An emotionally intelligent Python coding playground.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}>
        {children}
      </body>
      {/* Google Analytics Injection */}
      <GoogleAnalytics gaId="G-CK235284PG" />
    </html>
  );
}