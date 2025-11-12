"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Users, Flame } from "lucide-react";

export default function Programs() {
  const programs = [
    {
      title: "Strength Training",
      desc: "Build muscle and power with guided weightlifting programs for all levels.",
      icon: <Dumbbell className="w-10 h-10 text-green-500 mb-4" />,
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Cardio & Endurance",
      desc: "Improve stamina and heart health with our top-tier cardio equipment and sessions.",
      icon: <HeartPulse className="w-10 h-10 text-green-500 mb-4" />,
      image:
        "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Group Classes",
      desc: "Get motivated in our energetic group workouts including HIIT, dance, and more.",
      icon: <Users className="w-10 h-10 text-green-500 mb-4" />,
      image:
        "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Fat Burn & Conditioning",
      desc: "High-intensity programs that target fat loss while increasing endurance and agility.",
      icon: <Flame className="w-10 h-10 text-green-500 mb-4" />,
      image:
        "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-zinc-950 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-green-500 mb-12"
        >
          Our Programs
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative bg-zinc-900 rounded-2xl p-6 overflow-hidden group shadow-lg shadow-green-500/10 hover:shadow-green-500/30 transition-shadow"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                style={{ backgroundImage: `url(${prog.image})` }}
              />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex justify-center">{prog.icon}</div>
                <h3 className="text-xl font-bold text-green-400 mb-3">
                  {prog.title}
                </h3>
                <p className="text-gray-300 text-sm">{prog.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
