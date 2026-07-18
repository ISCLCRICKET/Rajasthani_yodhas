import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

export default function SectionDivider({ icon: Icon = Shield, className = "" }) {
  return (
    <div className={`relative flex items-center justify-center py-10 overflow-hidden ${className}`}>
      {/* Soft background glow */}
      <div className="absolute w-64 h-24 bg-gradient-to-r from-[#0D47A1]/5 via-[#E8A300]/10 to-[#0D47A1]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center w-full max-w-4xl px-6 relative z-10">
        {/* Left decorative line */}
        <div className="flex-1 flex items-center">
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#0D47A1]/30 to-[#E8A300]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#E8A300]/60 mx-1 flex-shrink-0" />
        </div>

        {/* Central Creative Icon Container */}
        <motion.div
          initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
          whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 120,
            damping: 14,
            delay: 0.1 
          }}
          viewport={{ once: true, margin: "-50px" }}
          className="mx-4 relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#0D47A1] to-[#08306B] border border-[#E8A300] shadow-[0_0_20px_rgba(232,163,0,0.25)] cursor-pointer group"
          whileHover={{ 
            scale: 1.1, 
            boxShadow: "0 0 25px rgba(232,163,0,0.5)",
            borderColor: "#FFFFFF"
          }}
        >
          {/* Outer rotating/pulsing ring */}
          <div className="absolute inset-0 rounded-xl border border-white/20 scale-110 group-hover:scale-125 transition-transform duration-300 pointer-events-none" />

          {/* Icon */}
          <div className="text-[#E8A300] group-hover:text-white transition-colors duration-300">
            <Icon className="w-5 h-5" />
          </div>
        </motion.div>

        {/* Right decorative line */}
        <div className="flex-1 flex items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-[#E8A300]/60 mx-1 flex-shrink-0" />
          <div className="w-full h-[2px] bg-gradient-to-l from-transparent via-[#0D47A1]/30 to-[#E8A300]" />
        </div>
      </div>
    </div>
  );
}