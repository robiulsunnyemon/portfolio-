import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { 
  FolderGit2, 
  ExternalLink, 
  Smartphone, 
  Server, 
  Package, 
  ChevronRight,
  Filter
} from 'lucide-react';
import { GithubIcon, PlayStoreIcon } from './Icons';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'mobile', label: 'Mobile Apps (Flutter)', count: projects.filter(p => p.category === 'mobile').length },
    { id: 'backend', label: 'Backend & Cloud', count: projects.filter(p => p.category === 'backend').length },
    { id: 'package', label: 'Open Source', count: projects.filter(p => p.category === 'package').length },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e534f]/10 border border-[#0e534f]/20 text-[#094340] text-xs font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" /> Selected Works
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured <span className="glow-gradient-text">Engineering Projects</span>
          </h2>
          <p className="text-base text-slate-600">
            A showcase of production-ready mobile apps, scalable backend services, and open-source packages. (Cards configured with ready template hooks for custom updates).
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeFilter === tab.id
                  ? 'btn-sunset text-white'
                  : 'bg-[#f4f9f8] text-slate-700 hover:text-[#094340] border border-[#094340]/12 hover:border-[#0e534f]/35'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeFilter === tab.id ? 'bg-white/20 text-white' : 'bg-[#0e534f]/10 text-[#094340]'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Project Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden bg-[#f4f9f8]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#094340]/65 via-[#094340]/15 to-transparent"></div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#094340] border border-[#094340]/15 shadow-xs">
                      {project.categoryLabel}
                    </span>

                    {project.isPlayStore && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full primary-gradient-bg text-white border border-white/20 flex items-center gap-1 shadow-xs">
                        <Smartphone className="w-3 h-3" /> Play Store
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0e534f] transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f4f9f8] text-[#094340] border border-[#094340]/12"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0e534f]/10 text-[#094340]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 px-6 bg-[#f6faf9] border-t border-[#094340]/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-[#0e534f] hover:text-[#094340] flex items-center gap-1 transition-colors"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 transition-colors"
                      title="Google Play Store"
                    >
                      <PlayStoreIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.pubUrl && (
                    <a
                      href={project.pubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 transition-colors"
                      title="Pub.dev Package"
                    >
                      <Package className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
