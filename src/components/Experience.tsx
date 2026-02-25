import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Cloud, GraduationCap } from 'lucide-react';

const experiences = [
  {
    title: 'Microsoft Elevate Initiative Intern',
    company: 'Microsoft Azure',
    location: 'Remote',
    duration: '20 Jan 2026 - 12 Feb 2026',
    description: 'Intensive internship focused on Emerging Technologies and Microsoft Azure cloud infrastructure. Developed scalable solutions and explored advanced cloud patterns.',
    icon: Cloud,
    color: 'from-blue-500 to-cyan-500'
  }
];

const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'KCC Institute of Technology and Management',
    location: 'Greater Noida, UP',
    duration: '2022 - 2026',
    description: 'Focusing on Machine Learning, Cloud Computing, and Advanced Algorithms.',
    icon: GraduationCap
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-2 text-emerald-500 mb-8">
              <Briefcase size={20} />
              <span className="font-mono text-sm uppercase tracking-widest">Professional Journey</span>
            </div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l-2 border-emerald-500/20"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 neon-border" />
                  
                  <div className="glass p-8 rounded-3xl hover:neon-border transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${exp.color} text-white`}>
                          <exp.icon size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{exp.title}</h3>
                          <p className="text-emerald-400 font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/40 font-mono">
                        <Calendar size={14} />
                        {exp.duration}
                      </div>
                    </div>
                    <p className="text-white/60 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-2 text-emerald-500 mb-8">
              <GraduationCap size={20} />
              <span className="font-mono text-sm uppercase tracking-widest">Academic Foundation</span>
            </div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l-2 border-emerald-500/20"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 neon-border" />
                  
                  <div className="glass p-8 rounded-3xl hover:neon-border transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
                          <edu.icon size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{edu.degree}</h3>
                          <p className="text-emerald-400 font-medium">{edu.institution}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/40 font-mono">
                        <Calendar size={14} />
                        {edu.duration}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/40 mb-4">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                    <p className="text-white/60 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
