import { useEffect, useState, useRef } from 'react';
import { Heart } from 'lucide-react';

const loveMessages = [
  "Our first text on July 21, 2023 - the beginning of our beautiful journey...",
  "Our first call on August 22, 2023 - hearing your voice made my heart skip a beat...",
  "Our first WhatsApp message on August 24, 2023 - a new chapter unfolding...",
  "We both fell in love on August 27, 2023 - the moment our hearts knew...",
  "Our first meeting on August 29, 2023 - seeing you in person was everything...",
  "Our first outing together on September 10, 2023 - creating memories that would last forever...",
  "Our first hand touch on September 29, 2023 - that electric moment when our hands met...",
  "Our first movie outing and kiss on hand on October 22, 2023 - a perfect day I'll never forget...",
  "Our first lip lock on February 22, 2024 - a moment of pure magic and connection...",
  "From the moment I met you, my heart knew something special was beginning...",
  "Every day with you feels like a beautiful dream I never want to wake up from.",
  "You are my favorite notification, my favorite hello, and my hardest goodbye.",
  "In your eyes, I found my home. In your heart, I found my love.",
  "Thank you for being my partner, my best friend, and my greatest love.",
];

const LoveStory = () => {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleMessages(prev => 
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    );

    const messages = sectionRef.current?.querySelectorAll('.love-message');
    messages?.forEach((msg) => observer.observe(msg));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="love-story" ref={sectionRef} className="min-h-screen py-20 px-6 gradient-romantic">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <Heart className="w-12 h-12 text-primary fill-primary mx-auto mb-4 animate-heartbeat" />
          <h2 className="font-script text-4xl md:text-5xl text-burgundy text-glow">
            Our Love Story
          </h2>
        </div>

        <div className="space-y-12">
          {loveMessages.map((message, index) => (
            <div
              key={index}
              data-index={index}
              className={`love-message relative pl-8 border-l-2 border-primary/30 transition-all duration-1000 ${
                visibleMessages.includes(index)
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-lg" />
              <p className="font-elegant text-xl md:text-2xl text-foreground/90 italic leading-relaxed">
                "{message}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveStory;
