import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Nehaa S Prasad | Software Developer',
  description:
    'Portfolio of Nehaa S Prasad, Software Developer focused on backend development, full-stack development, Python, FastAPI, Django, Next.js and software engineering.',
  keywords: [
    'Nehaa S Prasad',
    'Software Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Python Developer',
    'FastAPI',
    'Django',
    'Next.js',
    'TypeScript',
    'Bangalore',
    'Portfolio'
  ],
  authors: [{ name: 'Nehaa S Prasad' }],
  openGraph: {
    title: 'Nehaa S Prasad | Software Developer',
    description:
      'Information Science Engineering graduate specializing in backend development, REST APIs, database applications, and full-stack web development.',
    type: 'website',
    url: 'https://nehaa-portfolio-theta.vercel.app/',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="bg-slate-50 dark:bg-[#0a0e17] text-neutral-900 dark:text-neutral-100 transition-colors duration-200 antialiased min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
