"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-4"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-green-500 mb-4 uppercase tracking-wide">
          Unleash Your Power
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Train hard. Stay consistent. Transform your body and mind.
        </p>
        <a
          href="#contact"
          className="inline-block bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-8 rounded-full transition-colors duration-300"
        >
          Visit Us
        </a>
      </motion.div>
    </section>
  );
}
