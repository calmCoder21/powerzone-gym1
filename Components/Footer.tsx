"use client";

import { Facebook, Instagram, Twitter, Dumbbell } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-green-500/10 py-10 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left side: Logo + name */}
        <div className="flex items-center gap-3">
          <Dumbbell className="w-7 h-7 text-green-500" />
          <span className="text-lg font-semibold text-green-400">
            PowerZone Gym
          </span>
        </div>

        {/* Social icons */}
        <div className="flex gap-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition-colors"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition-colors"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400 text-center md:text-right">
          © {new Date().getFullYear()} PowerZone Gym. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
