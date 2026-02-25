import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Globe, Cloud } from 'lucide-react';

const skillGroups = [
  {
    title: 'Languages',
    icon: Code2,
    skills: [
      { name: 'C++', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'C', level: 75 },
    ]
  },
  {
    title: 'Technologies',
    icon: Cpu,
    skills: [
      { name: 'Machine Learning', level: 88 },
      { name: 'Azure Cloud', level: 82 },
      { name: 'Web Development', level: 92 },
      { name: 'Data Structures', level: 85 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 text-emerald-500 mb-4"
          >
            <Globe size={20} />
            <span className="font-mono text-sm uppercase tracking-widest">Technical Arsenal</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold">My <span className="text-gradient">Expertise</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, x: groupIndex === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
                  <group.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold">{group.title}</h3>
              </div>

              <div className="space-y-6">
                {group.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-white/80">{skill.name}</span>
                      <span className="text-emerald-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
