"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, BookOpen, Download, FileText, Calendar, Zap, Layout } from 'lucide-react';

type Resource = {
  _id: string;
  title: string;
  type: string;
  subject: string;
  semester: string;
  fileUrl: string;
  size: string;
  createdAt: string;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export default function UserDashboard() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Resources");
  const [activeSemester, setActiveSemester] = useState("All Semesters");

  useEffect(() => {
    fetchResources();
  }, [activeCategory, activeSemester]);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/resources', window.location.origin);
      if (activeCategory !== "All Resources") url.searchParams.set('category', activeCategory);
      if (activeSemester !== "All Semesters") url.searchParams.set('semester', activeSemester);
      
      const res = await fetch(url.toString());
      const data = await res.json();
      if (data.success) {
        setResources(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch resources", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary selection:text-white">
      {/* Header & Filter Node */}
      <div className="w-full bg-background border-b border-border pt-16 pb-12 relative overflow-hidden bg-grid">
        <div className="bg-text-overlay top-0 -right-20">CATALOG</div>
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-6xl font-black tracking-tighter mb-4">Archive <span className="text-primary">Catalog</span></h1>
              <p className="text-xl text-muted-foreground font-medium max-w-2xl">
                Access the high-availability node for UNIQUE e-GYAN academic assets. Filter by registry category or synchronization cycle.
              </p>
            </motion.div>
          </div>

          {/* Filter Console */}
          <div className="bg-background border border-border p-2 rounded-[2rem] shadow-2xl flex flex-col lg:flex-row gap-2">
            <div className="relative flex-1 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search Archive Registry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-16 bg-muted/30 rounded-[1.5rem] pl-16 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              />
            </div>
            
            <div className="flex gap-2 p-1">
              <div className="flex bg-muted/30 rounded-[1.5rem] p-1">
                {["All Resources", "Notes", "PYQ", "Syllabus"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`h-12 px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                      activeCategory === cat ? 'bg-primary text-white shadow-lg' : 'hover:bg-muted text-muted-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <select 
                  value={activeSemester}
                  onChange={(e) => setActiveSemester(e.target.value)}
                  className="h-14 px-8 bg-muted/30 rounded-[1.5rem] text-xs font-black uppercase tracking-widest appearance-none cursor-pointer hover:bg-muted/50 transition-all focus:outline-none pr-12"
                >
                  <option>All Semesters</option>
                  {[1, 2, 3, 4, 5, 6, 7].map(s => (
                    <option key={s} value={`Semester ${s}`}>SEM {s}</option>
                  ))}
                </select>
                <Filter className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Grid of Cards */}
      <div className="container max-w-7xl mx-auto px-6 py-16 flex-1">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
              <p className="font-black text-xs uppercase tracking-[0.2em] text-muted-foreground">Synchronizing Registry...</p>
            </div>
          ) : filteredResources.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-32 bg-muted/20 rounded-[3rem] border-2 border-dashed border-border"
            >
              <Zap className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-xl font-bold text-muted-foreground">No resources found matching your criteria.</p>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredResources.map((resource, i) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -10 }}
                  key={resource._id} 
                  className="bg-background border border-border rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:border-primary/30 transition-all group flex flex-col h-full"
                >
                  <div className="p-8 flex-1">
                    <div className="flex justify-between items-start mb-6">
                      <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase border
                        ${resource.type === 'Notes' ? 'bg-green-500/10 text-green-600 border-green-500/20' : ''}
                        ${resource.type === 'PYQ' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : ''}
                        ${resource.type === 'Syllabus' ? 'bg-purple-500/10 text-purple-600 border-purple-500/20' : ''}
                      `}>
                        {resource.type}
                      </span>
                      <span className="text-[10px] font-black text-muted-foreground bg-muted px-3 py-1 rounded-lg">
                        {resource.semester?.replace("Semester ", "SEM ") || "N/A"}
                      </span>
                    </div>
                    
                    <h3 className="font-black text-2xl mb-4 text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                      {resource.title}
                    </h3>
                    
                    <div className="space-y-3 mt-8 pt-8 border-t border-border">
                      <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        <BookOpen className="w-4 h-4 text-primary" />
                        {resource.subject}
                      </div>
                      <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span suppressHydrationWarning>{formatDate(resource.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        <FileText className="w-4 h-4 text-primary" />
                        {resource.size}
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-8 pb-8">
                    <a 
                      href={resource.fileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      download={`${resource.title}.pdf`}
                      className="w-full h-14 bg-primary text-white rounded-2xl flex items-center justify-center gap-3 font-black text-sm shadow-xl shadow-primary/20 hover:translate-y-[-2px] active:scale-[0.98] transition-all"
                    >
                      <Download className="w-5 h-5" />
                      DOWNLOAD ASSET
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
