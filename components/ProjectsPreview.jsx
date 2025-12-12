"use client";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Cafe Website & Ordering System",
    description:
      "Modern cafe website with online ordering, table reservations, and real-time menu management.",
    categories: ["Web Development", "UI/UX Design"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe API"],
    image: "/time-coffee.png",
    liveUrl: "https://time-coffee-delta.vercel.app/",
    githubUrl: "https://github.com/biruktie/cafe-website",
    results: ["Increased online orders by 60%", "Reduced wait times by 40%"],
  },
  {
    id: 2,
    title: "Beauty Salon Dashboard",
    description:
      "Comprehensive booking and management system for beauty salons with client tracking and analytics.",
    categories: ["Full-Stack", "Dashboard Design"],
    technologies: ["React", "Node.js", "MongoDB", "Chart.js", "JWT Auth"],
    image: "/mido-salon.png",
    liveUrl: "https://salon-dashboard.com",
    githubUrl: "https://github.com/biruktie/salon-dashboard",
    results: [
      "Streamlined booking process",
      "30% increase in client retention",
    ],
  },
  {
    id: 3,
    title: "SaaS Product Landing Page",
    description:
      "High-converting landing page for a productivity SaaS with A/B tested components and analytics.",
    categories: ["Front-End", "Conversion Optimization"],
    technologies: [
      "Next.js",
      "Framer Motion",
      "A/B Testing",
      "Google Analytics",
    ],
    image: "/focusflow.jpg",
    liveUrl: "https://task-flow-steel-seven.vercel.app/",
    githubUrl: "https://github.com/biruktie/TaskFlow",
    results: ["40% increase in sign-ups", "95+ Lighthouse performance score"],
  },
];

export default function SelectedWork() {
  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4 text-gray-900"
        >
          Selected Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg max-w-2xl mx-auto"
        >
          A showcase of my recent work building digital products that solve real
          problems
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all"
          >
            <div className="h-56 bg-gray-100 overflow-hidden relative">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center text-gray-400">
                        <div class="text-center">
                          <div class="text-4xl mb-2">📱</div>
                          <div class="text-sm">${project.title}</div>
                        </div>
                      </div>
                    `;
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📱</div>
                    <div className="text-sm">{project.title}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {project.categories.map((cat, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>

              <div className="mb-5">
                <ul className="space-y-1">
                  {project.results.map((result, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-gray-700"
                    >
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                      {result}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-2 font-medium">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium text-center hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Github size={16} />
                    Code
                  </a>
                )}

                {!project.liveUrl && !project.githubUrl && (
                  <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-medium text-center cursor-not-allowed">
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
