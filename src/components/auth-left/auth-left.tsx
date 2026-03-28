"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Book,
  TrendingUp,
  Newspaper,
  BarChart2,
  Plus,
} from "lucide-react";

interface FeatureProps {
  icon: React.ReactNode;
  text: string;
  delay: number;
}

const Feature: React.FC<FeatureProps> = ({ icon, text, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="ml-2 flex items-start space-x-3 group cursor-pointer"
  >
    <div className="flex-shrink-0 p-2 bg-white/45 rounded-lg group-hover:bg-white/20 transition-all duration-300">
      {icon}
    </div>
    <p className="text-black text-base group-hover:translate-x-1 transition-transform duration-300">
      {text}
    </p>
  </motion.div>
);

const AuthLeft: React.FC = () => {
  return (
    <div className="w-full md:w-1/2 bg-gradient-to-r from-orange-200 to-white p-8 md:p-12 relative overflow-hidden lg:block hidden ">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846')] opacity-10 mix-blend-overlay"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl mt-10 relative z-10"
      >
        <h2 className="text-4xl font-bold text-black mb-8 ml-1">
          Your Journey to
          <span className="block mt-2 bg-clip-text text-transparent bg-orange-500">
            Educational Excellence
          </span>
        </h2>

        <div className="space-y-4">
          <Feature
            icon={<GraduationCap className="w-5 h-5 text-black" />}
            text="Explore 25,000+ colleges and 500+ courses across India"
            delay={0.1}
          />
          <Feature
            icon={<Book className="w-5 h-5 text-black" />}
            text="Access 500+ competitive exam resources"
            delay={0.2}
          />
          <Feature
            icon={<TrendingUp className="w-5 h-5 text-black" />}
            text="Streamline your application process to top institutions"
            delay={0.3}
          />
          <Feature
            icon={<Newspaper className="w-5 h-5 text-black" />}
            text="Stay updated with education trends, news and articles"
            delay={0.4}
          />
          <Feature
            icon={<BarChart2 className="w-5 h-5 text-black" />}
            text="Compare colleges by rankings, fees, and placements"
            delay={0.5}
          />
          <Feature
            icon={<Plus className="w-5 h-5 text-black" />}
            text="And much more!"
            delay={0.6}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLeft;
