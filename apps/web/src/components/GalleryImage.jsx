
import React from 'react';

function GalleryImage({ image, onClick }) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg"
      onClick={onClick}
    >
      <img
        src={image.url}
        alt={image.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white font-semibold text-lg mb-1">{image.title}</h3>
          <p className="text-white/80 text-sm">{image.category}</p>
        </div>
      </div>
    </div>
  );
}

export default GalleryImage;
