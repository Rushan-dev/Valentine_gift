import LoveStory from './LoveStory';
import PhotoMemories from './PhotoMemories';
import PhotoGallery from './PhotoGallery';
import FinalMessage from './FinalMessage';
import MusicPlayer from './MusicPlayer';
import { Heart } from 'lucide-react';
import { useState } from 'react';

type HeartParticle = {
  id: number;
  x: number;
  y: number;
  delayMs: number;
  scale: number;
  rotateDeg: number;
};

const MainContent = () => {
  const [heartBurst, setHeartBurst] = useState<HeartParticle[]>([]);

  const triggerHeartBurst = () => {
    const count = 14;
    const particles: HeartParticle[] = Array.from({ length: count }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 46 + Math.random() * 56;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      return {
        id: Date.now() + i,
        x,
        y,
        delayMs: Math.floor(Math.random() * 140),
        scale: 0.85 + Math.random() * 0.65,
        rotateDeg: Math.floor(-25 + Math.random() * 50),
      };
    });

    setHeartBurst(particles);
    window.setTimeout(() => setHeartBurst([]), 1000);
  };

  return (
    <main className="animate-fade-in-up">
      <MusicPlayer />
      <section className="min-h-screen px-6 gradient-romantic relative overflow-hidden flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-rose-soft/30 blur-3xl" />
          <div className="absolute top-24 right-12 w-16 h-16 opacity-30 animate-float">
            <img src="/heart-gradient.png" alt="Floating heart" className="w-full h-full object-contain" />
          </div>
          <div className="absolute bottom-28 left-14 w-14 h-14 opacity-25 animate-float" style={{ animationDelay: '0.8s' }}>
            <img src="/heart-pink.png" alt="Floating heart" className="w-full h-full object-contain" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto w-full">
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-primary/20 bg-card/60 backdrop-blur-md shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <div className="absolute inset-0 gradient-romantic opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-gold/20" />
            </div>

            <div className="relative px-8 py-16 md:px-14 md:py-20 text-center">
              <div className="mx-auto mb-8 w-20 h-20 rounded-3xl bg-primary/15 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Heart className="w-10 h-10 text-primary fill-primary" strokeWidth={1} />
              </div>

              <h1 className="font-script text-5xl md:text-7xl text-burgundy text-glow leading-tight">
                Happy Valentine&apos;s Day
              </h1>
              <p className="mt-6 max-w-2xl mx-auto font-elegant text-lg md:text-2xl text-foreground/80 italic leading-relaxed">
                A little love letter in pixels — made just for you.
              </p>

              <div className="mt-12 flex justify-center">
                <div className="relative inline-flex items-center justify-center">
                  {heartBurst.length > 0 && (
                    <div className="pointer-events-none absolute inset-0 -z-0">
                      {heartBurst.map((p) => (
                        <span
                          key={p.id}
                          className="heart-burst"
                          style={{
                            ['--x' as any]: `${p.x}px`,
                            ['--y' as any]: `${p.y}px`,
                            ['--rot' as any]: `${p.rotateDeg}deg`,
                            ['--scale' as any]: `${p.scale}`,
                            ['--delay' as any]: `${p.delayMs}ms`,
                          }}
                        >
                          ❤
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    className="relative z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-10 py-4 font-script text-3xl shadow-lg transition-all duration-300 hover:bg-rose-deep hover:shadow-2xl hover:scale-[1.02]"
                    onClick={() => {
                      triggerHeartBurst();
                      window.setTimeout(
                        () => document.getElementById('love-story')?.scrollIntoView({ behavior: 'smooth' }),
                        320
                      );
                    }}
                  >
                    Let&apos;s Go
                  </button>
                </div>
              </div>

              <div className="mt-10 text-burgundy/70 font-elegant italic">
                Scroll down for surprises ↓
              </div>
            </div>
          </div>
        </div>
      </section>
      <LoveStory />
      <PhotoMemories />
      <PhotoGallery />
      <FinalMessage />
    </main>
  );
};

export default MainContent;
