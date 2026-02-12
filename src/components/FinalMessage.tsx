import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import './ShineEffect.css';

// Import the Google Font
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

// Floating hearts component
const FloatingHearts = () => {
  const hearts = Array(15).fill(0);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((_, i) => {
        const size = Math.random() * 20 + 10;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        const left = `${Math.random() * 100}%`;
        
        return (
          <motion.div
            key={i}
            className="absolute text-pink-700/80"
            initial={{ y: '100vh', opacity: 0 }}
            animate={{
              y: `-${Math.random() * 100}vh`,
              x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear',
              times: [0, 0.5, 1]
            }}
            style={{
              left,
              width: `${size}px`,
              height: `${size}px`,
            }}
          >
            <Heart className="w-full h-full fill-current" />
          </motion.div>
        );
      })}
    </div>
  );
};

// Premium flying hearts - appears on ring hover (deterministic from index)
const HEART_CONFIG = Array.from({ length: 12 }, (_, i) => ({
  size: 14 + (i % 5) * 3,
  angle: (i / 12) * 360 + i * 8,
  radius: 90 + (i % 4) * 25,
  duration: 2.2 + (i % 3) * 0.4,
  delay: i * 0.07,
  xDrift: (i % 3 - 1) * 12,
  yDrift: (i % 2) * 10 - 5,
}));

const PremiumFlyingHearts = ({ visible }: { visible: boolean }) => {
  if (!visible) return null;
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center" aria-hidden>
      {HEART_CONFIG.map((cfg, i) => {
        const x = Math.cos((cfg.angle * Math.PI) / 180) * cfg.radius;
        const y = Math.sin((cfg.angle * Math.PI) / 180) * cfg.radius;
        return (
          <motion.div
            key={i}
            className="absolute text-pink-400/90"
            style={{
              left: '50%',
              top: '50%',
              marginLeft: x,
              marginTop: y,
              width: `${cfg.size}px`,
              height: `${cfg.size}px`,
              filter: 'drop-shadow(0 0 6px rgba(236, 72, 153, 0.5))',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.9, 0.9, 0],
              scale: [0, 1, 1, 0.5],
              y: [0, -12, -28],
              x: [0, cfg.xDrift, cfg.xDrift * 1.5],
            }}
            transition={{
              duration: cfg.duration,
              delay: cfg.delay,
              repeat: Infinity,
              repeatDelay: 0.5,
              ease: 'easeOut',
            }}
          >
            <Heart className="w-full h-full fill-current" />
          </motion.div>
        );
      })}
    </div>
  );
};

// Animated text component
const AnimatedText = ({ text, className = "" }) => {
  const words = text.split(" ");
  
  return (
    <div className="flex flex-wrap justify-center">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: i * 0.05,
          }}
          viewport={{ once: true, margin: "-50px" }}
          className={`inline-block mr-2 ${className}`}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const FinalMessage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [showClickMe, setShowClickMe] = useState(false);

  const handleHeartClick = () => {
    setIsClicked(!isClicked);
    setShowClickMe(false);
  };

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden transition-all duration-500"
    >
      {/* Full page overlay that appears on ring hover */}
      <motion.div 
        className={`fixed inset-0 bg-black/25 backdrop-blur-md z-10 pointer-events-none transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 1 : 0 }}
      />
      {/* Background elements */}
      <div className="absolute inset-0 gradient-lockscreen" />
      <FloatingHearts />
      
      <div className="relative z-10 text-center max-w-2xl w-full">
        {/* Animated heart with glow */}
        <motion.div 
          className="relative mb-12 md:mb-16"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={isInView ? { 
            scale: 1, 
            opacity: 1,
            rotate: [0, 10, -10, 0],
          } : {}}
          transition={{
            scale: { duration: 0.8, type: 'spring', bounce: 0.5 },
            opacity: { duration: 0.8 },
            rotate: { 
              delay: 0.5, 
              duration: 1.5, 
              type: 'spring',
              stiffness: 200
            }
          }}
        >
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <div className="w-64 h-64 rounded-full bg-pink-500/30" />
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative cursor-pointer"
            onClick={handleHeartClick}
          >
            <motion.svg 
              className="w-32 h-32 md:w-40 md:h-40 text-pink-500 fill-pink-500/80 mx-auto"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(236, 72, 153, 0.8))',
              }}
              viewBox="0 0 24 24"
              animate={isClicked ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </motion.svg>
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
                ease: 'easeOut'
              }}
            >
              <div className="w-40 h-40 rounded-full bg-pink-300/30" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Message content */}
        <div className="space-y-8 relative">
          {/* Title */}
          <motion.div 
            className="font-script text-5xl md:text-7xl text-pink-800 leading-tight mb-6 min-h-[200px] flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {!isClicked ? (
              <AnimatedText text="You Are My Forever Valentine" className="text-pink-800 drop-shadow-md" />
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <AnimatedText text="I Love You My Princess Jeni maa" className="text-pink-800 drop-shadow-md" />
              </motion.div>
            )}
          </motion.div>
          
          {isInView && showClickMe && (
            <motion.div 
              className="text-pink-700 text-lg mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              Click me
              <motion.div 
                className="w-8 h-8 mx-auto mt-2"
                animate={{ y: [0, 5, 0] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
              >
                <svg 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  className="w-full h-full text-pink-700"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </motion.div>
            </motion.div>
          )}
          
          {/* Main message */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <motion.p 
              className="font-elegant text-xl md:text-2xl text-pink-800 leading-relaxed drop-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Every moment with you is a gift I treasure. You make my heart skip a beat, 
              my days brighter, and my life complete. I love you more than words could ever say.
            </motion.p>
            
            <motion.p 
              className="font-elegant text-xl text-pink-800 italic drop-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
            >
              Thank you for being my person. Today and always.
            </motion.p>
          </motion.div>

          {/* Ring Image with Wedding Photos - hover to pop out */}
          <motion.div 
            className="mt-12 mb-16 flex justify-center items-center relative z-20 w-full max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <div className="relative inline-block">
              {/* Wedding photos - fall out from center, symmetrically aligned */}
              <div className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 w-36 h-44 md:w-44 md:h-56 pointer-events-none">
                <motion.div
                  className="absolute left-0 top-0 w-full h-full origin-center"
                  style={{ transformOrigin: 'center center' }}
                  animate={{
                    x: isHovering ? -185 : 0,
                    rotate: isHovering ? -10 : 0,
                    opacity: isHovering ? 1 : 0,
                    scale: isHovering ? 1 : 0.3,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 22,
                    mass: 0.8,
                  }}
                >
                  <div className="w-full h-full bg-white p-1.5 rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.15),0_1px_3px_rgba(0,0,0,0.08)]">
                    <div className="w-full h-full overflow-hidden rounded-sm">
                      <img src="/wed.jpg" alt="Wedding" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  className="absolute left-0 top-0 w-full h-full origin-center"
                  style={{ transformOrigin: 'center center' }}
                  animate={{
                    x: isHovering ? 185 : 0,
                    rotate: isHovering ? 10 : 0,
                    opacity: isHovering ? 1 : 0,
                    scale: isHovering ? 1 : 0.3,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 22,
                    mass: 0.8,
                  }}
                >
                  <div className="w-full h-full bg-white p-1.5 rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.15),0_1px_3px_rgba(0,0,0,0.08)]">
                    <div className="w-full h-full overflow-hidden rounded-sm">
                      <picture>
                        <source srcSet="/wed.avif" type="image/avif" />
                        <img src="/wed.jpg" alt="Wedding" className="w-full h-full object-cover" />
                      </picture>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Center ring */}
              <motion.div 
                className={`relative z-10 group w-64 h-64 rounded-full overflow-hidden cursor-pointer transition-shadow duration-300 ${isHovering ? 'ring-2 ring-pink-400/40' : ''}`}
              whileHover={{ 
                scale: 1.1,
                transition: { 
                  type: 'spring', 
                  stiffness: 200,
                  damping: 10
                }
              }}
              initial={false}
              animate={{
                boxShadow: isHovering 
                  ? '0 0 40px rgba(236, 72, 153, 0.6)'
                  : '0 0 0px rgba(236, 72, 153, 0)'
              }}
              transition={{ duration: 0.5 }}
            >
              {/* Ring Image with Shine Effect */}
              <div className="relative w-full h-full overflow-hidden rounded-full">
                <motion.div 
                  className="shine"
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{
                    x: '200%',
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: 'loop',
                    ease: 'easeInOut',
                    delay: 1
                  }}
                />
                <motion.img 
                  src="/Eheringe.png" 
                  alt="Wedding Rings" 
                  className="w-full h-full object-cover relative z-10"
                  initial={{ scale: 1 }}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5,
                    transition: { duration: 0.5 }
                  }}
                />
              </div>
              
              {/* Overlay - text appears on hover, clipped to circle */}
              <motion.div 
                className="absolute inset-0 flex flex-col items-center justify-center rounded-full overflow-hidden z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: isHovering ? 1 : 0,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <motion.div
                  className="absolute inset-0 flex items-center justify-center rounded-full p-5 md:p-6 bg-gradient-to-br from-pink-950/95 to-pink-900/90 backdrop-blur-md ring-2 ring-pink-300/40 shadow-inner"
                  style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1), 0 0 20px rgba(236, 72, 153, 0.2)' }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ 
                    y: isHovering ? 0 : 20, 
                    opacity: isHovering ? 1 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <motion.p 
                    className="font-elegant text-gold-shine text-center text-sm md:text-base leading-tight tracking-wide"
                    animate={{ 
                      opacity: isHovering ? 1 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    This is the last Valentine's Day as the Unmarried Couple,
                    <br />
                    <span className="font-bold">
                      Next Year We are Husband & Wife...! :-)
                    </span>
                  </motion.p>
                </motion.div>
              </motion.div>
              
              {/* Shine Effect - visible only on circle hover */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent pointer-events-none"
                animate={{ opacity: isHovering ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
            </div>

            {/* Premium flying hearts on hover */}
            <PremiumFlyingHearts visible={isHovering} />
          </motion.div>

          {/* Signature */}
          <motion.div
            className="mt-12 pt-8 border-t border-pink-200/20"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.div 
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="font-script text-3xl md:text-4xl text-pink-800 mb-1 drop-shadow">
                Forever Yours,
              </p>
              <div className="flex items-center justify-center space-x-2 drop-shadow-md">
                <Sparkles className="w-5 h-5 text-pink-600 animate-pulse drop-shadow" />
                <p className="font-script text-4xl md:text-5xl text-pink-800">
                  <span className="text-pink-800 drop-shadow-md">Mr. Cringe</span>
                </p>
                <Sparkles className="w-5 h-5 text-pink-600 animate-pulse drop-shadow" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FinalMessage;
