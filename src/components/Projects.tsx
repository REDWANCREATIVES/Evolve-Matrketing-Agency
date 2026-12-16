import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data';
import { Project } from '../types';
import { ExternalLink, ArrowUpRight, Filter, Eye, Play, X, Sparkles, Video, Lock, ArrowLeft } from 'lucide-react';
import ParallaxCard from './ParallaxCard';
import BrandingShowcase from './BrandingShowcase';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'short-form', label: 'Short-Form Content' },
    { id: 'intros', label: 'Intros' },
    { id: 'branding', label: 'Branding' }
  ];

  // Filter projects dynamically
  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <div id="projects-view" className="bg-zinc-950 min-h-screen pt-28 pb-16 bg-grid-pattern relative overflow-hidden text-left">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 radial-glow pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] radial-glow-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-mono font-extrabold tracking-widest text-brand-light bg-brand/10 inline-block px-3 py-1 rounded-full mb-4">
              DOCK OF CASE STUDIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              Our Proven Transformations
            </h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-xl">
              From virality-optimized short-form edits to highly engaging motion intros and high-performing brand assets. Real metrics, realistic local scale.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  id={`filter-pill-${cat.id}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide border cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'bg-brand border-brand text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Project Showcase Grid */}
        {selectedCategory === 'branding' ? (
          <BrandingShowcase />
        ) : (
          <div className={`grid gap-8 transition-all duration-500 ${
            selectedCategory === 'short-form'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const isHovered = hoveredProjectId === project.id;
                
                // Handle Placeholder Empty Boxes
                if (project.isPlaceholder) {
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className={project.category === 'short-form' 
                        ? "aspect-[9/16] w-full max-w-[280px] sm:max-w-[300px] mx-auto h-auto" 
                        : "h-[420px]"}
                    >
                      <div
                        id={`project-card-${project.id}`}
                        className={`group relative rounded-2xl border border-dashed border-white/10 hover:border-brand/40 bg-zinc-900/10 hover:bg-zinc-900/20 transition-all duration-300 h-full flex flex-col justify-between ${
                          project.category === 'short-form' ? 'p-4 sm:p-5' : 'p-8'
                        }`}
                      >
                        {/* Placeholder Header */}
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 bg-zinc-900 border border-white/5 text-zinc-500 rounded-lg px-2 py-0.5 text-[9px] font-mono font-semibold">
                            <Lock className="w-2.5 h-2.5" /> Reserved
                          </span>
                          <span className="text-[9px] font-mono text-zinc-600">
                            {project.year}
                          </span>
                        </div>

                        {/* Middle empty/dashed interactive segment */}
                        <div className="flex flex-col items-center justify-center py-4 text-center">
                          <div className="w-10 h-10 rounded-full border border-dashed border-white/10 flex items-center justify-center text-zinc-600 group-hover:text-brand-light group-hover:border-brand/30 transition-all duration-300 mb-2 bg-zinc-950/40">
                            <Video className="w-4 h-4" />
                          </div>
                          <h4 className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider group-hover:text-zinc-400 transition-colors">
                            {project.title}
                          </h4>
                          <span className="text-[9px] text-zinc-600 mt-0.5 block">
                            Client: {project.client}
                          </span>
                        </div>

                        {/* Footer Info */}
                        <div className="pt-3 border-t border-white/5 text-left">
                          <p className="text-[10px] text-zinc-600 group-hover:text-zinc-500 transition-colors leading-relaxed line-clamp-3">
                            {project.description}
                          </p>
                          <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[9px] font-mono text-zinc-700">
                            <span className="truncate">METRIC: {project.metric}</span>
                            <span className="text-zinc-600 group-hover:text-brand-light transition-colors font-bold uppercase truncate">
                              Video Pending
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className={project.category === 'short-form' 
                      ? "aspect-[9/16] w-full max-w-[280px] sm:max-w-[300px] mx-auto h-auto" 
                      : "h-[420px]"}
                  >
                    <ParallaxCard
                      id={`project-card-${project.id}`}
                      className="group relative rounded-2xl overflow-hidden border border-white/5 bg-zinc-950 shadow-2xl h-full cursor-pointer"
                      innerClassName="w-full h-full flex flex-col justify-end"
                      onMouseEnter={() => setHoveredProjectId(project.id)}
                      onMouseLeave={() => setHoveredProjectId(null)}
                      onClick={() => {
                        if (project.youtubeId) {
                          setActiveVideo(project);
                        }
                      }}
                    >
                      {/* Full-bleed Imagery with smooth zoom */}
                      <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 ease-out opacity-80"
                          style={{
                            transform: 'translate(var(--img-x, 0px), var(--img-y, 0px)) scale(1.15)',
                          }}
                        />
                        {/* Dark gradients and overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent transition-all duration-500 opacity-90 group-hover:opacity-75" />
                      </div>

                      {/* Dynamic Play / Eye tag */}
                      <div className="absolute top-4 right-4 z-20 pointer-events-none">
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.7, y: -5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.7, y: -5 }}
                              className={`flex items-center gap-1.5 text-zinc-950 text-[10px] font-mono font-extrabold uppercase px-3 py-1.5 rounded-full shadow-lg ${
                                project.youtubeId 
                                  ? 'bg-brand text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]' 
                                  : 'bg-accent text-zinc-950 shadow-[0_0_15px_rgba(6,182,212,0.6)]'
                              }`}
                            >
                              {project.youtubeId ? (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" />
                                  Watch
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  View Case
                                </>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Floating Performance Tag */}
                      <div className="absolute top-4 left-4 z-10 pointer-events-none">
                        <span className="inline-flex items-center gap-1 bg-black/80 border border-white/10 text-white rounded-lg px-2 py-0.5 text-[9px] font-mono font-semibold">
                          <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${project.youtubeId ? 'bg-brand' : 'bg-accent-light'}`} />
                          {project.metricLabel}: <span className={`ml-0.5 font-bold ${project.youtubeId ? 'text-brand' : 'text-accent-light'}`}>{project.metric}</span>
                        </span>
                      </div>

                      {/* Project metadata */}
                      <div className={`relative z-10 text-left flex flex-col gap-1.5 pointer-events-none ${
                        project.category === 'short-form' ? 'p-4 sm:p-5' : 'p-6'
                      }`}>
                        <span className="text-[9px] font-mono font-bold text-brand-light tracking-widest uppercase">
                          {project.categoryLabel} — {project.year}
                        </span>
                        
                        <h3 className={`font-display font-extrabold text-white tracking-tight group-hover:text-brand-light transition-colors duration-300 ${
                          project.category === 'short-form' ? 'text-sm sm:text-base' : 'text-xl'
                        }`}>
                          {project.title}
                        </h3>

                        {/* Collapsible/Expandable descriptive block */}
                        <p className="text-zinc-400 text-[10px] sm:text-xs leading-relaxed line-clamp-2 mt-0.5 group-hover:text-zinc-300 transition-colors">
                          {project.description}
                        </p>

                        <div className="mt-2 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-zinc-500 group-hover:text-white transition-colors duration-300">
                          <span className="truncate max-w-[50%]">CLIENT: {project.client.toUpperCase()}</span>
                          <span className={`flex items-center gap-1 font-bold shrink-0 ${project.youtubeId ? 'text-brand' : 'text-accent'}`}>
                            {project.youtubeId ? 'PLAY SHORT' : 'EXPLORE'} <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </ParallaxCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Sleek Vertical Iframe Video Lightbox Modal for YouTube Shorts */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            {/* Modal backdrop close trigger */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveVideo(null)} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-[92vh] max-h-[700px]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-25 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
 
              {/* Left Side: Video Player Frame (Vertical phone for Shorts, widescreen for others) */}
              <div className={`${
                activeVideo.category === 'short-form' ? 'md:w-[380px]' : 'md:w-[500px]'
              } bg-black flex items-center justify-center p-4 md:p-6 shrink-0 relative border-b md:border-b-0 md:border-r border-white/10 h-[40%] md:h-full overflow-hidden`}>
                {activeVideo.category === 'short-form' ? (
                  /* Simulated Phone Frame */
                  <div className="relative h-full max-h-[240px] md:max-h-full aspect-[9/16] rounded-2xl md:rounded-[36px] border-[4px] md:border-[6px] border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ring-1 ring-white/10">
                    {/* Phone Notch/Dynamic Island detail */}
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-zinc-800 rounded-full z-20 hidden md:block" />
                    
                    {/* Video Player Frame */}
                    <iframe
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0 absolute inset-0 z-10"
                    />
                  </div>
                ) : (
                  /* Widescreen Video Player */
                  <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-full aspect-video rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ring-1 ring-white/10">
                    <iframe
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0 absolute inset-0 z-10"
                    />
                  </div>
                )}
              </div>
 
              {/* Right Side: Case Study and Stats Metadata */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto flex flex-col justify-between h-[60%] md:h-full text-left">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-brand-light bg-brand/10 px-3 py-1 rounded-full uppercase inline-block mb-4">
                    {activeVideo.categoryLabel}
                  </span>
                  
                  <h3 className="text-xl md:text-2xl font-display font-extrabold text-white tracking-tight mb-2">
                    {activeVideo.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs font-mono uppercase tracking-widest mb-6">
                    CLIENT: {activeVideo.client} &bull; YEAR: {activeVideo.year}
                  </p>
 
                  <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest mb-3">
                    PROJECT CAMPAIGN LOGIC
                  </h4>
                  <p className="text-zinc-300 text-xs md:text-sm leading-relaxed mb-6">
                    {activeVideo.description}
                  </p>
 
                  {/* Core Metrics Deck */}
                  <div className="bg-zinc-950/60 border border-white/5 p-4 md:p-5 rounded-2xl">
                    <span className="text-[10px] font-mono font-bold text-zinc-500 tracking-wider uppercase block mb-3">
                      REAL LOCALIZED METRIC RECORDED
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl md:text-3xl font-display font-extrabold text-brand-light tracking-tight">
                        {activeVideo.metric}
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {activeVideo.metricLabel}
                      </span>
                    </div>
                    <p className="text-[10px] md:text-[11px] text-zinc-500 mt-2 leading-relaxed">
                      Optimized for local target audiences in Ethiopia, securing rapid conversions under budget parameters.
                    </p>
                  </div>
                </div>
 
                <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors text-[11px] font-mono font-bold uppercase cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 text-brand" /> Back to Projects
                  </button>
                  <button
                    onClick={() => {
                      setActiveVideo(null);
                      const contactView = document.getElementById('footer-view');
                      if (contactView) {
                        contactView.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="bg-brand text-white hover:bg-white hover:text-black py-2.5 px-5 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Request Campaign</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
