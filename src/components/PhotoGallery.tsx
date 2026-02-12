import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Lock, Unlock, Heart } from 'lucide-react';

const photos = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  image: `https://images.unsplash.com/photo-${1516589178581 + i * 1000}-6cd7833ae3b2?w=300&h=300&fit=crop`,
  alt: `Memory ${i + 1}`,
}));

// Using your personal photos from /public/us
const photoUrls = [
  '/us/1719069055525-01.jpeg', // only jpeg file, keep as-is
  '/us/CDIZ3425.JPG',
  '/us/IMG_0212.jpg',
  '/us/IMG_0324.jpg',
  '/us/IMG_0825.jpg',
  '/us/IMG_1278.jpg',
  '/us/IMG_1605.jpg',
  '/us/IMG_1640.jpg',
  '/us/IMG_20231118_124929.jpg',
  '/us/IMG_20240222_170920.jpg',
  '/us/IMG_20240310_173800_2.jpg',
  '/us/IMG_20240310_173948.jpg',
  '/us/IMG_20240822_204828.jpg',
  '/us/IMG_20240822_211332.jpg',
  '/us/IMG_2039.jpg',
  '/us/IMG_2056.jpg',
  '/us/IMG_2702.jpg',
  '/us/IMG_8103.jpg',
  '/us/IMG_8407.jpg',
  '/us/IMG_9273.jpg',
  '/us/IMG_E1281.jpg',
  '/us/IMG_E1393.jpg',
  '/us/IMG_E1421.jpg',
  '/us/IMG_E1459.jpg',
  '/us/IMG_E2071.JPG',
  '/us/IMG_E2076.JPG',
  '/us/IMG_E2202.jpg',
  '/us/IMG_E3186.jpg',
  '/us/IMG_E3415.jpg',
  '/us/IMG_E3481.jpg',
  '/us/IMG_E4983.jpg',
  '/us/IMG_E5949.jpg',
  '/us/IMG_E5976.jpg',
  '/us/IMG_E6039.jpg',
  '/us/IMG_E6254.JPG',
  '/us/IMG_E6342.jpg',
  '/us/IMG_E6360.jpg',
  '/us/IMG_E6475.jpg',
  '/us/IMG_E6681.jpg',
  '/us/IMG_E6817.jpg',
  '/us/IMG_E7161.jpg',
  '/us/IMG_E7179.jpg',
  '/us/IMG_E8398.jpg',
  '/us/IMG_E8870.jpg',
  '/us/IMG_E9478.jpg',
  '/us/IMG_E9897.jpg',
  '/us/IMG-20230929-WA0025.jpg',
  '/us/IMG-20231022-WA0039.jpg',
  '/us/IMG-20231118-WA0086.jpg',
  '/us/IMG-20240406-WA0148.jpg',
];

const PhotoGallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  const handleImageError = (index: number) => {
    setFailedImages(prev => new Set(prev).add(index));
  };

  return (
    <section id="photo-gallery" className="py-20 px-6 bg-background relative overflow-hidden">
      {/* Decorative hearts */}
      <div className="absolute top-10 left-10 w-16 h-16 opacity-20 animate-pulse">
        <img src="/heart-pink.png" alt="Heart" className="w-full h-full object-contain" />
      </div>
      <div className="absolute top-20 right-16 w-12 h-12 opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}>
        <img src="/hearts-love.png" alt="Heart" className="w-full h-full object-contain" />
      </div>
      <div className="absolute bottom-20 left-20 w-14 h-14 opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
        <img src="/heart-gradient.png" alt="Heart" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto">
        {!isOpen ? (
          <div className="max-w-lg mx-auto">
            <div
              className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card/60 backdrop-blur-sm shadow-xl cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
              onClick={() => setIsOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setIsOpen(true);
              }}
            >
              <div className="absolute inset-0 gradient-romantic opacity-70" />

              <div className="relative p-10">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center box-glow">
                    <Unlock className="w-10 h-10 text-burgundy" />
                  </div>
                </div>

                <h2 className="font-script text-4xl md:text-5xl text-burgundy text-center mb-3 text-glow">
                  Our Photo Gallery
                </h2>
                <p className="text-center text-muted-foreground font-elegant italic">
                  Tap to open the album 📸
                </p>

                <div className="mt-10 flex items-center justify-center">
                  <div className="relative w-64 h-32">
                    <img
                      src={photoUrls[0]}
                      alt="Album preview 1"
                      className="absolute left-0 top-4 w-24 h-24 object-cover rounded-xl shadow-lg rotate-[-6deg]"
                      loading="lazy"
                      draggable={false}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    <img
                      src={photoUrls[1]}
                      alt="Album preview 2"
                      className="absolute left-20 top-2 w-24 h-24 object-cover rounded-xl shadow-lg rotate-[2deg]"
                      loading="lazy"
                      draggable={false}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                    <img
                      src={photoUrls[2]}
                      alt="Album preview 3"
                      className="absolute left-40 top-6 w-24 h-24 object-cover rounded-xl shadow-lg rotate-[8deg]"
                      loading="lazy"
                      draggable={false}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy/90 text-cream px-4 py-2 shadow-lg hover:bg-burgundy transition-colors"
                  onClick={() => {
                    setSelectedPhoto(null);
                    setIsOpen(false);
                  }}
                >
                  <Lock className="w-4 h-4" />
                  Lock
                </button>
              </div>

              <h2 className="font-script text-4xl md:text-5xl text-burgundy text-center mb-4 text-glow">
                Our Photo Gallery
              </h2>
              <p className="text-center text-muted-foreground mb-12 font-elegant italic">
                50 moments of love captured forever 📸
              </p>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2 md:gap-3">
              {photoUrls.map((url, index) => {
                const isFailed = failedImages.has(index);
                const isHeic = url.toUpperCase().endsWith('.HEIC');
                
                return (
                  <div
                    key={index}
                    className={`relative aspect-square overflow-hidden rounded-lg ${
                      isFailed ? 'cursor-default' : 'cursor-pointer group'
                    }`}
                    onClick={() => !isFailed && setSelectedPhoto(index)}
                  >
                    {isFailed ? (
                      <div className="w-full h-full bg-gradient-to-br from-burgundy/20 to-primary/20 flex flex-col items-center justify-center border-2 border-dashed border-primary/30">
                        <Heart className="w-8 h-8 text-primary/50 mb-2" />
                        <span className="text-xs text-muted-foreground text-center px-2">
                          {isHeic ? 'HEIC format' : 'Image unavailable'}
                        </span>
                      </div>
                    ) : (
                      <>
                        <img
                          src={url}
                          alt={`Memory ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          loading="lazy"
                          onError={() => handleImageError(index)}
                        />
                        <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/30 transition-colors duration-300 flex items-center justify-center">
                          <img 
                            src="/heart-white.png" 
                            alt="Heart" 
                            className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          />
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Lightbox Modal */}
      {isOpen && selectedPhoto !== null && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 w-screen h-screen bg-black/90 z-[99999] flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 text-cream text-4xl hover:text-rose transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              ×
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cream text-4xl hover:text-rose transition-colors p-2"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhoto((prev) => (prev! > 0 ? prev! - 1 : photoUrls.length - 1));
              }}
            >
              ‹
            </button>
            {failedImages.has(selectedPhoto) ? (
              <div className="max-w-md max-h-[80vh] bg-gradient-to-br from-burgundy/30 to-primary/30 rounded-lg shadow-2xl p-12 flex flex-col items-center justify-center border-2 border-dashed border-cream/30">
                <Heart className="w-16 h-16 text-cream/50 mb-4" />
                <p className="text-cream/80 font-elegant text-center">
                  {photoUrls[selectedPhoto].toUpperCase().endsWith('.HEIC') 
                    ? 'HEIC format not supported in browser. Please convert to JPEG.'
                    : 'Image unavailable'}
                </p>
              </div>
            ) : (
              <img
                src={photoUrls[selectedPhoto]}
                alt={`Memory ${selectedPhoto + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                onError={() => handleImageError(selectedPhoto)}
              />
            )}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-cream text-4xl hover:text-rose transition-colors p-2"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhoto((prev) => (prev! < photoUrls.length - 1 ? prev! + 1 : 0));
              }}
            >
              ›
            </button>
            <div className="absolute bottom-4 text-cream font-elegant">
              {selectedPhoto + 1} / {photoUrls.length}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default PhotoGallery;
