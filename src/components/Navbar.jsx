import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const isAuth = !!user;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container max-w-7xl mx-auto flex h-20 items-center justify-between px-6">
        <div className="flex gap-12 items-center">
          <Link to="/" className="flex items-center gap-3 group">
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
                <Link to="/user/dashboard" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                  Archive Ledger
                </Link>
                <Link to="/user/dashboard" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                  Registry Tools
                </Link>
              </>
            )}
            {isAdmin && (
              <Link to="/admin/dashboard" className="text-xs font-black uppercase tracking-widest text-primary hover:underline">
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
            <Link to="/login" className="h-11 px-8 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:translate-y-[-2px] active:scale-95 transition-all flex items-center justify-center">
              Portal Access
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
