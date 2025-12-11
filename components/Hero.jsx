"use client";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-14 md:pt-20 lg:pt-24 pb-20 max-w-6xl mx-auto px-6 bg-white"
    >
      <div className="grid md:grid-cols-5 gap-10 items-center">
        {/* LEFT SIDE — TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col gap-4 md:col-span-3 order-2 md:order-1"
        >
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-blue-600 font-medium text-lg tracking-wide"
          >
            Crafting High-Performance Web Experiences
          </motion.p>

          {/* Name + Role */}
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Biruktawit
              </span>
            </h1>

            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-xl md:text-2xl font-semibold text-blue-700">
                React & Next.js Developer
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-700 text-base font-medium">
                Full-Stack • Dashboards • Web Apps
              </span>
            </div>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-gray-700 text-lg leading-relaxed max-w-xl"
          >
            I build clean, scalable, and high-performance web applications —
            from modern business websites to powerful dashboards and full-stack
            platforms.
          </motion.p>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex items-center gap-3 text-sm text-gray-600 mt-2"
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
              Open to freelance projects
            </div>
            <span>•</span>
            <span>Addis Ababa, Ethiopia</span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-4 pt-3"
          >
            {/* Primary */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 shadow-sm"
            >
              <a href="#projects">View Projects</a>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* Secondary */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium flex items-center gap-2 hover:text-blue-600 hover:border-blue-600 transition-all"
            >
              <Download className="w-4 h-4" />
              Download CV
            </motion.button>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE — IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="order-1 md:order-2 md:col-span-2 flex justify-center"
        >
          <motion.img
            src="/profile.jpg"
            alt="Biruktawit"
            className="rounded-full w-64 h-64 object-cover shadow-lg border-4 border-white ring-4 ring-blue-100"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
