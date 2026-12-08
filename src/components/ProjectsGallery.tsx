import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectsGalleryProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
  viewMode?: 'grid' | 'list';
}

function getProjectHref(projectId: string): string {
  switch (projectId) {
    case 'sweep':
      return '/sweep';
    case 'qrlog':
      return '/qrlog';
    case 'teachback':
      return '/teachback';
    case 'wellume':
      return '/wellume';
    default:
      return '#';
  }
}

function ProjectIcon({ project, sizeClass }: { project: Project; sizeClass: string }) {
  if (!project.image) return null;

  const isLightIcon = project.id === 'qrlog';
  const isSquircle = project.id === 'wellume';

  return (
    <div
      className={`${sizeClass} rounded-xl overflow-hidden border border-white/10 shrink-0 flex items-center justify-center ${
        isLightIcon ? 'bg-white p-1.5' : 'bg-black/40'
      }`}
    >
      <img
        src={project.image}
        alt={project.title}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className={`w-full h-full ${isLightIcon || isSquircle ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
}

export default function ProjectsGallery({ projects, onProjectClick, viewMode = 'grid' }: ProjectsGalleryProps) {
  // RENDER LIST VIEW
  if (viewMode === 'list') {
    return (
      <div key="list" className="space-y-3">
        {projects.map((project, index) => (
          <motion.a
            key={project.id}
            href={getProjectHref(project.id)}
            onClick={(e) => {
              e.preventDefault();
              onProjectClick(project);
            }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.35,
              delay: Math.min(index, 4) * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border border-white/10 bg-white/[0.02] p-3.5 sm:p-4 hover:bg-white/[0.04] hover:border-white/20 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer group rounded-xl relative overflow-hidden"
          >
            {/* App Info Left */}
            <div className="flex items-center gap-3.5 flex-1 min-w-0">
              <ProjectIcon project={project} sizeClass="w-10 h-10" />
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-display text-sm sm:text-base font-semibold text-primary lowercase truncate">
                    {project.title}
                  </h4>
                  <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider border border-white/10 px-2 py-0.5 bg-black/40 rounded shrink-0">
                    {project.tag}
                  </span>
                </div>
                <p className="font-sans text-zinc-400 text-xs lowercase truncate max-w-2xl">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Action Right */}
            <div className="shrink-0">
              <div className="border border-white/10 group-hover:border-white/30 p-2 rounded-lg transition-colors duration-200 bg-white/5 group-hover:bg-white/10 flex items-center justify-center">
                <ArrowUpRight size={14} className="text-secondary group-hover:text-primary transition-colors duration-200" />
              </div>
            </div>
          </motion.a>
        ))}

        {/* List placeholder for Cooking More Apps */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.35,
            delay: Math.min(projects.length, 4) * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="border border-dashed border-white/10 bg-white/[0.015] p-3.5 sm:p-4 flex items-center justify-between gap-4 rounded-xl select-none"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-display text-xs sm:text-sm font-semibold text-zinc-400 lowercase">
              cooking more apps...
            </span>
          </div>
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest shrink-0">
            labs in progress
          </span>
        </motion.div>
      </div>
    );
  }

  // RENDER GRID VIEW (BALANCED BENTO GRID)
  return (
    <div key="grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
      {projects.map((project, index) => {
        const isFeatured = index === 0;
        const spanClasses = isFeatured ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-1 lg:col-span-1';

        return (
          <motion.a
            key={project.id}
            href={getProjectHref(project.id)}
            onClick={(e) => {
              e.preventDefault();
              onProjectClick(project);
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: (index % 3) * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 cursor-pointer bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-colors duration-200 flex flex-col justify-between p-6 h-full min-h-[260px] sm:min-h-[280px] ${spanClasses}`}
          >
            {/* Featured 16:9 Banner Backdrop (TaskStack only, where aspect ratio matches) */}
            {isFeatured && project.image && (
              <>
                <div className="absolute inset-0 opacity-40 group-hover:opacity-55 transition-opacity duration-500 pointer-events-none">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={450}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/80 to-[#0d0c0c]/25 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0c]/85 via-transparent to-transparent pointer-events-none" />
              </>
            )}

            {/* Top Row: Icon / Tag + Action Arrow */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {!isFeatured && <ProjectIcon project={project} sizeClass="w-11 h-11" />}
                <span className="inline-block font-mono text-[10px] text-zinc-400 uppercase tracking-wider border border-white/10 bg-black/50 px-2.5 py-1 rounded-md">
                  / {project.tag} /
                </span>
              </div>

              <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/5 group-hover:border-white/30 group-hover:bg-white/10 transition-colors duration-200 flex items-center justify-center shrink-0">
                <ArrowUpRight size={15} className="text-secondary group-hover:text-primary transition-colors duration-200" />
              </div>
            </div>

            {/* Bottom Content: Title, Description, and Stats */}
            <div className="relative z-10 space-y-4 pt-6">
              <div className="space-y-1.5">
                <h4 className="font-display text-lg sm:text-xl font-semibold text-primary lowercase tracking-tight">
                  {project.title}
                </h4>
                <p className="font-sans text-secondary text-xs sm:text-[13px] lowercase leading-relaxed line-clamp-2 max-w-2xl">
                  {project.description}
                </p>
              </div>

              {project.stats && project.stats.length > 0 && (
                <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
                  {project.stats.slice(0, 2).map((stat, i) => (
                    <div key={i} className="min-w-0">
                      <p className="text-primary font-display text-sm font-semibold truncate">{stat.value}</p>
                      <p className="text-zinc-500 font-mono text-[9px] uppercase tracking-wider truncate">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.a>
        );
      })}

      {/* Custom Bento item: Cooking More Apps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.45,
          delay: (projects.length % 3) * 0.06,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="sm:col-span-2 lg:col-span-1 h-full min-h-[220px] sm:min-h-[280px] rounded-2xl border border-dashed border-white/10 bg-white/[0.015] flex flex-col justify-between p-6 select-none relative overflow-hidden group hover:border-white/20 transition-colors duration-200"
      >
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)',
              backgroundSize: '20px 20px',
            }}
          />
        </div>

        <div className="space-y-3 relative z-10">
          <span className="inline-block font-mono text-[10px] text-zinc-500 uppercase tracking-wider border border-white/10 bg-black/40 px-2.5 py-1 rounded-md">
            / status: active /
          </span>
          <h4 className="font-display text-lg sm:text-xl font-semibold text-zinc-300 lowercase group-hover:text-primary transition-colors duration-200">
            cooking more apps
          </h4>
          <p className="font-sans text-zinc-500 text-xs sm:text-[13px] lowercase leading-relaxed">
            new tools and experiments currently in the lab.
          </p>
        </div>

        <div className="flex items-center gap-2.5 relative z-10 pt-3 border-t border-white/5">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            labs in progress...
          </span>
        </div>
      </motion.div>
    </div>
  );
}
