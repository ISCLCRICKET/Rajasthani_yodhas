
import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

function PlayerCard({ player, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 hover:border-[hsl(190,100%,50%)] transition-all duration-300"
    >
      <div className="aspect-[3/4] overflow-hidden bg-gradient-to-br from-[hsl(220,60%,15%)] to-[hsl(220,60%,25%)]">
        {player.photo ? (
          <img
            src={player.photo}
            alt={player.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User className="w-24 h-24 text-white/30" />
          </div>
        )}
      </div>
      
      <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-[hsl(190,100%,50%)] flex items-center justify-center">
        <span className="text-xl font-bold text-[hsl(220,60%,15%)]">{player.jerseyNumber}</span>
      </div>

      <div className="p-6 bg-gradient-to-t from-[hsl(220,60%,15%)] to-transparent">
        <h3 className="text-xl font-bold text-white mb-1" style={{ textWrap: 'balance' }}>
          {player.name}
        </h3>
        <p className="text-sm font-medium text-[hsl(190,100%,50%)] uppercase tracking-wider">
          {player.role}
        </p>
      </div>

      <div className="absolute inset-0 border-2 border-[hsl(43,62%,53%)] opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
}

export default PlayerCard;
