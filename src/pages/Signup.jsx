import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signup(name, email, password);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background selection:bg-primary selection:text-white">
      <div className="hidden lg:flex flex-1 bg-muted/30 items-center justify-center p-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="bg-text-overlay top-20 -left-10">SIGNUP</div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 w-full max-w-lg"
        >
          <div className="relative aspect-square p-8 overflow-hidden">
            <img
              src="/flat_library_hero.png"
              alt="Signup Illustration"
              className="w-full h-full object-contain p-8 scale-x-[-1] mix-blend-multiply"
            />
          </div>
          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4 bg-background/80 backdrop-blur p-4 rounded-2xl border border-border shadow-sm">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="font-bold text-sm">Access 5,000+ Academic Resources</p>
            </div>
            <div className="flex items-center gap-4 bg-background/80 backdrop-blur p-4 rounded-2xl border border-border shadow-sm ml-8">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="font-bold text-sm">Join a community of 1,200+ Students</p>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center px-6 md:px-20 bg-grid relative overflow-hidden">
        <div className="bg-text-overlay bottom-20 -right-10">JOIN</div>
        <Link to="/" className="absolute top-10 left-10 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> BACK TO HOME
        </Link>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md z-10"
        >
          <div className="mb-12">
            <h1 className="text-5xl font-black mb-4 tracking-tighter text-foreground">Join the <span className="text-primary">Registry</span></h1>
            <p className="text-muted-foreground font-medium">Create your free account to access the archive.</p>
          </div>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl flex items-center gap-3 text-sm font-bold"
            >
              <AlertCircle className="w-5 h-5" />
              {error}
            </motion.div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-14 bg-muted/50 border border-border rounded-xl pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 bg-muted/50 border border-border rounded-xl pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 bg-muted/50 border border-border rounded-xl pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-primary text-white rounded-xl font-black text-lg shadow-xl shadow-primary/20 hover:translate-y-[-2px] active:scale-[0.98] transition-all disabled:opacity-50 disabled:translate-y-0"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>
          <div className="mt-10 pt-10 border-t border-border text-center">
            <p className="text-muted-foreground text-sm font-medium">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-black hover:underline">
                ACCESS THE PORTAL
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
