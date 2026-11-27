import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FloatingDecor } from './components/FloatingDecor';
import { MusicToggle } from './components/MusicToggle';
import { WelcomeHero } from './components/WelcomeHero';
import { CuteCoupleWorld } from './components/CuteCoupleWorld';
import { SpidermanCorner } from './components/SpidermanCorner';
import { FavouriteReasons } from './components/FavouriteReasons';
import { MemoryScrapbook } from './components/MemoryScrapbook';
import { SecretLoveLetter } from './components/SecretLoveLetter';
import { HugKissMachine } from './components/HugKissMachine';
import { SecretSurprise } from './components/SecretSurprise';
import { BirthdayCake } from './components/BirthdayCake';
import { FinalLoveMessage } from './components/FinalLoveMessage';
import { musicPlayer } from './utils/musicPlayer';

const HEART_EMOJIS = ['❤️', '💖', '💗', '💕', '💘', '🥰'];
const PASTEL_COLORS = ['#ff8fab', '#ffb3c6', '#b8b5ff', '#ffd166', '#ff4d6d', '#c8b6ff'];

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicUserMuted, setMusicUserMuted] = useState(false);
  const [bursts, setBursts] = useState([]);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    return () => {
      musicPlayer.stop();
      timeoutsRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const addBursts = useCallback((items, lifetime = 2600) => {
    setBursts((prev) => [...prev.slice(-70), ...items]);
    const ids = new Set(items.map((i) => i.id));
    const timer = setTimeout(() => {
      setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
    }, lifetime);
    timeoutsRef.current.push(timer);
  }, []);

  const triggerHearts = useCallback(
    (count = 8) => {
      const batch = Array.from({ length: count }, (_, idx) => ({
        id: `h-${Date.now()}-${Math.random()}-${idx}`,
        type: 'heart',
        left: 6 + Math.random() * 88,
        top: 55 + Math.random() * 35,
        size: `${1.2 + Math.random() * 1.3}rem`,
        delay: Math.random() * 0.35,
        emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      }));
      addBursts(batch, 2600);
    },
    [addBursts]
  );

  const triggerKisses = useCallback(
    (count = 10) => {
      const batch = Array.from({ length: count }, (_, idx) => ({
        id: `k-${Date.now()}-${Math.random()}-${idx}`,
        type: 'kiss',
        left: 8 + Math.random() * 84,
        top: 15 + Math.random() * 70,
        rot: -28 + Math.random() * 56,
        emoji: idx % 4 === 0 ? '💖' : '💋',
      }));
      addBursts(batch, 2100);
    },
    [addBursts]
  );

  const triggerCakeCelebration = useCallback(() => {
    const confetti = Array.from({ length: 42 }, (_, idx) => ({
      id: `c-${Date.now()}-${idx}`,
      type: 'confetti',
      left: 35 + Math.random() * 30,
      top: 45 + Math.random() * 15,
      dx: (Math.random() - 0.5) * 420,
      dy: -160 - Math.random() * 240,
      rot: Math.random() * 540,
      color: PASTEL_COLORS[idx % PASTEL_COLORS.length],
    }));

    const balloons = Array.from({ length: 12 }, (_, idx) => ({
      id: `b-${Date.now()}-${idx}`,
      type: 'balloon',
      left: 6 + idx * 7.8 + Math.random() * 3,
      delay: Math.random() * 0.6,
      color: PASTEL_COLORS[idx % PASTEL_COLORS.length],
    }));

    addBursts(confetti, 2700);
    addBursts(balloons, 4200);
    triggerHearts(14);
  }, [addBursts, triggerHearts]);

  const triggerOneLastKiss = useCallback(() => {
    triggerKisses(24);
    triggerHearts(28);
  }, [triggerKisses, triggerHearts]);

  const handleToggleMusic = () => {
    const nowPlaying = musicPlayer.toggle();
    setMusicPlaying(nowPlaying);
    setMusicUserMuted(!nowPlaying);
  };

  const handleOpenSurprise = () => {
    setOpened(true);
    triggerHearts(14);
    if (!musicPlaying && !musicUserMuted) {
      const started = musicPlayer.start();
      setMusicPlaying(started);
    }
    const target = document.getElementById('cute-world');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="scrapbook-app">
      <FloatingDecor bursts={bursts} />
      <MusicToggle isPlaying={musicPlaying} onToggle={handleToggleMusic} />

      <main>
        <WelcomeHero opened={opened} onOpenSurprise={handleOpenSurprise} />

        <CuteCoupleWorld
          onTriggerHearts={triggerHearts}
          onTriggerKisses={triggerKisses}
        />

        <SpidermanCorner onTriggerHearts={triggerHearts} />

        <FavouriteReasons onTriggerHearts={triggerHearts} />

        <MemoryScrapbook />

        <SecretLoveLetter onTriggerHearts={triggerHearts} />

        <HugKissMachine
          onTriggerHearts={triggerHearts}
          onTriggerKisses={triggerKisses}
        />

        <BirthdayCake onCelebrateCake={triggerCakeCelebration} />

        <FinalLoveMessage onOneLastKiss={triggerOneLastKiss} />
      </main>

      {/* Hidden Easter Egg Heart + Secret Popup */}
      <SecretSurprise
        onTriggerHearts={triggerHearts}
        onTriggerKisses={triggerKisses}
      />
    </div>
  );
}
