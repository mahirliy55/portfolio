import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yusifjabrayilov.com'),
  title: {
    default: "Yusif Jabrayilov - Full Stack Developer & Software Engineer",
    template: "%s | Yusif Jabrayilov"
  },
  description: "Yusif Jabrayilov is a passionate Full Stack Developer and Software Engineer specializing in React, Next.js, Node.js, TypeScript, and modern web technologies. Building exceptional digital experiences with clean code and scalable solutions.",
  keywords: [
    "Yusif Jabrayilov",
    "Yusif Jabrayilov Portfolio",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript Developer",
    "Python Developer",
    "Azerbaijan Developer",
    "Mahirliy",
    "Software Development",
    "Web Application Development",
    "Modern Web Technologies"
  ],
  authors: [{ name: "Yusif Jabrayilov" }],
  creator: "Yusif Jabrayilov",
  publisher: "Yusif Jabrayilov",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yusifjabrayilov.com",
    title: "Yusif Jabrayilov - Full Stack Developer & Software Engineer",
    description: "Passionate Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. Building exceptional digital experiences with clean code and scalable solutions.",
    siteName: "Yusif Jabrayilov Portfolio",
    images: [
      {
        url: "/avatar.jpg",
        width: 1200,
        height: 630,
        alt: "Yusif Jabrayilov - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yusif Jabrayilov - Full Stack Developer & Software Engineer",
    description: "Passionate Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies.",
    images: ["/avatar.jpg"],
    creator: "@yusifjabrayilov",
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
  icons: {
    icon: [
      { url: '/avatar.jpg' },
      { url: '/avatar.jpg', sizes: '32x32', type: 'image/jpeg' },
      { url: '/avatar.jpg', sizes: '16x16', type: 'image/jpeg' },
    ],
    apple: [
      { url: '/avatar.jpg' },
      { url: '/avatar.jpg', sizes: '180x180', type: 'image/jpeg' },
    ],
  },
  verification: {
    google: 'your-google-verification-code',
    // Add your Google verification code here after obtaining it from Google Search Console
  },
  alternates: {
    canonical: 'https://yusifjabrayilov.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yusif Jabrayilov",
    url: "https://yusifjabrayilov.com",
    image: "https://yusifjabrayilov.com/avatar.jpg",
    sameAs: [
      "https://github.com/mahirliy55",
      "https://www.linkedin.com/in/yusif-jabrayilov/",
    ],
    jobTitle: "Full Stack Developer",
    worksFor: {
      "@type": "Organization",
      name: "Quberts",
    },
    description: "Full Stack Developer and Software Engineer specializing in React, Next.js, Node.js, and modern web technologies",
    email: "yusif.jabrayilov@quberts.com",
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "Full Stack Development",
      "Web Development",
      "Software Engineering",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
