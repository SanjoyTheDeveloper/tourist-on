import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Let's Wander — To The World Of An Incredible Vacation",
  description: "Discover handcrafted domestic and international tour packages with seamless booking and personalized expert travel guidance.",
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%23065F46"/><path d="M50 20 L75 75 L50 62 L25 75 Z" fill="white"/></svg>',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased selection:bg-[#065F46] selection:text-white">
        {children}
      </body>
    </html>
  );
}
