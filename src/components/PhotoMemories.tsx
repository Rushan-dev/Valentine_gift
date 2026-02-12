import { useState, useRef, useCallback } from 'react';

interface PhotoData {
  id: number;
  image: string;
  message: string;
  rotation: number;
}

const photos: PhotoData[] = [
  {
    id: 1,
    image: '/pho/1.jpg',
    message: 'Our first adventure together 💕',
    rotation: -3,
  },
  {
    id: 2,
    image: '/pho/2.jpg',
    message: 'Laughing until our cheeks hurt 😊',
    rotation: 2,
  },
  {
    id: 3,
    image: '/pho/3.JPG',
    message: 'Every sunset with you is magical 🌅',
    rotation: -2,
  },
  {
    id: 4,
    image: '/pho/4.jpg',
    message: 'Dancing through life with you ✨',
    rotation: 3,
  },
  {
    id: 5,
    image: '/pho/5.JPG',
    message: 'Your smile lights up my world 💫',
    rotation: -4,
  },
  {
    id: 6,
    image: '/pho/6.jpg',
    message: 'Forever grateful for you 🥰',
    rotation: 2,
  },
];

const PhotoMemories = () => {
  const [revealedPhoto, setRevealedPhoto] = useState<number | null>(null);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  const handlePressStart = useCallback((id: number) => {
    longPressTimer.current = setTimeout(() => {
      setRevealedPhoto(id);
    }, 500);
  }, []);

  const handlePressEnd = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
    setRevealedPhoto(null);
  }, []);

  return (
    <section className="min-h-screen py-20 px-6 bg-secondary/30 relative overflow-hidden">
      {/* Fairy lights effect */}
      <div className="absolute top-0 left-0 right-0 h-32 flex justify-around items-start pt-4 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-gold animate-pulse"
            style={{
              animationDelay: `${i * 0.2}s`,
              boxShadow: '0 0 10px hsl(40 80% 55% / 0.8)',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        <h2 className="font-script text-4xl md:text-5xl text-burgundy text-center mb-4 text-glow">
          Our Beautiful Memories
        </h2>
        <p className="text-center text-muted-foreground mb-16 font-elegant italic">
          Hold to reveal a secret message ❤️
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="relative flex flex-col items-center animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* String */}
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-gold-soft" />
              
              {/* Clip */}
              <div className="polaroid-clip z-10 -mb-2" />
              
              {/* Polaroid */}
              <div
                className="polaroid animate-swing cursor-pointer select-none touch-none"
                style={{ 
                  transform: `rotate(${photo.rotation}deg)`,
                  animationDelay: `${index * 0.3}s`,
                }}
                onMouseEnter={() => setRevealedPhoto(photo.id)}
                onMouseLeave={() => setRevealedPhoto(null)}
                onTouchStart={() => handlePressStart(photo.id)}
                onTouchEnd={handlePressEnd}
                onTouchCancel={handlePressEnd}
              >
                <div className="relative overflow-hidden rounded-sm">
                  <img
                    src={photo.image}
                    alt={`Memory ${photo.id}`}
                    className="w-full aspect-square object-cover"
                    draggable={false}
                  />
                  
                  {/* Message overlay */}
                  <div
                    className={`absolute inset-0 bg-burgundy/90 flex items-center justify-center p-4 transition-opacity duration-300 ${
                      revealedPhoto === photo.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <p className="font-script text-xl md:text-2xl text-cream text-center">
                      {photo.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoMemories;
