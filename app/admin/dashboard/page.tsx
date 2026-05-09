"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Upload, Database, FileText, Layout, Trash2, X, CheckCircle, ExternalLink } from 'lucide-react';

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

export default function AdminDashboard() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Notes');
  const [subject, setSubject] = useState('');
  const [semester, setSemester] = useState('Semester 1');
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/resources');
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

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title || !subject) return;
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('type', type);
    formData.append('subject', subject);
    formData.append('semester', semester);

    try {
      const res = await fetch('/api/resources', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setResources([data.data, ...resources]);
        setShowModal(false);
        setTitle('');
        setSubject('');
        setFile(null);
      }
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this resource?")) return;
    
    try {
      const res = await fetch(`/api/resources?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setResources(resources.filter(r => r._id !== id));
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary selection:text-white">
      {/* Header */}
      <div className="w-full bg-background border-b border-border pt-16 pb-12 relative overflow-hidden bg-grid">
        <div className="bg-text-overlay top-0 -right-20">TERMINAL</div>
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-6xl font-black tracking-tighter mb-4">Admin <span className="text-primary">Terminal</span></h1>
              <p className="text-xl text-muted-foreground font-medium max-w-2xl">
                Master control node for the UNIQUE e-GYAN Registry. Manage assets and node synchronization.
              </p>
            </motion.div>
            <button 
              onClick={() => setShowModal(true)}
              className="h-14 px-8 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:translate-y-[-4px] active:scale-95 transition-all flex items-center gap-3"
            >
              <Plus className="w-5 h-5" />
              New Asset Registry
            </button>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-6 py-12 flex-1">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: "Total Registry Entries", value: resources.length, icon: Database },
            { label: "Academic Notes", value: resources.filter(r => r.type === 'Notes').length, icon: FileText },
            { label: "Examination Assets", value: resources.filter(r => r.type === 'PYQ').length, icon: Layout }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-background border border-border p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">{stat.label}</h3>
              <p className="text-4xl font-black text-foreground">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Ledger Table */}
        <div className="bg-background border border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-border bg-muted/20 flex justify-between items-center">
            <h2 className="text-xl font-black uppercase tracking-tight">Recent Registry Activity</h2>
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">v2.4.0 Secure Node</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/30 border-b border-border">
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Asset ID</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Registry Title</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date Logged</th>
                  <th className="p-6 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {loading ? (
                    <tr key="loading">
                      <td colSpan={5} className="p-20 text-center">
                        <div className="inline-block w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                      </td>
                    </tr>
                  ) : resources.length === 0 ? (
                    <tr key="empty">
                      <td colSpan={5} className="p-20 text-center text-muted-foreground font-bold uppercase tracking-widest text-xs">Registry is currently empty</td>
                    </tr>
                  ) : (
                    resources.map((resource) => (
                      <motion.tr 
                        key={resource._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-border hover:bg-muted/20 transition-colors last:border-0"
                      >
                        <td className="p-6 font-mono text-xs font-bold text-muted-foreground">
                          REG-{resource._id.slice(-6).toUpperCase()}
                        </td>
                        <td className="p-6">
                          <div className="flex flex-col">
                            <span className="font-black text-foreground">{resource.title}</span>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase mt-1 tracking-wider">{resource.subject} • {resource.semester}</span>
                          </div>
                        </td>
                        <td className="p-6">
                           <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border
                            ${resource.type === 'Notes' ? 'bg-green-500/10 text-green-600 border-green-500/20' : ''}
                            ${resource.type === 'PYQ' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : ''}
                            ${resource.type === 'Syllabus' ? 'bg-purple-500/10 text-purple-600 border-purple-500/20' : ''}
                          `}>
                            {resource.type}
                          </span>
                        </td>
                        <td className="p-6 text-xs font-bold text-muted-foreground uppercase" suppressHydrationWarning>
                          {formatDate(resource.createdAt)}
                        </td>
                        <td className="p-6 text-right">
                          <div className="flex justify-end gap-3">
                            <a 
                              href={resource.fileUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              download={`${resource.title}.pdf`}
                              className="p-3 bg-muted hover:bg-border text-foreground rounded-xl transition-all"
                              title="View Asset"
                            >
                              <ExternalLink className="w-5 h-5" />
                            </a>
                            <button 
                              onClick={() => handleDelete(resource._id)}
                              className="p-3 bg-muted hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all"
                              title="Delete Entry"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-background border border-border rounded-[3rem] shadow-2xl w-full max-w-lg p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10"></div>
              
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black tracking-tighter">New Registry <span className="text-primary">Entry</span></h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleUpload} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Asset Title</label>
                  <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full h-14 bg-muted/50 border border-border rounded-xl px-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium" placeholder="Ex: Advanced Calculus Notes" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Category</label>
                    <select value={type} onChange={e => setType(e.target.value)} className="w-full h-14 bg-muted/50 border border-border rounded-xl px-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold text-xs uppercase tracking-widest appearance-none cursor-pointer">
                      <option>Notes</option>
                      <option>PYQ</option>
                      <option>Syllabus</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Semester</label>
                    <select value={semester} onChange={e => setSemester(e.target.value)} className="w-full h-14 bg-muted/50 border border-border rounded-xl px-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold text-xs uppercase tracking-widest appearance-none cursor-pointer">
                      {[1, 2, 3, 4, 5, 6, 7].map(s => (
                        <option key={s} value={`Semester ${s}`}>SEM {s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Subject Registry</label>
                  <input required type="text" value={subject} onChange={e => setSubject(e.target.value)} className="w-full h-14 bg-muted/50 border border-border rounded-xl px-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium" placeholder="Ex: Mathematics" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Archive File (PDF)</label>
                  <div className="relative h-14 bg-muted/50 border border-border rounded-xl px-5 flex items-center gap-3 overflow-hidden group hover:border-primary/50 transition-colors">
                    <Upload className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-xs font-bold text-muted-foreground truncate">{file ? file.name : "CHOOSE FILE"}</span>
                    <input required type="file" onChange={e => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isUploading}
                  className="w-full h-16 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:translate-y-[-4px] active:scale-[0.98] transition-all disabled:opacity-50 mt-6 flex items-center justify-center gap-3"
                >
                  <CheckCircle className="w-6 h-6" />
                  {isUploading ? "SYNCHRONIZING..." : "LOG ENTRY"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
