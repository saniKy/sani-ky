import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers, Brain, Recycle } from 'lucide-react';

const projects = [
  {
    title: 'AI Waste Analyzer',
    description: 'A next-generation AI web application that leverages computer vision to analyze waste images and provide instant recycling or disposal recommendations.',
    image: 'https://picsum.photos/seed/waste/800/600',
    tags: ['React', 'Python', 'TensorFlow', 'Azure'],
    github: '#',
    live: '#',
    icon: Recycle
  },
  {
    title: 'Azure Cloud Monitor',
    description: 'Real-time dashboard for monitoring cloud resource utilization and cost optimization using Azure SDKs.',
    image: 'https://picsum.photos/seed/cloud/800/600',
    tags: ['Azure', 'Node.js', 'React', 'Chart.js'],
    github: '#',
    live: '#',
    icon: Brain
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 mb-4">
              <Layers size={20} />
              <span className="font-mono text-sm uppercase tracking-widest">Selected Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">Featured <span className="text-gradient">Projects</span></h2>
          </div>
          <p className="max-w-md text-white/50">
            A collection of projects that demonstrate my ability to solve complex problems with elegant code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-8">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.github} className="p-4 bg-white/10 backdrop-blur-md rounded-full hover:bg-emerald-500 hover:text-black transition-all">
                    <Github size={24} />
                  </a>
                  <a href={project.live} className="p-4 bg-white/10 backdrop-blur-md rounded-full hover:bg-emerald-500 hover:text-black transition-all">
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
                  <project.icon size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
