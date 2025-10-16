import React, { useMemo } from 'react';

const Starfield: React.FC = () => {
  const stars = useMemo(() =>
    new Array(200).fill(0).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.6 + 0.2,
    })), []);
  return (
    <div className="absolute inset-0">
      {stars.map(s => (
        <div key={s.id}
          className="absolute rounded-full bg-white/80 animate-pulse"
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size, opacity: s.opacity, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
};

const CodeGrid: React.FC = () => {
  return (
    <div className="absolute inset-0 opacity-[0.06]">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,0.12)_25%,rgba(255,255,255,0.12)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.12)_75%,rgba(255,255,255,0.12)_76%,transparent_77%)] bg-[length:100%_32px]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.12)_25%,rgba(255,255,255,0.12)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.12)_75%,rgba(255,255,255,0.12)_76%,transparent_77%)] bg-[length:32px_100%]" />
    </div>
  );
};

const BackgroundFX: React.FC = () => {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-primary-500/40 via-fuchsia-500/30 to-cyan-400/30 blur-3xl opacity-60 animate-float" />
      <div className="absolute -bottom-40 -left-40 h-[700px] w-[700px] rounded-full bg-gradient-to-tr from-emerald-400/20 via-primary-500/30 to-purple-500/30 blur-3xl opacity-60 animate-float" style={{ animationDelay: '1s' }} />

      {/* Stars and subtle code grid */}
      <Starfield />
      <CodeGrid />

      {/* Soft vignettes */}
      <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_20%_20%,rgba(99,102,241,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(800px_400px_at_80%_70%,rgba(168,85,247,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.06),transparent_30%)]" />
    </div>
  );
};

export default BackgroundFX;


