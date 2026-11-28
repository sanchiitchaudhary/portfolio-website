import React, { useState, useEffect, useRef } from 'react';

export default function AudioDock() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);

  const toggleAudio = () => {
    if (!isPlaying) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // Ambient chord generator (soft subtle ambient tone)
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.04, ctx.currentTime);
        masterGain.connect(ctx.destination);

        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(220, ctx.currentTime); // A3

        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(277.18, ctx.currentTime); // C#4

        osc1.connect(masterGain);
        osc2.connect(masterGain);

        osc1.start();
        osc2.start();

        osc1Ref.current = osc1;
        osc2Ref.current = osc2;

        setIsPlaying(true);
      } catch (e) {
        console.error("Audio playback not allowed:", e);
      }
    } else {
      if (osc1Ref.current) osc1Ref.current.stop();
      if (osc2Ref.current) osc2Ref.current.stop();
      if (audioCtxRef.current) audioCtxRef.current.close();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (osc1Ref.current) osc1Ref.current.stop();
      if (osc2Ref.current) osc2Ref.current.stop();
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden md:block">
      <button
        type="button"
        onClick={toggleAudio}
        className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-all duration-300 ${
          isPlaying
            ? 'bg-[#121c15] text-[#34d399] border-[#10b981] glow-emerald'
            : 'bg-[#0d130f]/80 text-[#9ca3af] border-[#1f2e24] hover:border-[#2d4535] hover:text-[#ecfdf5]'
        }`}
        title="Ambient background sound synthesis"
      >
        <span className={`equalizer-icon ${isPlaying ? 'playing' : 'stopped'}`} aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span>{isPlaying ? 'Music playing' : 'Music ready'}</span>
      </button>
    </div>
  );
}
