import { useState, useEffect } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
}

const introTexts = [
  "Hi Princess…!",
  "Today, February 14th, 2026",
  "This is special day for both of us",
  "So",
  "I bring a small gift for you…",
];

const CinematicIntro = ({ onComplete }: CinematicIntroProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const handleClick = () => {
    if (currentIndex < introTexts.length - 1) {
      // Move to next text
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setIsVisible(true);
      }, 100);
    } else if (currentIndex === introTexts.length - 1) {
      // Complete the intro if on last text
      setIsExiting(true);
      setTimeout(onComplete, 700);
    }
  };

  useEffect(() => {
    if (currentIndex >= introTexts.length) {
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 700);
      }, 300);
      return;
    }

    // Show text for 2.5 seconds, then fade out
    const showTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    // After fade out, move to next text
    const nextTimer = setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setIsVisible(true);
    }, 3200);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(nextTimer);
    };
  }, [currentIndex, onComplete]);

  if (currentIndex >= introTexts.length) {
    return (
      <div 
        className={`fixed inset-0 z-30 flex items-center justify-center gradient-romantic transition-opacity duration-700 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      />
    );
  }

  return (
    <div 
      className="fixed inset-0 z-30 flex items-center justify-center gradient-romantic px-6 cursor-pointer"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
    >
      <div 
        className={`text-center transition-all duration-700 ease-out ${
          isVisible 
            ? 'opacity-100 transform translate-y-0 scale-100' 
            : 'opacity-0 transform translate-y-4 scale-95'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-script text-4xl md:text-6xl lg:text-7xl text-burgundy text-glow leading-relaxed">
          {introTexts[currentIndex]}
        </h2>
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3">
        {introTexts.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentIndex 
                ? 'bg-primary scale-125' 
                : i < currentIndex 
                  ? 'bg-primary/50' 
                  : 'bg-primary/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CinematicIntro;
