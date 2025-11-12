"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-black text-gray-200 border-t border-green-500/10"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-green-500 mb-12"
        >
          Contact & Location
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 text-left">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col items-start gap-3 bg-zinc-900 p-6 rounded-2xl shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition-all duration-300"
          >
            <MapPin className="w-8 h-8 text-green-500" />
            <h3 className="text-xl font-semibold text-green-400">
              Our Location
            </h3>
            <p className="text-gray-300">
              CMC Area, Near Civil Service University<br />
              Addis Ababa, Ethiopia
            </p>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:underline mt-2"
            >
              View on Google Maps
            </a>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-start gap-3 bg-zinc-900 p-6 rounded-2xl shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition-all duration-300"
          >
            <Phone className="w-8 h-8 text-green-500" />
            <h3 className="text-xl font-semibold text-green-400">
              Call Us
            </h3>
            <p className="text-gray-300">+251 9XX XXX XXX</p>
            <p className="text-gray-300">+251 9XX XXX XXX</p>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-start gap-3 bg-zinc-900 p-6 rounded-2xl shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition-all duration-300"
          >
            <Clock className="w-8 h-8 text-green-500" />
            <h3 className="text-xl font-semibold text-green-400">
              Opening Hours
            </h3>
            <p className="text-gray-300">Monday - Friday: 6:00 AM – 10:00 PM</p>
            <p className="text-gray-300">Saturday - Sunday: 8:00 AM – 8:00 PM</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
