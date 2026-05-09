import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import Link from "next/link";
import Chatbot from "@/components/Chatbot";
import Providers from "@/components/Providers";
import ThemeToggle from "@/components/ThemeToggle";
import LogoutButton from "@/components/LogoutButton";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { BookOpen } from "lucide-react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UNIQUE e-GYAN | Digital Archive Ledger",
  description: "AI Powered Digital Academic Library for the CSE Community",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  const isAdmin = user?.role === "admin";
  const isAuth = !!session;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${outfit.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Providers>
          <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
            <div className="container max-w-7xl mx-auto flex h-20 items-center justify-between px-6">
              <div className="flex gap-12 items-center">
                <Link href="/" className="flex items-center gap-3 group">
                  <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-black text-2xl tracking-tighter text-foreground">
                    UNIQUE <span className="text-primary">e-GYAN</span>
                  </span>
                </Link>
                
                <nav className="hidden lg:flex gap-8">
                  {isAuth && !isAdmin && (
                    <>
                      <Link
                        href="/user/dashboard"
                        className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                      >
                        Archive Ledger
                      </Link>
                      <Link
                        href="/user/dashboard"
                        className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
                      >
                        Registry Tools
                      </Link>
                    </>
                  )}
                  {isAdmin && (
                    <Link
                      href="/admin/dashboard"
                      className="text-xs font-black uppercase tracking-widest text-primary hover:underline"
                    >
                      Admin Terminal
                    </Link>
                  )}
                </nav>
              </div>

              <div className="flex items-center gap-6">
                <ThemeToggle />
                {isAuth ? (
                  <LogoutButton />
                ) : (
                  <Link
                    href="/login"
                    className="h-11 px-8 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:translate-y-[-2px] active:scale-95 transition-all flex items-center justify-center"
                  >
                    Portal Access
                  </Link>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 flex flex-col">{children}</main>
          <Chatbot />
        </Providers>
      </body>
    </html>
  );
}
