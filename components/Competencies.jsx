"use client";
import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  LayoutDashboard,
  Zap,
  Shield,
  Server,
} from "lucide-react";

const competencies = [
  {
    id: 1,
    title: "React & Next.js Development",
    description:
      "Expert in building applications with 95+ Lighthouse scores, implementing SSR/SSG, and optimizing Core Web Vitals.",
    icon: <Cpu className="text-blue-600" size={28} />,
    technologies: ["React", "Next.js", "TypeScript", "TanStack Query", "Redux"],
    level: "Expert",
    years: "4+ years",
    metrics: ["95+ Lighthouse", "SSR/SSG", "Core Web Vitals"],
    colorClass: "blue",
  },
  {
    id: 2,
    title: "Full-Stack Web Applications",
    description:
      "Creating complete solutions with scalable architecture, secure authentication, and real-time features.",
    icon: <Server className="text-green-600" size={28} />,
    technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL", "GraphQL"],
    level: "Advanced",
    years: "3+ years",
    metrics: ["REST/GraphQL APIs", "JWT Auth", "Real-time features"],
    colorClass: "green",
  },
  {
    id: 3,
    title: "Modern UI & Dashboard Design",
    description:
      "Crafting clean, intuitive interfaces for admin dashboards, analytics tools, and business platforms.",
    icon: <LayoutDashboard className="text-purple-600" size={28} />,
    technologies: ["Tailwind CSS", "Framer Motion", "Chart.js", "Shadcn/ui"],
    level: "Expert",
    years: "4+ years",
    metrics: ["Responsive Design", "Design Systems", "Interactive Charts"],
    colorClass: "purple",
  },
  {
    id: 4,
    title: "Performance Optimization",
    description:
      "Reducing load times by 70%+ through code splitting, lazy loading, and image optimization techniques.",
    icon: <Zap className="text-amber-600" size={28} />,
    technologies: ["Code Splitting", "Image Optimization", "Caching", "CDN"],
    level: "Advanced",
    years: "3+ years",
    metrics: ["70%+ faster loads", "Bundle optimization", "CDN setup"],
    colorClass: "amber",
  },
  {
    id: 5,
    title: "DevOps & Deployment",
    description:
      "Setting up CI/CD pipelines, containerization, and cloud infrastructure for scalable applications.",
    icon: <Database className="text-indigo-600" size={28} />,
    technologies: ["Docker", "AWS", "Vercel", "CI/CD", "GitHub Actions"],
    level: "Intermediate",
    years: "2+ years",
    metrics: ["CI/CD pipelines", "Containerization", "Cloud deployment"],
    colorClass: "indigo",
  },
  {
    id: 6,
    title: "Security & Best Practices",
    description:
      "Implementing authentication, authorization, and security best practices for production applications.",
    icon: <Shield className="text-red-600" size={28} />,
    technologies: ["JWT/OAuth", "CORS", "Input Validation", "Security Headers"],
    level: "Intermediate",
    years: "3+ years",
    metrics: ["Secure auth", "Data protection", "Compliance"],
    colorClass: "red",
  },
];

// Helper function to get color classes
const getColorClasses = (colorClass, type) => {
  const colorMap = {
    blue: {
      bg: "bg-blue-500",
      bgLight: "bg-blue-50",
      text: "text-blue-600",
      textDark: "text-blue-700",
      border: "border-blue-200",
    },
    green: {
      bg: "bg-green-500",
      bgLight: "bg-green-50",
      text: "text-green-600",
      textDark: "text-green-700",
      border: "border-green-200",
    },
    purple: {
      bg: "bg-purple-500",
      bgLight: "bg-purple-50",
      text: "text-purple-600",
      textDark: "text-purple-700",
      border: "border-purple-200",
    },
    amber: {
      bg: "bg-amber-500",
      bgLight: "bg-amber-50",
      text: "text-amber-600",
      textDark: "text-amber-700",
      border: "border-amber-200",
    },
    indigo: {
      bg: "bg-indigo-500",
      bgLight: "bg-indigo-50",
      text: "text-indigo-600",
      textDark: "text-indigo-700",
      border: "border-indigo-200",
    },
    red: {
      bg: "bg-red-500",
      bgLight: "bg-red-50",
      text: "text-red-600",
      textDark: "text-red-700",
      border: "border-red-200",
    },
  };

  return colorMap[colorClass][type];
};

const getProgressWidth = (level) => {
  switch (level) {
    case "Expert":
      return "95%";
    case "Advanced":
      return "85%";
    case "Intermediate":
      return "70%";
    default:
      return "50%";
  }
};

export default function Competencies() {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6" id="competencies">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4 text-gray-900"
        >
          Core Competencies
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg max-w-3xl mx-auto"
        >
          Specialized skills and technologies I leverage to build exceptional
          digital products
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {competencies.map((item, i) => {
          const colors = {
            bg: getColorClasses(item.colorClass, "bg"),
            bgLight: getColorClasses(item.colorClass, "bgLight"),
            text: getColorClasses(item.colorClass, "text"),
            textDark: getColorClasses(item.colorClass, "textDark"),
            border: getColorClasses(item.colorClass, "border"),
          };

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 border border-gray-200 hover:border-blue-200 transition-all group relative overflow-hidden"
            >
              {/* Background accent */}
              <div
                className={`absolute top-0 left-0 w-1.5 h-full ${colors.bg}`}
              ></div>

              <div className="flex items-start justify-between mb-4">
                <div
                  className={`p-3 rounded-xl ${colors.bgLight} group-hover:scale-110 transition-transform duration-300`}
                >
                  {item.icon}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bgLight} ${colors.textDark}`}
                  >
                    {item.level}
                  </span>
                  <span className="text-xs text-gray-500">{item.years}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-5">{item.description}</p>

              {/* Metrics */}
              <div className="mb-5">
                <div className="flex flex-wrap gap-2">
                  {item.metrics.map((metric, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <p className="text-sm text-gray-500 mb-2 font-medium">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg text-sm bg-gray-50 text-gray-700 border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Proficiency</span>
                  <span>{item.level}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${colors.bg}`}
                    style={{ width: getProgressWidth(item.level) }}
                  ></div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
      >
        <div className="bg-blue-50 p-6 rounded-2xl">
          <div className="text-3xl font-bold text-blue-600 mb-2">4+</div>
          <div className="text-gray-700 font-medium">Years Experience</div>
        </div>
        <div className="bg-green-50 p-6 rounded-2xl">
          <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
          <div className="text-gray-700 font-medium">Projects Completed</div>
        </div>
        <div className="bg-purple-50 p-6 rounded-2xl">
          <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
          <div className="text-gray-700 font-medium">Performance Score</div>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl">
          <div className="text-3xl font-bold text-amber-600 mb-2">100%</div>
          <div className="text-gray-700 font-medium">Client Satisfaction</div>
        </div>
      </motion.div>
    </section>
  );
}
