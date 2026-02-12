import { useState, useCallback } from 'react';
import { Heart, Lock } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
}

const LockScreen = ({ onUnlock }: LockScreenProps) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const validPasswords = ['rj', 'rushanth', 'jenifer', 'ruje', 'jeru', 'feb14','jeni','ruchu'];

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    if (validPasswords.includes(password.toLowerCase())) {
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 800);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  }, [password, onUnlock]);

  return (
    <div 
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center px-6 transition-opacity duration-700 gradient-lockscreen ${
        isUnlocking ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Glowing heart */}
      <div className="relative mb-10">
        <div className="absolute inset-0 gradient-glow scale-150" />
        <Heart 
          className="relative w-24 h-24 md:w-32 md:h-32 text-primary fill-primary animate-heartbeat" 
          strokeWidth={1}
        />
      </div>

      {/* Title */}
      <h1 className="font-script text-4xl md:text-6xl text-white text-glow mb-3 text-center">
        Private Valentine Gift
      </h1>
      <p className="font-script text-2xl md:text-3xl text-white mb-2">❤️</p>
      
      <p className="text-white/80 text-lg md:text-xl mb-10 font-elegant italic text-center">
        Enter the secret to unlock
      </p>

      {/* Password form */}
      <form onSubmit={handleSubmit} className="w-full max-w-xs">
        <div className={`relative ${error ? 'animate-shake' : ''}`}>
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Lock className="w-5 h-5 text-white/60" />
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Secret Code"
            className="w-full pl-12 pr-4 py-4 rounded-full bg-background/80 backdrop-blur-sm border-2 border-primary/30 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 text-center font-elegant text-lg placeholder:text-muted-foreground/60 transition-all duration-300"
            autoFocus
          />
          <p className="text-center text-white/70 text-sm mt-3 font-elegant italic">
            Hint: Secret Code, Hmmm.... Maybe, You or Me or Us
          </p>
        </div>

        <button
          type="submit"
          className="w-full mt-6 py-4 rounded-full bg-primary text-primary-foreground font-script text-xl hover:bg-rose-deep transition-all duration-300 animate-pulse-glow"
        >
          Unlock My Heart
        </button>
      </form>

      {/* Error message */}
      <div className={`mt-6 transition-all duration-300 ${error ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
        <p className="font-script text-xl text-white">
          Hmm… Try Again, My Love ❤️
        </p>
      </div>
    </div>
  );
};

export default LockScreen;
