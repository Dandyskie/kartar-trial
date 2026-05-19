import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import FloatingNav from "@/components/ui/FloatingNav";
import SparklesCore from "@/components/ui/SparklesCore";
import Footer from "@/components/Footer";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Karang Taruna Safira Mangesti Raya | Membangun Solidaritas & Kreativitas",
  description: "Wadah pemuda Safira Mangesti Raya untuk berkarya, berkontribusi secara nyata, dan mempererat kebersamaan warga secara profesional, inovatif, dan mandiri.",
  keywords: ["Karang Taruna", "Safira Mangesti Raya", "Komunitas Pemuda", "Kegiatan Sosial", "Pemuda Kreatif"],
  authors: [{ name: "Karang Taruna Safira" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth" style={{ colorScheme: "dark" }}>
      <body className={`${jakartaSans.variable} font-sans antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative min-h-screen flex flex-col justify-between`}>
        <ThemeProvider>
          <SparklesCore />
          <FloatingNav />
          <div className="flex-1 w-full pt-28">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
