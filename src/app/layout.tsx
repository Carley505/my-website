import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const siteUrl = `https://carley505.github.io${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: 'Callistus Ngeywa | AI & Data Automation Engineer',
  description: 'Personal portfolio of Callistus Ngeywa — AI & Data Automation Engineer, Full-Stack Developer, and UI/UX Designer based in Nairobi, Kenya. Specialist in n8n workflows, Power Automate, Power Query, Next.js, and OpenAI Agents.',
  keywords: [
    'Callistus Ngeywa',
    'AI Automation Engineer',
    'Data Analyst Nairobi',
    'n8n Specialist',
    'Power Automate Developer',
    'Power Query M Language',
    'Full-Stack Developer Kenya',
    'Next.js Developer',
    'm365consult',
  ],
  authors: [{ name: 'Callistus Ngeywa', url: 'https://github.com/Carley505' }],
  openGraph: {
    title: 'Callistus Ngeywa | AI & Data Automation Engineer',
    description: 'Architecting automated workflows, data engines, and full-stack web applications that scale business efficiency.',
    url: `${siteUrl}/`,
    type: 'website',
    locale: 'en_US',
    siteName: 'Callistus Ngeywa Portfolio',
    images: [
      {
        url: 'og-image.jpg',
        width: 1200,
        height: 896,
        alt: 'Callistus Ngeywa — AI & Data Automation Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Callistus Ngeywa | AI & Data Automation Engineer',
    description: 'AI & Data Automation Engineer • Full-Stack Developer • UI/UX Designer based in Nairobi, Kenya.',
    images: ['og-image.jpg'],
  },
  icons: {
    icon: [{ url: `${basePath}/icon.svg`, type: 'image/svg+xml' }],
    shortcut: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Callistus Ngeywa',
    jobTitle: 'AI & Data Automation Engineer',
    url: `${siteUrl}/`,
    email: 'mailto:callistusngeywa@gmail.com',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'The East African University',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nairobi',
      addressCountry: 'Kenya',
    },
    sameAs: [
      'https://github.com/Carley505',
      'https://www.linkedin.com/in/callistus-ngeywa-838184231',
      'https://www.behance.net/canon505',
    ],
  };

  // Prevent theme flicker by applying saved theme before hydration
  const themeInitScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t){document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.toggle('dark',t!=='clean-slate-light');}}catch(e){}})();`;

  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-brand-bg text-brand-text min-h-screen flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-brand-teal focus:text-brand-bg focus:font-semibold focus:shadow-xl"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
