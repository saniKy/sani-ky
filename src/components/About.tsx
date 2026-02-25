import React from 'react';
import { motion } from 'motion/react';
import { User, Award, Users, MessageSquare } from 'lucide-react';

const stats = [
  { label: 'Leadership', icon: Users, value: '95%' },
  { label: 'Research', icon: Award, value: '90%' },
  { label: 'Communication', icon: MessageSquare, value: '98%' },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 text-emerald-500 mb-4">
              <User size={20} />
              <span className="font-mono text-sm uppercase tracking-widest">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Crafting <span className="text-gradient">Intelligent</span> Digital Experiences
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              I am a Computer Science Engineering student at KCC Institute of Technology and Management, 
              passionate about bridging the gap between complex AI algorithms and intuitive user interfaces. 
              My journey is fueled by a relentless curiosity for emerging technologies and a commitment to 
              excellence in software engineering.
            </p>
            <p className="text-lg text-white/60 leading-relaxed">
              Beyond coding, I thrive in leadership roles, having spearheaded multiple research-driven 
              projects and community initiatives. I believe that great software isn't just about lines 
              of code; it's about solving real-world problems with empathy and precision.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass p-8 rounded-2xl group hover:neon-border transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                    <stat.icon size={24} />
                  </div>
                  <span className="text-2xl font-bold text-emerald-500">{stat.value}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{stat.label}</h3>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.value }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
