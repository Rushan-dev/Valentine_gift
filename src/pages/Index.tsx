import { useState } from 'react';
import FallingHearts from '@/components/FallingHearts';
import LockScreen from '@/components/LockScreen';
import CinematicIntro from '@/components/CinematicIntro';
import GiftBox from '@/components/GiftBox';
import MainContent from '@/components/MainContent';

type Stage = 'locked' | 'intro' | 'gift' | 'main';

const Index = () => {
  const [stage, setStage] = useState<Stage>('locked');

  return (
    <div className="min-h-screen overflow-x-hidden">
      <FallingHearts />
      
      {stage === 'locked' && (
        <LockScreen onUnlock={() => setStage('intro')} />
      )}
      
      {stage === 'intro' && (
        <CinematicIntro onComplete={() => setStage('gift')} />
      )}
      
      {stage === 'gift' && (
        <GiftBox onOpen={() => setStage('main')} />
      )}
      
      {stage === 'main' && (
        <MainContent />
      )}
    </div>
  );
};

export default Index;
