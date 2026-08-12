
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Trophy, Shield } from 'lucide-react';

function MatchCard({ match, index }) {
  const isUpcoming = match.status === 'upcoming';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <div className="flex items-center mb-4">
        <div className="w-4 h-4 rounded-full bg-[hsl(190,100%,50%)] border-4 border-[hsl(220,60%,15%)] z-10" />
        <div className="flex-1 h-0.5 bg-gradient-to-r from-[hsl(190,100%,50%)] to-transparent" />
      </div>

      <div className="ml-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 hover:border-[hsl(190,100%,50%)] transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[hsl(220,60%,15%)] to-[hsl(220,60%,25%)] flex items-center justify-center border border-white/20">
              <Shield className="w-8 h-8 text-[hsl(190,100%,50%)]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1" style={{ textWrap: 'balance' }}>
                vs {match.opponent}
              </h3>
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <Calendar className="w-4 h-4" />
                <span>{match.date}</span>
              </div>
            </div>
          </div>

          {!isUpcoming && (
            <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-[hsl(348,83%,47%)] text-white text-sm font-medium">
              <Trophy className="w-4 h-4" />
              <span>{match.result}</span>
            </div>
          )}

          {isUpcoming && (
            <div className="px-3 py-1 rounded-lg bg-[hsl(190,100%,50%)] text-[hsl(220,60%,15%)] text-sm font-bold uppercase tracking-wider">
              Upcoming
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 text-sm text-white/80">
          <MapPin className="w-4 h-4 text-[hsl(190,100%,50%)]" />
          <span>{match.venue}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default MatchCard;
