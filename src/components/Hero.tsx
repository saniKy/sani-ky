import React, { Suspense } from 'react';
import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { ChevronDown, Download, Send, Briefcase } from 'lucide-react';

function AnimatedSphere() {
  return (
    <Sphere args={[1, 100, 200]} scale={2.4}>
      <MeshDistortMaterial
        color="#10b981"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0}
      />
    </Sphere>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background Element */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas>
          <Suspense fallback={null}>
            <ambientLight intensity={1} />
            <directionalLight position={[2, 1, 1]} />
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
              <AnimatedSphere />
            </Float>
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6 tracking-widest uppercase">
            Available for new opportunities
          </span>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
            Hi, I'm <span className="text-gradient">Sani Kumar</span>
          </h1>

          <div className="h-12 text-xl md:text-3xl font-light text-white/70 mb-10">
            <Typewriter
              words={['Software Developer', 'AI Engineer', 'Azure Cloud Enthusiast']}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-emerald-500 text-black font-bold rounded-full overflow-hidden transition-all hover:neon-border"
            >
              <span className="relative z-10 flex items-center gap-2">
                Download Resume <Download size={18} />
              </span>
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 opacity-20" />
            </motion.button>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold flex items-center gap-2 transition-all"
            >
              View Projects <Briefcase size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 rounded-full font-bold flex items-center gap-2 transition-all"
            >
              Hire Me <Send size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
