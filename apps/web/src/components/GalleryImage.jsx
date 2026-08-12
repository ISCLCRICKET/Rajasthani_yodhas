
import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';

function GalleryImage({ image, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-[hsl(220,60%,15%)] to-[hsl(220,60%,25%)]">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,60%,15%)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-sm font-medium text-white">{image.caption}</p>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full bg-[hsl(190,100%,50%)] flex items-center justify-center">
          <ZoomIn className="w-6 h-6 text-[hsl(220,60%,15%)]" />
        </div>
      </div>

      <div className="absolute inset-0 border-2 border-[hsl(43,62%,53%)] opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  );
}

export default GalleryImage;
