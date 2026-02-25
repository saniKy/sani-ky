import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 text-emerald-500 mb-4">
              <Mail size={20} />
              <span className="font-mono text-sm uppercase tracking-widest">Get In Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Let's Build Something <span className="text-gradient">Extraordinary</span>
            </h2>
            <p className="text-lg text-white/60 mb-12 max-w-md">
              Whether you have a question, a project idea, or just want to say hi, 
              my inbox is always open. I'll do my best to get back to you as soon as possible!
            </p>

            <div className="space-y-6">
              <a href="mailto:sanikumaryadav230@gmail.com" className="flex items-center gap-4 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-mono">Email</p>
                  <p className="text-lg font-bold">sanikumaryadav230@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-mono">Location</p>
                  <p className="text-lg font-bold">Greater Noida, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-mono text-white/50 uppercase tracking-widest">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono text-white/50 uppercase tracking-widest">Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-mono text-white/50 uppercase tracking-widest">Subject</label>
              <input
                type="text"
                placeholder="Project Inquiry"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-mono text-white/50 uppercase tracking-widest">Message</label>
              <textarea
                rows={4}
                placeholder="Your message here..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              />
            </div>
            <button className="w-full py-4 bg-emerald-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:neon-border transition-all">
              Send Message <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
