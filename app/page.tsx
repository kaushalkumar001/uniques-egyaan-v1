"use client";

import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { ArrowRight, BookOpen, Download, ShieldCheck, Zap, Library } from "lucide-react";
import { motion } from "framer-motion";
import LibraryIllustration from "@/components/LibraryIllustration";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary selection:text-white">
      <Preloader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full min-h-[90vh] flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 bg-grid pt-20">
          <div className="bg-text-overlay top-20 -left-10">LIBRARY</div>
          
          <div className="container max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
                <Zap className="h-4 w-4" />
                Our Ecosystem
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground mb-8 leading-[0.9]">
                Discover your next <br />
                <span className="text-primary underline decoration-4 underline-offset-8">Great Adventure</span>
              </h1>
              
              <p className="max-w-xl text-xl text-muted-foreground leading-relaxed mb-10 font-medium">
                A modern, seamless platform to explore thousands of resources, manage your academic history, and connect with a world of knowledge.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link
                  href="/login"
                  className="group inline-flex h-16 items-center justify-center rounded-xl bg-primary px-12 text-lg font-bold text-primary-foreground shadow-2xl shadow-primary/30 transition-all hover:translate-y-[-4px] active:scale-95"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/user/dashboard"
                  className="inline-flex h-16 items-center justify-center rounded-xl border-2 border-border bg-background px-12 text-lg font-bold shadow-sm transition-all hover:bg-muted active:scale-95"
                >
                  Browse Catalog
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex-1 flex justify-center items-center"
            >
              <div className="relative w-full max-w-[600px] aspect-square">
                <LibraryIllustration />
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Feature Highlights Section */}
        <section className="w-full bg-background py-32 relative overflow-hidden">
          <div className="bg-text-overlay bottom-20 -right-20">FEATURES</div>
          <div className="container max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Feature Card */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                viewport={{ once: true }}
                className="lg:col-span-2 bg-white dark:bg-muted/20 p-12 rounded-[3rem] border border-border flex flex-col md:flex-row gap-10 items-center hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all group"
              >
                <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/30 group-hover:scale-110 transition-transform">
                  <Library className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-4xl font-black mb-4 tracking-tighter">Universal Knowledge Base</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                    A centralized repository of academic excellence. Our digital infrastructure is built for speed, accessibility, and precision.
                  </p>
                  <Link href="/user/dashboard" className="text-primary font-bold inline-flex items-center gap-2 hover:translate-x-2 transition-transform">
                    EXPLORE THE ARCHIVE <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Side Cards */}
              <div className="flex flex-col gap-8">
                <motion.div 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 30 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-muted/20 p-8 rounded-[2.5rem] border border-border flex flex-col gap-4 hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Download className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold tracking-tight">Instant Downloads</h4>
                  <p className="text-muted-foreground leading-relaxed">High-speed access to all notes, papers, and syllabus files. Ready when you are.</p>
                </motion.div>

                <motion.div 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 30 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-muted/20 p-8 rounded-[2.5rem] border border-border flex flex-col gap-4 hover:shadow-lg transition-all group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <ShieldCheck className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold tracking-tight">Secure Access</h4>
                  <p className="text-muted-foreground leading-relaxed">Enterprise-grade security ensures your academic profile and data remain private.</p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid - Minimalist */}
        <section className="w-full py-20 border-y border-border bg-grid bg-dot opacity-80">
          <div className="container max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-center">
              {[
                { label: "BOOKS AVAILABLE", value: "8,400+" },
                { label: "ACTIVE MEMBERS", value: "1,250+" },
                { label: "SLA GUARANTEE", value: "99.9%" },
                { label: "DIGITAL ACCESS", value: "24/7" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <span className="text-4xl font-black text-foreground mb-1 tracking-tighter">{stat.value}</span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQ />

        {/* CTA */}
        <section className="w-full py-32 relative overflow-hidden">
          <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div 
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              className="bg-primary p-16 rounded-[4rem] shadow-[0_40px_100px_rgba(211,47,47,0.3)] text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to access the <br />Archive Ledger?</h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto font-medium">
                Join thousands of students and educators in the most comprehensive digital library ecosystem ever built.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link href="/signup" className="h-16 px-12 bg-white text-primary rounded-xl flex items-center justify-center font-black text-lg hover:bg-muted transition-all active:scale-95 shadow-xl shadow-black/10">
                  Join the Registry
                </Link>
                <Link href="/login" className="h-16 px-12 border-2 border-white/30 text-white rounded-xl flex items-center justify-center font-bold text-lg hover:bg-white/10 transition-all active:scale-95">
                  Access Portal
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
