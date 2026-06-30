
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GalleryImage from '@/components/GalleryImage.jsx';
import { Button } from '@/components/ui/button';

function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['All', 'Match Day', 'Practice', 'Celebrations', 'Behind the Scenes', 'Fans'];

  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1684910494051-01121f5b14dd?w=800', title: 'Victory Celebration', category: 'Match Day' },
    { id: 2, url: 'https://images.unsplash.com/photo-1671437368609-127461644c28?w=800', title: 'Team Huddle', category: 'Practice' },
    { id: 3, url: 'https://images.unsplash.com/photo-1538571939532-3362e71d81c7?w=800', title: 'Match Action', category: 'Match Day' },
    { id: 4, url: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7?w=800', title: 'Training Session', category: 'Practice' },
    { id: 5, url: 'https://images.unsplash.com/photo-1577950739102-e33ec9e15613?w=800', title: 'Trophy Moment', category: 'Celebrations' },
    { id: 6, url: 'https://images.unsplash.com/photo-1699400348434-164b81021d9a?w=800', title: 'Fan Support', category: 'Fans' },
    { id: 7, url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800', title: 'Team Spirit', category: 'Behind the Scenes' },
    { id: 8, url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800', title: 'Batting Practice', category: 'Practice' },
    { id: 9, url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800', title: 'Fielding Drill', category: 'Practice' },
    { id: 10, url: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=800', title: 'Match Intensity', category: 'Match Day' },
    { id: 11, url: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800', title: 'Winning Moment', category: 'Celebrations' },
    { id: 12, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Team Photo', category: 'Behind the Scenes' }
  ];

  const filteredImages = selectedCategory === 'All' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
    setCurrentIndex(filteredImages.findIndex(img => img.id === image.id));
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const goToNext = () => {
    const newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <>
      <Helmet>
        <title>Gallery - Rajasthani Yodhas | Team Photos</title>
        <meta name="description" content="Browse through our photo gallery featuring match day action, practice sessions, celebrations, and behind-the-scenes moments." />
      </Helmet>

      <Header />

      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{letterSpacing: '-0.02em'}}>
              Team Gallery
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Capturing moments that define our journey
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="lg"
                className="transition-all duration-200"
              >
                {category}
              </Button>
            ))}
          </div>

          <motion.div
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="mb-6 break-inside-avoid"
              >
                <GalleryImage image={image} onClick={() => openLightbox(image)} />
              </motion.div>
            ))}
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">No images found in this category</p>
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 z-10"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6 text-white" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 z-10"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>

          <div className="max-w-6xl w-full px-4">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-2xl"
            />
            <div className="text-center mt-6">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-white/70">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default GalleryPage;
