/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import BackgroundParticles from './components/BackgroundParticles';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-emerald-500/30">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onFinished={() => setIsLoading(false)} />
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <CustomCursor />
            <BackgroundParticles />
            <Navbar />
            
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />

            <footer className="py-12 border-t border-white/10 bg-black">
              <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-2xl font-bold tracking-tighter text-gradient">SANI.K</div>
                <p className="text-white/40 text-sm">
                  © {new Date().getFullYear()} Sani Kumar. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                  <a href="#" className="text-white/40 hover:text-emerald-400 transition-colors">Privacy Policy</a>
                  <a href="#" className="text-white/40 hover:text-emerald-400 transition-colors">Terms of Service</a>
                </div>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
