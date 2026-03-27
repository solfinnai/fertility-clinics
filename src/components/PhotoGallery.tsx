'use client';

import { useState } from 'react';

interface Photo {
  url: string;
  attribution?: string;
  alt?: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  placeName: string;
}

export default function PhotoGallery({ photos, placeName }: PhotoGalleryProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  if (!photos || photos.length === 0) {
    // Placeholder when no photos available
    return (
      <section className="max-w-[1400px] mx-auto px-6 pt-6">
        <div className="rounded-2xl overflow-hidden bg-[#f5f5f5] flex items-center justify-center" style={{ height: '450px' }}>
          <div className="text-center text-gray-400">
            <span className="text-6xl">📍</span>
            <p className="mt-2 text-sm">No photos available</p>
          </div>
        </div>
      </section>
    );
  }

  const activePhoto = photos[activePhotoIndex];

  return (
    <section className="max-w-[1400px] mx-auto px-6 pt-6">
      <div className="grid gap-2 rounded-2xl overflow-hidden" style={{ height: '450px' }}>
        {/* Single Photo Layout */}
        {photos.length === 1 && (
          <div className="relative bg-[#f5f5f5] flex items-center justify-center rounded-2xl overflow-hidden">
            <img 
              src={photos[0].url} 
              alt={photos[0].alt || placeName}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}

        {/* Two Photos Layout */}
        {photos.length === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 h-full">
            {/* Hero - 60% */}
            <div className="md:col-span-3 relative bg-[#f5f5f5] flex items-center justify-center rounded-l-2xl md:rounded-r-none rounded-2xl overflow-hidden">
              <img 
                src={activePhoto.url} 
                alt={activePhoto.alt || placeName}
                className="max-w-full max-h-full object-contain cursor-pointer"
                onClick={() => setActivePhotoIndex(activePhotoIndex === 0 ? 1 : 0)}
              />
            </div>
            {/* Thumbnail - 40% */}
            <div className="md:col-span-2 relative bg-[#f5f5f5] flex items-center justify-center rounded-r-2xl md:rounded-l-none rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                src={photos[1 - activePhotoIndex].url} 
                alt={photos[1 - activePhotoIndex].alt || `${placeName} photo`}
                className="max-w-full max-h-full object-contain"
                onClick={() => setActivePhotoIndex(1 - activePhotoIndex)}
              />
            </div>
          </div>
        )}

        {/* Three+ Photos Layout */}
        {photos.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-20 gap-2 h-full">
            {/* Hero - 65% */}
            <div className="md:col-span-13 relative bg-[#f5f5f5] flex items-center justify-center rounded-l-2xl md:rounded-r-none rounded-2xl overflow-hidden">
              <img 
                src={activePhoto.url} 
                alt={activePhoto.alt || placeName}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            
            {/* Thumbnails - 35% */}
            <div className="md:col-span-7 flex md:flex-col gap-2">
              {/* Mobile: horizontal scroll row */}
              <div className="md:hidden flex gap-2 overflow-x-auto pb-2">
                {photos.slice(0, 5).map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePhotoIndex(index)}
                    className={`relative bg-[#f5f5f5] flex items-center justify-center rounded-lg overflow-hidden cursor-pointer transition-opacity min-w-[100px] h-24 ${
                      index === activePhotoIndex ? 'opacity-100 ring-2 ring-[#E8A838]' : 'opacity-70 hover:opacity-90'
                    }`}
                  >
                    <img 
                      src={photo.url} 
                      alt={photo.alt || `${placeName} photo ${index + 1}`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </button>
                ))}
              </div>
              
              {/* Desktop: vertical stack (max 3 shown) */}
              <div className="hidden md:flex flex-col gap-2 h-full">
                {photos.slice(0, Math.min(3, 5)).map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePhotoIndex(index)}
                    className={`relative bg-[#f5f5f5] flex items-center justify-center flex-1 rounded-lg overflow-hidden cursor-pointer transition-opacity ${
                      index === activePhotoIndex ? 'opacity-100 ring-2 ring-[#E8A838]' : 'opacity-70 hover:opacity-90'
                    } ${index === 2 && photos.length > 3 ? 'rounded-r-2xl' : ''}`}
                  >
                    <img 
                      src={photo.url} 
                      alt={photo.alt || `${placeName} photo ${index + 1}`}
                      className="max-w-full max-h-full object-contain"
                    />
                    {/* Show "+" overlay on last thumbnail if more photos */}
                    {index === 2 && photos.length > 3 && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <span className="text-white font-semibold text-lg">+{photos.length - 3}</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Photo attribution if available */}
      {activePhoto.attribution && (
        <p className="text-xs text-gray-500 mt-2 text-center">
          Photo by {activePhoto.attribution}
        </p>
      )}
    </section>
  );
}