import { useState } from 'react';
import { Gift } from 'lucide-react';

interface GiftBoxProps {
  onOpen: () => void;
}

const GiftBox = ({ onOpen }: GiftBoxProps) => {
  const [isOpening, setIsOpening] = useState(false);
  const [showLight, setShowLight] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    
    setIsOpening(true);
    setShowLight(true);
    
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center justify-center gradient-romantic px-6">
      <p className="font-script text-2xl md:text-3xl text-burgundy mb-8 text-center animate-fade-in-up">
        Tap to open your gift…
      </p>
      
      <div 
        className="relative cursor-pointer group"
        onClick={handleClick}
      >
        {/* Light burst effect */}
        {showLight && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-96 h-96 rounded-full bg-gold/30 animate-light-burst" />
            <div className="absolute w-64 h-64 rounded-full bg-primary/40 animate-light-burst" style={{ animationDelay: '0.1s' }} />
          </div>
        )}

        {/* Gift box */}
        <div 
          className={`relative transition-all duration-300 ${
            isOpening ? 'scale-110' : 'group-hover:scale-105'
          }`}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-primary/30 blur-2xl scale-125 animate-pulse-glow" />
          
          {/* Box */}
          <div className={`relative ${isOpening ? '' : 'animate-float'}`}>
            {/* Lid */}
            <div 
              className={`relative z-10 w-40 h-12 md:w-52 md:h-14 bg-gradient-to-b from-rose-deep to-primary rounded-t-2xl flex items-center justify-center ${
                isOpening ? 'animate-gift-open' : ''
              }`}
            >
              {/* Ribbon top */}
              <div className="absolute w-8 h-8 md:w-10 md:h-10 bg-gold rounded-full flex items-center justify-center shadow-lg">
                <div className="w-4 h-4 md:w-5 md:h-5 bg-gold-soft rounded-full" />
              </div>
            </div>
            
            {/* Body */}
            <div className="relative w-40 h-32 md:w-52 md:h-40 bg-gradient-to-b from-primary to-rose-deep rounded-b-2xl overflow-hidden">
              {/* Vertical ribbon */}
              <div className="absolute left-1/2 -translate-x-1/2 w-6 md:w-8 h-full bg-gold/80" />
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-shimmer opacity-50" />
              
              {/* Gift icon inside */}
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                isOpening ? 'opacity-100' : 'opacity-0'
              }`}>
                <Gift className="w-16 h-16 text-gold" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="font-elegant text-muted-foreground mt-10 text-center italic animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        ❤️ Made with love, just for you ❤️
      </p>
    </div>
  );
};

export default GiftBox;
