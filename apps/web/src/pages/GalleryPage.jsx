
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import GalleryImage from '@/components/GalleryImage.jsx';
import { useLightbox } from '@/hooks/useLightbox.js';
import { Dialog, DialogContent } from '@/components/ui/dialog';

function GalleryPage() {
  const { isOpen, currentIndex, openLightbox, closeLightbox, nextImage, prevImage } = useLightbox();

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7',
      alt: 'Intense cricket match action with batsman hitting a powerful shot',
      caption: 'Match action',
    },
    {
      src: 'https://images.unsplash.com/photo-1565787113675-4ebc851bfb55',
      alt: 'Team celebrating victory with raised arms and joyful expressions',
      caption: 'Victory celebration',
    },
    {
      src: 'https://images.unsplash.com/photo-1568364420689-925cd7919069',
      alt: 'Players training together on the cricket field',
      caption: 'Training session',
    },
    {
      src: 'https://images.unsplash.com/photo-1698823104109-cb254da3a3cf',
      alt: 'Passionate fans cheering and supporting the team',
      caption: 'Fan moments',
    },
    {
      src: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7',
      alt: 'Bowler delivering a fast ball with perfect form',
      caption: 'Bowling excellence',
    },
    {
      src: 'https://images.unsplash.com/photo-1565787113675-4ebc851bfb55',
      alt: 'Team huddle before the match begins',
      caption: 'Team spirit',
    },
    {
      src: 'https://images.unsplash.com/photo-1568364420689-925cd7919069',
      alt: 'Fielder making a spectacular diving catch',
      caption: 'Spectacular fielding',
    },
    {
      src: 'https://images.unsplash.com/photo-1698823104109-cb254da3a3cf',
      alt: 'Stadium atmosphere with crowd cheering',
      caption: 'Stadium atmosphere',
    },
    {
      src: 'https://images.unsplash.com/photo-1687709645969-0fb890c168c7',
      alt: 'Captain leading the team onto the field',
      caption: 'Leadership',
    },
    {
      src: 'https://images.unsplash.com/photo-1565787113675-4ebc851bfb55',
      alt: 'Post-match team celebration with trophy',
      caption: 'Championship moment',
    },
    {
      src: 'https://images.unsplash.com/photo-1568364420689-925cd7919069',
      alt: 'Players practicing batting techniques',
      caption: 'Practice session',
    },
    {
      src: 'https://images.unsplash.com/photo-1698823104109-cb254da3a3cf',
      alt: 'Young fans getting autographs from players',
      caption: 'Fan engagement',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Gallery - Delhi Dare Strikers Photo Collection</title>
        <meta
          name="description"
          content="Browse through our photo gallery featuring match action, celebrations, training sessions, and memorable moments from Delhi Dare Strikers."
        />
      </Helmet>

      <div className="min-h-screen bg-[hsl(220,60%,15%)]">
        <Header />

        <section className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Photo gallery
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Relive the action, celebrations, and memorable moments
              </p>
            </motion.div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {images.map((image, index) => (
                <GalleryImage
                  key={index}
                  image={image}
                  index={index}
                  onClick={() => openLightbox(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <Dialog open={isOpen} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-7xl w-full h-[90vh] bg-[hsl(220,60%,15%)]/95 backdrop-blur-xl border-white/20 p-0">
            <div className="relative w-full h-full flex items-center justify-center">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <button
                onClick={() => prevImage(images.length)}
                className="absolute left-4 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <button
                onClick={() => nextImage(images.length)}
                className="absolute right-4 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              <div className="w-full h-full flex items-center justify-center p-8">
                <img
                  src={images[currentIndex]?.src}
                  alt={images[currentIndex]?.alt}
                  className="max-w-full max-h-full object-contain rounded-xl"
                />
              </div>

              <div className="absolute bottom-4 left-0 right-0 text-center">
                <p className="text-white text-lg font-medium">{images[currentIndex]?.caption}</p>
                <p className="text-white/60 text-sm mt-1">
                  {currentIndex + 1} / {images.length}
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    </>
  );
}

export default GalleryPage;
