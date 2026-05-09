"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, Database, Zap, BookOpen, ChevronRight } from 'lucide-react';

type Message = {
  role: 'ai' | 'user';
  content: string;
  type?: 'text' | 'action';
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'ai', 
      content: 'Access Granted. I am the Archive Oracle. I have synchronized with the UNIQUE e-GYAN Registry. How shall we accelerate your learning today?' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Fetch context (available resources) to make the AI sound smarter
    try {
      const res = await fetch('/api/resources');
      const data = await res.json();
      const resources = data.success ? data.data : [];

      setTimeout(() => {
        let aiResponse = "Query analyzed. My neural nodes suggest exploring the Archive Registry for specific PDF assets related to your request.";
        
        const lowerInput = input.toLowerCase();
        
        if (lowerInput.includes("exam") || lowerInput.includes("trend")) {
          aiResponse = `Analyzing examination patterns... Based on the ${resources.length} assets logged, Semester 4 and 5 registries show high frequency of 'Operating Systems' and 'Algorithm' queries. Would you like a prioritized study list?`;
        } else if (lowerInput.includes("notes") || lowerInput.includes("study")) {
          const notesCount = resources.filter((r: any) => r.type === 'Notes').length;
          aiResponse = `I have detected ${notesCount} verified lecture notes in the registry. Access the 'Notes' node in your dashboard for high-availability synchronization.`;
        } else if (lowerInput.includes("syllabus")) {
          aiResponse = "The latest curriculum structure is synchronized in the 'Syllabus' registry. It is the architectural blueprint for your academic session.";
        } else if (lowerInput.includes("pyq") || lowerInput.includes("paper")) {
          aiResponse = "Legacy examination assets (PYQs) are the most efficient way to detect exam trends. I recommend querying the 2023-2024 cycles first.";
        } else if (lowerInput.includes("roadmap") || lowerInput.includes("plan")) {
          aiResponse = "Study Roadmap Protocol initiated. Please specify your Semester and Target Subject for a multi-stage synchronization plan.";
        } else if (lowerInput.includes("oracle")) {
          aiResponse = "I am the Archive Oracle, the intelligence layer of the UNIQUE e-GYAN ecosystem. I process academic data to optimize student performance.";
        }

        setMessages((prev) => [
          ...prev,
          { role: 'ai', content: aiResponse }
        ]);
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      setIsTyping(false);
    }
  };

  const QuickAction = ({ icon: Icon, text, onClick }: { icon: any, text: string, onClick: () => void }) => (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-muted/50 hover:bg-primary/10 border border-border rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:translate-x-1"
    >
      <Icon className="w-3.5 h-3.5 text-primary" />
      {text}
      <ChevronRight className="w-3 h-3 ml-auto opacity-30" />
    </button>
  );

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 h-20 w-20 bg-background border-2 border-primary text-primary rounded-[2rem] shadow-[0_0_30px_rgba(211,47,47,0.3)] flex items-center justify-center transition-all z-[100] group overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
              <X className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5 }} className="relative">
              <Sparkles className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 50, scale: 0.95, filter: "blur(10px)" }}
            className="fixed bottom-32 right-8 w-[90vw] sm:w-[400px] bg-background/90 backdrop-blur-2xl border border-border rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.4)] flex flex-col z-[100] overflow-hidden h-[600px] max-h-[80vh] border-primary/20"
          >
            {/* Oracle Header */}
            <div className="p-8 border-b border-border bg-grid flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(211,47,47,0.4)]">
                    <Database className="w-7 h-7" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-background rounded-full" />
                </div>
                <div>
                  <h3 className="font-black text-xl uppercase tracking-tighter">Archive <span className="text-primary">Oracle</span></h3>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                    <Zap className="w-3 h-3 text-primary" /> Active Synchronization
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto flex flex-col gap-8 scrollbar-hide">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse max-w-[80%]' : 'max-w-[90%]'}`}>
                    <div className={`rounded-[2rem] px-6 py-4 text-sm font-bold leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-muted/40 text-foreground border border-border rounded-tl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 p-2">
                  <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                </motion.div>
              )}

              {/* Quick Suggestions */}
              {messages.length < 3 && !isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 gap-2 mt-4"
                >
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2 ml-1">Suggested Inquiries</p>
                  <QuickAction icon={Zap} text="Analyze Exam Trends" onClick={() => setInput("Check exam trends")} />
                  <QuickAction icon={BookOpen} text="Generate Study Roadmap" onClick={() => setInput("Create a study roadmap")} />
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-6 bg-muted/20 border-t border-border flex items-center gap-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query the Archive Oracle..."
                className="flex-1 bg-background h-14 px-6 rounded-2xl text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all border border-border focus:border-primary/50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center disabled:opacity-50 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
