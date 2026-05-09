"use client";

import React, { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is the UNIQUE e-GYAN Registry?",
    answer: "The Registry is a comprehensive digital academic library designed for CSE students. It provides structured notes, previous year question papers, and various academic resources in one verified platform."
  },
  {
    question: "How can I access the Archive Ledger?",
    answer: "You can access the Ledger by creating a free account and logging into the portal. From there, you can browse through different registries like Notes, Syllabus, and PYQs."
  },
  {
    question: "Is there a limit to asset requests?",
    answer: "No, currently there are no limits. Our goal is to provide unrestricted access to all academic assets to help the community succeed."
  },
  {
    question: "How can I contribute to the repository?",
    answer: "We value community contributions! You can reach out to us through our support node or contact the admin to share your notes and resources with other students."
  },
  {
    question: "Is the platform mobile optimized?",
    answer: "Absolutely. UNIQUE e-GYAN is a fully responsive digital infrastructure, meaning it works perfectly on all mobile and tablet browsers."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-32 bg-background relative overflow-hidden" id="faq">
      <div className="bg-text-overlay top-20 -right-20">QUERIES</div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-[10px] font-black tracking-[0.3em] text-primary uppercase mb-4">Common Queries</h2>
          <h3 className="text-4xl md:text-6xl font-black text-foreground">Frequently Asked <span className="text-primary">Questions</span></h3>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`group border border-border rounded-3xl overflow-hidden transition-all duration-500 ${openIndex === index ? "bg-muted/30 shadow-2xl shadow-black/5" : "hover:bg-muted/20"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-8 text-left"
              >
                <span className="text-xl font-bold text-foreground leading-tight">{faq.question}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${openIndex === index ? "bg-primary text-white rotate-180" : "bg-muted text-muted-foreground"}`}>
                  <ChevronDown className="w-6 h-6" />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8 text-lg text-muted-foreground leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
