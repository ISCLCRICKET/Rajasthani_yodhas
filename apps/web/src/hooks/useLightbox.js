
import { useState } from 'react';

export function useLightbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  const nextImage = (totalImages) => {
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = (totalImages) => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  return {
    isOpen,
    currentIndex,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
  };
}
