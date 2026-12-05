'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { galleryCategories, galleryItems } from '@/data/gallery';

const PAGE_SIZE = 12;

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="gallery-section">
      <div className="wrap">
        {/* Category Filters */}
        <div className="gallery-filters" role="tablist" aria-label="Gallery categories">
          {galleryCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery-filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(PAGE_SIZE);
                setLightboxIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        {displayedItems.length > 0 ? (
          <div className="gallery-grid">
            {displayedItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger photo: ${item.alt}`}
              >
                <div className="gallery-card-media">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="gallery-card-img"
                  />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <p className="gallery-empty">
            No photographs are currently assigned to {activeCategory}.
          </p>
        )}

        {/* View More Photos */}
        {hasMore && (
          <div className="gallery-more-wrap">
            <button
              type="button"
              className="btn btn-navy"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            >
              View More Photos
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={closeLightbox}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close preview"
            >
              ×
            </button>
            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-prev"
              onClick={showPrev}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <div className="gallery-lightbox-media">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="gallery-lightbox-img"
                priority
              />
            </div>
            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-next"
              onClick={showNext}
              aria-label="Next photo"
            >
              ›
            </button>
            <p className="gallery-lightbox-caption">{activePhoto.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
