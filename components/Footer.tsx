"use client";

import React from "react";
import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, Mail, Globe, BookOpen, Shield, Zap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background border-t border-border pt-24 pb-12 relative overflow-hidden">
      <div className="bg-text-overlay -bottom-10 -left-10">THE UNIQUES</div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-8">
              <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-foreground">
                UNIQUE <span className="text-primary">e-GYAN</span>
              </span>
            </Link>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-md font-medium">
              The ultimate digital library ecosystem for academic excellence. Empowering students with verified assets and intelligent tools.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com/theuniquescommunity" },
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Registry Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-8">Registry Access</h4>
            <ul className="space-y-4 font-bold">
              <li><Link href="/" className="text-foreground hover:text-primary transition-colors">Digital Home</Link></li>
              <li><Link href="/user/dashboard" className="text-foreground hover:text-primary transition-colors">Archive Ledger</Link></li>
              <li><Link href="/login" className="text-foreground hover:text-primary transition-colors">Portal Access</Link></li>
              <li><Link href="/signup" className="text-foreground hover:text-primary transition-colors">New Registration</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-8">Support Node</h4>
            <ul className="space-y-6 font-bold">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-foreground text-sm">hello@theuniquescommunity.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <a href="https://theuniquescommunity.com" target="_blank" rel="noopener noreferrer" className="text-foreground text-sm hover:underline">theuniquescommunity.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-foreground text-sm">Registry Security v2.4</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
          <p suppressHydrationWarning>© {currentYear} UNIQUE e-GYAN ARCHIVE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Protocol</Link>
            <Link href="#" className="hover:text-primary transition-colors">Usage Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Node Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
