"use client";
import { motion } from "framer-motion";
import { BookOpen, Users, Target, Zap, Heart, Coffee } from "lucide-react";

export default function About() {
  // Reusable fade animation with slight scale
  const fadeVariant = {
    initial: { opacity: 0, y: 30, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  const fadeStaggerParent = {
    initial: {},
    animate: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeStaggerChild = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: "easeOut" },
  };

  return (
    <section className="py-24 max-w-6xl mx-auto px-6" id="about">
      {/* Header */}
      <motion.div
        {...fadeVariant}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-4 text-gray-900">About Me</h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          Building digital experiences with purpose, performance, and precision.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* LEFT COLUMN */}
        <motion.div
          variants={fadeStaggerParent}
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.25 }}
          className="space-y-12"
        >
          {/* INTRO */}
          <motion.div variants={fadeStaggerChild}>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              From Student to Software Engineer
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              I'm a 3rd year Software Engineering student at AAiT with nearly 5
              years of hands-on experience in web development. My journey began
              in high school when I discovered HTML and CSS.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, I specialize in React & Next.js development, building
              high-performance, modern websites focused on user experience.
            </p>
          </motion.div>

          {/* PHILOSOPHY CARD */}
          <motion.div variants={fadeStaggerChild}>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Zap className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  My Development Philosophy
                </h3>
              </div>
              <p className="text-gray-700 mb-3 leading-relaxed">
                I follow a{" "}
                <span className="font-semibold text-blue-700">
                  user-first, performance-focused
                </span>{" "}
                approach.
              </p>

              <ul className="space-y-2">
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  <span>
                    <strong>User Experience:</strong> Fast, intuitive, elegant
                    interactions.
                  </span>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                  <span>
                    <strong>Technical Excellence:</strong> Scalable, clean, and
                    maintainable code.
                  </span>
                </li>
              </ul>

              <p className="text-gray-700 mt-4">
                My goal is always to deliver premium digital experiences.
              </p>
            </div>
          </motion.div>

          {/* MISSION */}
          <motion.div variants={fadeStaggerChild}>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              My Mission
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="text-red-500" size={20} />
                  <span className="font-semibold">Customer Satisfaction</span>
                </div>
                <p className="text-sm text-gray-600">
                  Solutions that exceed expectations.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="text-amber-500" size={20} />
                  <span className="font-semibold">Modern Performance</span>
                </div>
                <p className="text-sm text-gray-600">
                  Fast, reliable, modern websites.
                </p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm sm:col-span-2">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="text-green-500" size={20} />
                  <span className="font-semibold">Startup Empowerment</span>
                </div>
                <p className="text-sm text-gray-600">
                  Helping startups build scalable digital foundations.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          variants={fadeStaggerParent}
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.25 }}
          className="space-y-12"
        >
          {/* PERSONAL INTERESTS */}
          <motion.div variants={fadeStaggerChild}>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <BookOpen className="text-purple-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Beyond the Code
                </h3>
              </div>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <BookOpen className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Novel Enthusiast
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Stories inspire me — in both code and life.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Users className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Family & Friends
                    </h4>
                    <p className="text-gray-600 text-sm">
                      My circle keeps me grounded.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Heart className="text-red-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Core Values
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Honesty and hard work guide my life and code.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* QUICK STATS (WITH YOUR ORIGINAL COLORS) */}
          <motion.div
            variants={fadeStaggerParent}
            className="grid grid-cols-2 gap-4"
          >
            {/* Years Coding */}
            <motion.div
              variants={fadeStaggerChild}
              className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
              <div className="text-gray-700 font-medium">Years Coding</div>
              <div className="text-xs text-gray-500 mt-1">
                Since high school HTML lessons
              </div>
            </motion.div>

            {/* Year Student */}
            <motion.div
              variants={fadeStaggerChild}
              className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm"
            >
              <div className="text-3xl font-bold text-green-600 mb-2">3rd</div>
              <div className="text-gray-700 font-medium">Year Student</div>
              <div className="text-xs text-gray-500 mt-1">
                Software Engineering at AAiT
              </div>
            </motion.div>

            {/* Focus */}
            <motion.div
              variants={fadeStaggerChild}
              className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm"
            >
              <div className="text-3xl font-bold text-purple-600 mb-2">
                100%
              </div>
              <div className="text-gray-700 font-medium">Focus</div>
              <div className="text-xs text-gray-500 mt-1">
                React & Next.js Specialist
              </div>
            </motion.div>

            {/* Novels Read */}
            <motion.div
              variants={fadeStaggerChild}
              className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm"
            >
              <div className="text-3xl font-bold text-amber-600 mb-2">∞</div>
              <div className="text-gray-700 font-medium">Novels Read</div>
              <div className="text-xs text-gray-500 mt-1">
                Always exploring new stories
              </div>
            </motion.div>
          </motion.div>

          {/* STARTUPS */}
          <motion.div variants={fadeStaggerChild}>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-100 shadow-sm">
              <h3 className="font-bold text-lg mb-4 text-gray-900">
                Why Startups?
              </h3>

              <p className="text-gray-700 leading-relaxed">
                Startups represent innovation, agility, and real-world impact.
                Helping young companies build modern digital systems is where my
                passion meets purpose.
              </p>

              <div className="flex items-center gap-2 mt-4">
                <Coffee className="text-amber-600" size={18} />
                <span className="text-sm text-gray-600 italic">
                  "The best way to predict the future is to build it."
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
