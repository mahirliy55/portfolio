import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Yusif Jabrayilov - Software Engineer",
  description: "Portfolio of Yusif Jabrayilov - Full Stack Developer & Software Engineer",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
