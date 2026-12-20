import { useCallback, useState } from 'react';
import { BurstEvent, SnowCanvas } from './components/SnowCanvas';
import { SceneLock } from './components/SceneLock';
import { SceneIceBreak } from './components/SceneIceBreak';
import { SceneGreeting } from './components/SceneGreeting';
import { SceneWishes } from './components/SceneWishes';
import { SceneGift } from './components/SceneGift';
import { SceneFinale } from './components/SceneFinale';

type SceneId = 'lock' | 'ice' | 'greeting' | 'wishes' | 'gift' | 'finale';

export default function App() {
  const [scene, setScene] = useState<SceneId>('lock');
  const [transitioning, setTransitioning] = useState(false);
  const [snowIntensity, setSnowIntensity] = useState<'soft' | 'normal' | 'rush'>('normal');
  const [heartConstellation, setHeartConstellation] = useState(false);
  const [burst, setBurst] = useState<BurstEvent | null>(null);

  const triggerBurst = useCallback(
    (x: number, y: number, count = 38, color = '#A7E8F5') => {
      setBurst({ x, y, count, color, id: Date.now() + Math.random() });
    },
    []
  );

  const goToScene = useCallback((target: SceneId) => {
    setTransitioning(true);
    window.setTimeout(() => {
      if (target !== 'gift') {
        setHeartConstellation(false);
      }
      setScene(target);
      setTransitioning(false);
    }, 380);
  }, []);

  const handleUnlock = useCallback(() => goToScene('ice'), [goToScene]);
  const handleIceDone = useCallback(() => goToScene('greeting'), [goToScene]);
  const handleGreetingDone = useCallback(() => goToScene('wishes'), [goToScene]);
  const handleWishesDone = useCallback(() => goToScene('gift'), [goToScene]);
  const handleGiftDone = useCallback(() => goToScene('finale'), [goToScene]);
  const handleRushSnow = useCallback(
    (rush: boolean) => setSnowIntensity(rush ? 'rush' : 'normal'),
    []
  );

  return (
    <main className="relative h-dvh w-screen overflow-hidden bg-[#071525] text-[#F4FCFF]">
      <SnowCanvas
        intensity={snowIntensity}
        constellation={heartConstellation ? 'heart' : 'none'}
        burst={burst}
      />

      <div
        className={`h-full w-full transition-opacity duration-500 ${
          transitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {scene === 'lock' && <SceneLock onUnlock={handleUnlock} />}

        {scene === 'ice' && (
          <SceneIceBreak
            onShatterComplete={handleIceDone}
            onBurst={triggerBurst}
            onRushSnow={handleRushSnow}
          />
        )}

        {scene === 'greeting' && (
          <SceneGreeting onNext={handleGreetingDone} />
        )}

        {scene === 'wishes' && (
          <SceneWishes onComplete={handleWishesDone} />
        )}

        {scene === 'gift' && (
          <SceneGift
            onNext={handleGiftDone}
            onBurst={triggerBurst}
            onHeartConstellation={setHeartConstellation}
          />
        )}

        {scene === 'finale' && <SceneFinale />}
      </div>
    </main>
  );
}
