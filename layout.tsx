import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/app/components/layout/Navbar";
import { Footer } from "@/app/components/layout/Footer";
import { Providers } from "@/app/components/layout/Providers";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sultanpur High School | সুলতানপুর উচ্চ বিদ্যালয়",
  description:
    "Official digital platform of Sultanpur High School, Khalilpur Bazar, Rajbari, Bangladesh. Est. 1970.",
  keywords: ["Sultanpur High School", "সুলতানপুর উচ্চ বিদ্যালয়", "Rajbari", "Bangladesh"],
  authors: [{ name: "Tawhid Islam Tasin" }],
  openGraph: {
    title: "Sultanpur High School",
    description: "A Paperless Campus — Digital ERP System",
    locale: "bn_BD",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className={`${hind.variable} ${inter.variable} antialiased`}>
        <Providers>
          <div className="min-h-screen bg-[#060B18] text-slate-100 font-hind">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
