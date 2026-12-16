import { motion } from 'motion/react';

interface LoadingSkeletonProps {
  pageType: string;
}

export default function LoadingSkeleton({ pageType }: LoadingSkeletonProps) {
  // Shimmer animation settings
  const shimmerVariants = {
    animate: {
      backgroundPosition: ['200% 0', '-200% 0'],
      transition: {
        repeat: Infinity,
        duration: 1.5,
        ease: 'linear',
      },
    },
  };

  const shimmerStyle = "relative overflow-hidden bg-gradient-to-r from-zinc-900 via-zinc-800/60 to-zinc-900 bg-[length:400%_100%]";

  const renderHomeSkeleton = () => (
    <div className="space-y-16 py-10">
      {/* Hero Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copywriting Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          {/* Sparkles pill */}
          <div className={`w-48 h-6 rounded-full ${shimmerStyle} animate-pulse`} />
          
          {/* Main heading */}
          <div className="space-y-3 w-full">
            <div className={`w-3/4 h-12 rounded-xl ${shimmerStyle}`} />
            <div className={`w-1/2 h-12 rounded-xl ${shimmerStyle}`} />
          </div>

          {/* Subtext paragraphs */}
          <div className="space-y-2 w-full max-w-lg">
            <div className={`w-full h-4 rounded ${shimmerStyle}`} />
            <div className={`w-5/6 h-4 rounded ${shimmerStyle}`} />
            <div className={`w-4/5 h-4 rounded ${shimmerStyle}`} />
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 w-full sm:w-auto">
            <div className={`w-40 h-12 rounded-full ${shimmerStyle}`} />
            <div className={`w-40 h-12 rounded-full ${shimmerStyle}`} />
          </div>

          {/* Proof Badges */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5 w-full max-w-md">
            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-md ${shimmerStyle}`} />
              <div className={`w-32 h-3 rounded ${shimmerStyle}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-md ${shimmerStyle}`} />
              <div className={`w-32 h-3 rounded ${shimmerStyle}`} />
            </div>
          </div>
        </div>

        {/* Right Dashboard Mockup Column */}
        <div className="lg:col-span-6">
          <div className="glass-panel rounded-2xl border border-white/10 p-5 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
              </div>
              <div className={`w-28 h-4 rounded-full ${shimmerStyle}`} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex flex-col gap-2">
                <div className={`w-20 h-3 rounded ${shimmerStyle}`} />
                <div className={`h-10 rounded-lg ${shimmerStyle}`} />
                <div className={`h-10 rounded-lg ${shimmerStyle}`} />
                <div className={`h-10 rounded-lg ${shimmerStyle}`} />
              </div>
              
              <div className={`md:col-span-2 h-44 rounded-xl ${shimmerStyle} p-4 flex flex-col justify-between`}>
                <div className="flex justify-between">
                  <div className="space-y-1.5">
                    <div className="w-16 h-2 rounded bg-zinc-700/50" />
                    <div className="w-24 h-6 rounded bg-zinc-700" />
                  </div>
                  <div className="w-16 h-6 rounded-full bg-zinc-700/50" />
                </div>
                <div className="h-16 flex items-end gap-1.5 pt-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex-1 bg-zinc-700/50 rounded-t-sm" style={{ height: `${20 + (i * 7) % 80}%` }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className={`h-12 rounded-lg ${shimmerStyle}`} />
              <div className={`h-12 rounded-lg ${shimmerStyle}`} />
              <div className={`h-12 rounded-lg ${shimmerStyle}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Trust Bar Skeleton */}
      <div className="border-y border-white/5 py-8 overflow-hidden w-full">
        <div className="max-w-7xl mx-auto flex justify-between gap-6 opacity-40">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`w-36 h-10 rounded-xl ${shimmerStyle}`} />
          ))}
        </div>
      </div>

      {/* Core Services Grid Skeleton */}
      <div className="space-y-8">
        <div className="text-center space-y-3 max-w-md mx-auto">
          <div className={`w-32 h-6 rounded-full mx-auto ${shimmerStyle}`} />
          <div className={`w-64 h-8 rounded-lg mx-auto ${shimmerStyle}`} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass-panel rounded-2xl p-6 border border-white/5 space-y-6">
              <div className={`w-10 h-10 rounded-xl ${shimmerStyle}`} />
              <div className="space-y-2">
                <div className={`w-32 h-5 rounded-lg ${shimmerStyle}`} />
                <div className={`w-full h-3 rounded ${shimmerStyle}`} />
                <div className={`w-5/6 h-3 rounded ${shimmerStyle}`} />
              </div>
              <div className="space-y-2 pt-4 border-t border-white/5">
                <div className={`w-full h-2 rounded bg-zinc-800/40`} />
                <div className={`w-4/5 h-2 rounded bg-zinc-800/40`} />
                <div className={`w-3/4 h-2 rounded bg-zinc-800/40`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProjectsSkeleton = () => (
    <div className="space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div className="space-y-4 text-left">
          <div className={`w-40 h-6 rounded-full ${shimmerStyle}`} />
          <div className={`w-80 h-10 rounded-lg ${shimmerStyle}`} />
          <div className={`w-96 h-4 rounded ${shimmerStyle}`} />
        </div>
        {/* Category filters pills */}
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`w-28 h-8 rounded-full ${shimmerStyle}`} />
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-panel rounded-2xl border border-white/5 overflow-hidden h-[420px] flex flex-col justify-end p-6 space-y-4">
            <div className={`absolute inset-0 ${shimmerStyle} opacity-20`} />
            
            {/* Top metric tag skeleton */}
            <div className="absolute top-4 left-4">
              <div className={`w-36 h-6 rounded-lg ${shimmerStyle}`} />
            </div>

            {/* Bottom metadata */}
            <div className="space-y-3 relative z-10 text-left w-full">
              <div className={`w-32 h-3 rounded ${shimmerStyle}`} />
              <div className={`w-3/4 h-6 rounded-lg ${shimmerStyle}`} />
              <div className="space-y-1 w-full">
                <div className={`w-full h-3 rounded bg-zinc-800/60`} />
                <div className={`w-5/6 h-3 rounded bg-zinc-800/60`} />
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <div className={`w-24 h-3 rounded bg-zinc-800/40`} />
                <div className={`w-28 h-3 rounded bg-zinc-800/40`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPricingSkeleton = () => (
    <div className="space-y-16">
      {/* Header and billing toggle */}
      <div className="text-center space-y-4 max-w-xl mx-auto">
        <div className={`w-48 h-6 rounded-full mx-auto ${shimmerStyle}`} />
        <div className={`w-72 h-10 rounded-lg mx-auto ${shimmerStyle}`} />
        <div className={`w-96 h-4 rounded mx-auto ${shimmerStyle}`} />
        {/* Toggle switch skeleton */}
        <div className="flex justify-center items-center gap-3 pt-4">
          <div className="w-20 h-4 rounded bg-zinc-800/60" />
          <div className="w-12 h-6 rounded-full bg-zinc-800" />
          <div className="w-28 h-4 rounded bg-zinc-800/60" />
        </div>
      </div>

      {/* Three Pricing Tiers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {Array.from({ length: 3 }).map((_, i) => {
          const isMiddle = i === 1;
          return (
            <div
              key={i}
              className={`glass-panel rounded-2xl p-8 border flex flex-col justify-between space-y-8 relative ${
                isMiddle ? 'border-brand/40 bg-zinc-900/40' : 'border-white/5'
              }`}
            >
              {isMiddle && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className={`w-28 h-6 rounded-full ${shimmerStyle}`} />
                </div>
              )}

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className={`w-24 h-5 rounded-lg ${shimmerStyle}`} />
                  {isMiddle && <div className="w-5 h-5 rounded-full bg-zinc-800" />}
                </div>

                <div className={`w-full h-12 rounded ${shimmerStyle}`} />

                <div className="flex items-baseline gap-1 pt-2">
                  <div className={`w-32 h-10 rounded-lg ${shimmerStyle}`} />
                </div>

                {/* Features list lines */}
                <div className="space-y-3.5 border-t border-white/5 pt-6">
                  <div className={`w-28 h-3 rounded bg-zinc-800`} />
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-zinc-800 shrink-0" />
                      <div className={`w-4/5 h-2.5 rounded bg-zinc-800/40`} style={{ width: `${60 + (idx * 5) % 35}%` }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className={`w-full h-11 rounded-xl ${shimmerStyle}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-zinc-950 min-h-screen pt-28 pb-16 bg-grid-pattern relative overflow-hidden">
      {/* Background ambient glow matching page layout */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] radial-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] radial-glow-accent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {pageType === 'home' && renderHomeSkeleton()}
          {pageType === 'projects' && renderProjectsSkeleton()}
          {pageType === 'pricing' && renderPricingSkeleton()}
          
          {/* Default generic skeleton fallback for other pages */}
          {pageType !== 'home' && pageType !== 'projects' && pageType !== 'pricing' && (
            <div className="space-y-12 py-10">
              <div className="space-y-4 text-left">
                <div className={`w-44 h-6 rounded-full ${shimmerStyle}`} />
                <div className={`w-96 h-10 rounded-lg ${shimmerStyle}`} />
                <div className="space-y-2 max-w-lg">
                  <div className={`w-full h-4 rounded bg-zinc-900`} />
                  <div className={`w-4/5 h-4 rounded bg-zinc-900`} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/5 space-y-6 h-96 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className={`w-10 h-10 rounded-xl ${shimmerStyle}`} />
                      <div className={`w-32 h-5 rounded bg-zinc-900`} />
                      <div className="space-y-2">
                        <div className={`w-full h-3 rounded bg-zinc-900/60`} />
                        <div className={`w-5/6 h-3 rounded bg-zinc-900/60`} />
                      </div>
                    </div>
                    <div className={`w-full h-10 rounded-xl bg-zinc-900`} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
