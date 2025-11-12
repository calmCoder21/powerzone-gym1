"use client";

import { motion } from "framer-motion";

export default function Trainers() {
  const trainers = [
    {
      name: "Alex Johnson",
      role: "Strength Coach",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Maria Lopez",
      role: "Cardio & Endurance Specialist",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Daniel Carter",
      role: "CrossFit Instructor",
      image:
        "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="trainers" className="py-20 bg-black text-gray-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-green-500 mb-12"
        >
          Meet Our Trainers
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {trainers.map((trainer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-zinc-900 rounded-2xl overflow-hidden shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition-all duration-300"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-400 mb-2">
                  {trainer.name}
                </h3>
                <p className="text-gray-400">{trainer.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
