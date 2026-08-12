
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

function NewsCard({ article, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl overflow-hidden hover:border-[hsl(190,100%,50%)] transition-all duration-300"
    >
      <div className="aspect-video overflow-hidden bg-gradient-to-br from-[hsl(220,60%,15%)] to-[hsl(220,60%,25%)]">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl font-bold text-white/10">DDS</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-2 text-sm text-[hsl(190,100%,50%)] mb-3">
          <Calendar className="w-4 h-4" />
          <time>{article.date}</time>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 leading-snug" style={{ textWrap: 'balance' }}>
          {article.title}
        </h3>

        <p className="text-sm text-white/80 leading-relaxed mb-4">
          {article.excerpt}
        </p>

        <button className="inline-flex items-center space-x-2 text-sm font-medium text-[hsl(190,100%,50%)] hover:text-white transition-all duration-200 group/btn">
          <span>Read more</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </motion.article>
  );
}

export default NewsCard;
