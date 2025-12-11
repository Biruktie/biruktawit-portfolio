"use client";
import { motion } from "framer-motion";
import {
  Code,
  Palette,
  Zap,
  BarChart,
  Smartphone,
  Shield,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Custom Web Development",
    description:
      "Tailored web applications built with React & Next.js, designed to solve your specific business challenges.",
    icon: <Code className="text-blue-600" size={28} />,
    features: [
      "Responsive & mobile-first design",
      "Clean, maintainable code",
      "SEO-optimized structure",
      "Performance focused",
    ],
    color: "blue",
    deliveryTime: "2-6 weeks",
  },
  {
    id: 2,
    title: "UI/UX Design & Redesign",
    description:
      "Modern, intuitive interfaces that enhance user experience and drive engagement.",
    icon: <Palette className="text-purple-600" size={28} />,
    features: [
      "User-centered design",
      "Wireframing & prototyping",
      "Design systems",
      "Accessibility compliance",
    ],
    color: "purple",
    deliveryTime: "1-3 weeks",
  },
  {
    id: 3,
    title: "Performance Optimization",
    description:
      "Speed up your existing website with advanced optimization techniques and best practices.",
    icon: <Zap className="text-amber-600" size={28} />,
    features: [
      "Core Web Vitals optimization",
      "Lighthouse score improvement",
      "Bundle size reduction",
      "Caching strategies",
    ],
    color: "amber",
    deliveryTime: "1-2 weeks",
  },
  {
    id: 4,
    title: "Dashboard & Analytics",
    description:
      "Data-rich dashboards for monitoring key metrics and making informed business decisions.",
    icon: <BarChart className="text-green-600" size={28} />,
    features: [
      "Real-time data visualization",
      "Custom reporting",
      "Interactive charts",
      "Data export capabilities",
    ],
    color: "green",
    deliveryTime: "3-8 weeks",
  },
  {
    id: 5,
    title: "Mobile Responsive Development",
    description:
      "Websites that look and work perfectly on all devices, from desktop to mobile.",
    icon: <Smartphone className="text-indigo-600" size={28} />,
    features: [
      "Cross-browser compatibility",
      "Touch-friendly interfaces",
      "Progressive enhancement",
      "Mobile performance tuning",
    ],
    color: "indigo",
    deliveryTime: "2-4 weeks",
  },
  {
    id: 6,
    title: "Maintenance & Support",
    description:
      "Ongoing support, updates, and improvements to keep your website running smoothly.",
    icon: <Shield className="text-red-600" size={28} />,
    features: [
      "Regular updates & patches",
      "Security monitoring",
      "Performance audits",
      "Technical support",
    ],
    color: "red",
    deliveryTime: "Ongoing",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Discovery & Planning",
    description: "Understanding your goals, requirements, and technical needs.",
  },
  {
    step: 2,
    title: "Design & Prototyping",
    description: "Creating wireframes, mockups, and interactive prototypes.",
  },
  {
    step: 3,
    title: "Development",
    description: "Agile development with regular updates and feedback cycles.",
  },
  {
    step: 4,
    title: "Testing & Launch",
    description: "Thorough testing, optimization, and deployment.",
  },
  {
    step: 5,
    title: "Support & Growth",
    description: "Ongoing maintenance, updates, and performance monitoring.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4 text-gray-900"
          >
            My Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Comprehensive web development solutions tailored to your business
            needs
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-7 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all group"
            >
              {/* Icon Header */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`p-4 rounded-xl bg-${service.color}-50 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {service.deliveryTime}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">{service.description}</p>

              {/* Features */}
              <div className="space-y-3">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle className="text-green-500" size={18} />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <a
                  href="#contact"
                  className="text-blue-600 font-medium text-sm hover:text-blue-700 flex items-center gap-2 group/btn"
                >
                  Discuss this service
                  <span className="group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-8 md:p-12 border border-blue-100">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-gray-900">
              My Working Process
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A structured approach to ensure quality, transparency, and
              successful project delivery
            </p>
          </div>

          {/* Process Timeline */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Step Number */}
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-2xl flex items-center justify-center shadow-lg">
                    {step.step}
                  </div>

                  {/* Step Content */}
                  <div
                    className={`flex-1 ${
                      i % 2 === 0 ? "md:text-right" : "md:text-left"
                    } text-center md:text-left`}
                  >
                    <h4 className="text-xl font-bold mb-2 text-gray-900">
                      {step.title}
                    </h4>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16 pt-8 border-t border-blue-200"
          >
            <h4 className="text-2xl font-bold mb-4 text-gray-900">
              Ready to Start Your Project?
            </h4>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and create a custom plan tailored to your
              needs and budget.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Get a Free Consultation
              </a>
              <a
                href="#projects"
                className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                View My Previous Work
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
