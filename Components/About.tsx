"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-black text-gray-200 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 gap-10"
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2"
      >
        <img
          src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80"
          alt="Gym facility"
          className="rounded-2xl shadow-lg shadow-green-500/20"
        />
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 text-center md:text-left"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-500 mb-4">
          About PowerZone Gym
        </h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          PowerZone Gym is a modern fitness center designed to help you unleash
          your full potential. Whether you’re training for strength, endurance,
          or overall health, we’ve built the perfect environment for you to
          thrive. Our expert coaches, state-of-the-art equipment, and community
          energy make every workout count.
        </p>
        <p className="text-gray-400 italic">
          “Strength doesn’t come from what you can do — it comes from overcoming
          the things you once thought you couldn’t.”
        </p>
      </motion.div>
    </section>
  );
}
