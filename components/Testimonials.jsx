"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Biruktawit transformed our outdated cafe website into a modern platform that increased online orders by 60%. Her attention to detail and user experience focus significantly improved our digital presence.",
    author: "Alex Johnson",
    role: "Manager",
    company: "Time Coffee",
    rating: 5,
    avatar: "/timecoffee-owner.png", 
    project: "Cafe Website & Ordering System",
    metrics: ["60% increase in online orders", "40% reduction in wait times"],
  },
  {
    id: 2,
    text: "Working with Biruktawit was a game-changer. She delivered a responsive, fast, and visually appealing salon management dashboard that streamlined our booking process and increased client retention.",
    author: "Sarah Chen",
    role: "Owner",
    company: "Mido Salon",
    rating: 5,
    avatar: "/mido-salon.jpg",
    project: "Beauty Salon Dashboard",
    metrics: ["30% increase in client retention", "50% faster booking process"],
  },
  {
    id: 3,
    text: "Biruktawit's SaaS landing page redesign increased our sign-up rate by 40%. She understands both business goals and user needs, delivering a product that exceeded our expectations.",
    author: "Michael Torres",
    role: "CEO",
    company: "FocusFlow",
    rating: 5,
    avatar: "/focusflow-ceo.jpg",
    project: "Product Landing Page",
    metrics: ["40% increase in sign-ups", "95+ Lighthouse performance score"],
  },
  {
    id: 4,
    text: "The e-commerce platform Biruktawit built handles 10k+ monthly users seamlessly. Her expertise in performance optimization resulted in a 70% faster loading site.",
    author: "David Wilson",
    role: "CTO",
    company: "TechRetail",
    rating: 5,
    avatar: "/techretail.jpg",
    project: "E-commerce Platform",
    metrics: ["70% faster loading", "Handles 10k+ monthly users"],
  },
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-rotation
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setAutoPlay(false);
  };

  const prevTestimonial = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setAutoPlay(false);
  };

  const goToTestimonial = (index) => {
    setCurrent(index);
    setAutoPlay(false);
  };

  return (
    <section className="py-24 max-w-6xl mx-auto px-6" id="testimonials">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4 text-gray-900"
        >
          Client Testimonials
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg max-w-2xl mx-auto"
        >
          What clients say about working with me
        </motion.p>
      </div>

      {/* Testimonial Card */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonials[current].id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 md:p-12 shadow-lg border border-blue-100"
          >
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 text-blue-200">
              <Quote size={40} />
            </div>

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400 mx-1"
                  />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-xl text-gray-700 italic text-center mb-8 leading-relaxed">
                "{testimonials[current].text}"
              </p>

              {/* Client Info */}
              <div className="flex flex-col items-center">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mb-4 overflow-hidden border-4 border-white shadow-lg">
                  {testimonials[current].avatar ? (
                    <img
                      src={testimonials[current].avatar}
                      alt={testimonials[current].author}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold">
                      {testimonials[current].author.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Author Details */}
                <div className="text-center">
                  <h4 className="font-bold text-gray-900 text-lg">
                    {testimonials[current].author}
                  </h4>
                  <p className="text-gray-600">
                    {testimonials[current].role},{" "}
                    {testimonials[current].company}
                  </p>
                  <p className="text-blue-600 font-medium mt-1">
                    {testimonials[current].project}
                  </p>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  {testimonials[current].metrics.map((metric, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={prevTestimonial}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all border border-gray-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-gray-700" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === current
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all border border-gray-200"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-gray-700" />
          </button>
        </div>

        {/* Auto-play toggle */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <div
              className={`w-10 h-6 rounded-full relative ${
                autoPlay ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  autoPlay ? "translate-x-5" : "translate-x-1"
                }`}
              />
            </div>
            <span>Auto-play {autoPlay ? "On" : "Off"}</span>
          </button>
        </div>
      </div>

      {/* Stats Section (Optional) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 text-center"
      >
        <div className="p-6">
          <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
          <div className="text-gray-700 font-medium">Client Satisfaction</div>
        </div>
        <div className="p-6">
          <div className="text-3xl font-bold text-green-600 mb-2">40+</div>
          <div className="text-gray-700 font-medium">Projects Delivered</div>
        </div>
        <div className="p-6">
          <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
          <div className="text-gray-700 font-medium">Retention Rate</div>
        </div>
        <div className="p-6">
          <div className="text-3xl font-bold text-amber-600 mb-2">5.0</div>
          <div className="text-gray-700 font-medium">Average Rating</div>
        </div>
      </motion.div>
    </section>
  );
}
