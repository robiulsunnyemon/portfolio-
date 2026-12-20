import React from 'react';
import { Package, Award, Download, Smartphone, Server } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function StatsCounter() {
  const statsList = [
    {
      icon: Package,
      value: "3+",
      label: "Pub.dev Packages",
      description: "Verified publisher robiulsuny.com",
    },
    {
      icon: Award,
      value: "160/160",
      label: "Pub.dev Points",
      description: "100% Quality, Static Analysis & Docs",
    },
    {
      icon: Download,
      value: "1,300+",
      label: "Package Downloads",
      description: "Active developers relying on packages",
    },
    {
      icon: Smartphone,
      value: "Play Store",
      label: "Published Apps",
      description: "Production mobile apps in active use",
    },
    {
      icon: Server,
      value: "5+ Stacks",
      label: "Tech Ecosystems",
      description: "Flutter, FastAPI, Spring Boot, Go, AWS",
    }
  ];

  return (
    <section className="py-10 border-y border-[#094340]/10 bg-[#f6faf9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#094340]/12 hover:border-[#0e534f]/35 shadow-xs hover:shadow-md hover:shadow-[#094340]/8 transition-all hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 rounded-xl primary-gradient-bg text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-sm shadow-[#094340]/25">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#094340] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-800 mt-0.5">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 mt-1 line-clamp-1">
                  {stat.subtext || stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
