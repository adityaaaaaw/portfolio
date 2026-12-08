// Bespoke 3D Pixel-Art & Isometric Game SVG Illustrations

export function GithubIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function CharacterAvatar({ variant = 'knight', size = 110 }) {
  const palettes = {
    knight: {
      helmet: '#FF7B38',
      visor: '#FFD166',
      armor: '#3B9AE1',
      cape: '#D9531E',
      skin: '#FFDAB9',
      item: '#FFF8E7',
    },
    mage: {
      helmet: '#3B9AE1',
      visor: '#FFD166',
      armor: '#8E7CFF',
      cape: '#1F2A44',
      skin: '#FFE4C4',
      item: '#6EC6FF',
    },
    ranger: {
      helmet: '#52C478',
      visor: '#8CE08A',
      armor: '#2B8A57',
      cape: '#FF9F1C',
      skin: '#F5CBA7',
      item: '#FFD166',
    },
    alchemist: {
      helmet: '#8E7CFF',
      visor: '#FF7B38',
      armor: '#FF5E7E',
      cape: '#141B2D',
      skin: '#FAD7A0',
      item: '#8CE08A',
    },
  };

  const p = palettes[variant] || palettes.knight;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ground Shadow */}
      <ellipse cx="32" cy="58" rx="18" ry="4" fill="#141B2D" fillOpacity="0.22" />

      {/* Cape / Backpack */}
      <rect x="14" y="30" width="36" height="18" rx="4" fill={p.cape} stroke="#141B2D" strokeWidth="2.5" />

      {/* Legs */}
      <rect x="21" y="46" width="8" height="10" rx="2" fill="#1F2A44" stroke="#141B2D" strokeWidth="2.5" />
      <rect x="35" y="46" width="8" height="10" rx="2" fill="#1F2A44" stroke="#141B2D" strokeWidth="2.5" />

      {/* Body / Torso */}
      <rect x="18" y="29" width="28" height="19" rx="5" fill={p.armor} stroke="#141B2D" strokeWidth="2.5" />
      <rect x="27" y="33" width="10" height="8" rx="2" fill={p.visor} stroke="#141B2D" strokeWidth="2" />

      {/* Head */}
      <rect x="17" y="12" width="30" height="21" rx="6" fill={p.skin} stroke="#141B2D" strokeWidth="2.5" />

      {/* Helmet / Hat / Hood */}
      {variant === 'mage' ? (
        <>
          <path d="M12 18L32 3L52 18H12Z" fill={p.helmet} stroke="#141B2D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="15" width="36" height="5" rx="2.5" fill={p.visor} stroke="#141B2D" strokeWidth="2" />
        </>
      ) : variant === 'knight' ? (
        <>
          <rect x="15" y="8" width="34" height="11" rx="4" fill={p.helmet} stroke="#141B2D" strokeWidth="2.5" />
          <rect x="28" y="3" width="8" height="7" rx="2" fill={p.visor} stroke="#141B2D" strokeWidth="2" />
        </>
      ) : variant === 'ranger' ? (
        <>
          <rect x="15" y="9" width="34" height="9" rx="4" fill={p.helmet} stroke="#141B2D" strokeWidth="2.5" />
          <rect x="19" y="16" width="26" height="6" rx="2" fill={p.visor} stroke="#141B2D" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="16" y="7" width="32" height="10" rx="5" fill={p.helmet} stroke="#141B2D" strokeWidth="2.5" />
          <circle cx="24" cy="12" r="4" fill={p.visor} stroke="#141B2D" strokeWidth="2" />
          <circle cx="40" cy="12" r="4" fill={p.visor} stroke="#141B2D" strokeWidth="2" />
        </>
      )}

      {/* Eyes */}
      <rect x="23" y="22" width="4" height="5" rx="1.5" fill="#141B2D" />
      <rect x="37" y="22" width="4" height="5" rx="1.5" fill="#141B2D" />
      <rect x="24" y="23" width="1.5" height="1.5" fill="#FFF8E7" />
      <rect x="38" y="23" width="1.5" height="1.5" fill="#FFF8E7" />

      {/* Cheeks */}
      <rect x="19" y="26" width="4" height="2.5" rx="1" fill="#FF8FA3" fillOpacity="0.7" />
      <rect x="41" y="26" width="4" height="2.5" rx="1" fill="#FF8FA3" fillOpacity="0.7" />

      {/* Held Item */}
      <rect x="47" y="28" width="9" height="9" rx="3" fill={p.item} stroke="#141B2D" strokeWidth="2.5" />
      <circle cx="51.5" cy="32.5" r="2" fill="#141B2D" />
    </svg>
  );
}

export function FloatingIsland({ width = 180, variant = 'green' }) {
  const topColor = variant === 'orange' ? '#FFA62B' : '#8CE08A';
  const sideGrass = variant === 'orange' ? '#FF7B38' : '#52C478';

  return (
    <svg
      width={width}
      viewBox="0 0 200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Bottom Rock */}
      <path
        d="M36 74L100 140L164 74H36Z"
        fill="#A47148"
        stroke="#141B2D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M100 140L164 74H100V140Z" fill="#825634" stroke="#141B2D" strokeWidth="4" strokeLinejoin="round" />

      {/* Grass Rim */}
      <rect x="22" y="54" width="156" height="24" rx="10" fill={sideGrass} stroke="#141B2D" strokeWidth="4" />
      <rect x="22" y="44" width="156" height="20" rx="10" fill={topColor} stroke="#141B2D" strokeWidth="4" />

      {/* Pixel Tree */}
      <rect x="54" y="26" width="12" height="22" fill="#825634" stroke="#141B2D" strokeWidth="3" />
      <rect x="38" y="6" width="44" height="26" rx="8" fill="#52C478" stroke="#141B2D" strokeWidth="3.5" />
      <rect x="46" y="0" width="28" height="14" rx="6" fill="#8CE08A" stroke="#141B2D" strokeWidth="3" />

      {/* Gem / Crystal */}
      <polygon
        points="138,18 152,32 138,46 124,32"
        fill="#FFD166"
        stroke="#141B2D"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectLevelPreview({ variant = 'questboard' }) {
  if (variant === 'questboard') {
    return (
      <svg viewBox="0 0 400 220" className="level-preview-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#6EC6FF" />
        <rect y="156" width="400" height="64" fill="#52C478" />
        <rect y="148" width="400" height="16" fill="#8CE08A" />
        {/* Floating UI Board */}
        <rect x="38" y="26" width="324" height="136" rx="14" fill="#FFF8E7" stroke="#141B2D" strokeWidth="4" />
        <rect x="56" y="44" width="110" height="16" rx="6" fill="#FF7B38" stroke="#141B2D" strokeWidth="3" />
        <rect x="288" y="44" width="56" height="16" rx="6" fill="#FFD166" stroke="#141B2D" strokeWidth="3" />
        {/* Kanban Quest Cards */}
        <rect x="56" y="74" width="88" height="68" rx="8" fill="#B8E6FE" stroke="#141B2D" strokeWidth="3" />
        <rect x="156" y="74" width="88" height="68" rx="8" fill="#DCFCE7" stroke="#141B2D" strokeWidth="3" />
        <rect x="256" y="74" width="88" height="68" rx="8" fill="#FFE8D6" stroke="#141B2D" strokeWidth="3" />
        <rect x="66" y="86" width="60" height="8" rx="3" fill="#141B2D" />
        <rect x="166" y="86" width="60" height="8" rx="3" fill="#141B2D" />
        <rect x="266" y="86" width="60" height="8" rx="3" fill="#141B2D" />
        <circle cx="76" cy="120" r="10" fill="#FFD166" stroke="#141B2D" strokeWidth="2.5" />
        <circle cx="176" cy="120" r="10" fill="#52C478" stroke="#141B2D" strokeWidth="2.5" />
        <circle cx="276" cy="120" r="10" fill="#FF7B38" stroke="#141B2D" strokeWidth="2.5" />
      </svg>
    );
  }

  if (variant === 'voxelsynth') {
    return (
      <svg viewBox="0 0 400 220" className="level-preview-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#1F2A44" />
        {/* Grid */}
        <path d="M0 170H400M0 195H400M50 140L0 220M150 140L120 220M250 140L280 220M350 140L400 220" stroke="#3B9AE1" strokeOpacity="0.35" strokeWidth="2" />
        {/* Isometric Cubes */}
        <polygon points="140,70 180,50 220,70 180,90" fill="#8CE08A" stroke="#141B2D" strokeWidth="3" />
        <polygon points="140,70 180,90 180,132 140,112" fill="#52C478" stroke="#141B2D" strokeWidth="3" />
        <polygon points="220,70 180,90 180,132 220,112" fill="#2B8A57" stroke="#141B2D" strokeWidth="3" />

        <polygon points="210,95 245,78 280,95 245,112" fill="#FFD166" stroke="#141B2D" strokeWidth="3" />
        <polygon points="210,95 245,112 245,148 210,131" fill="#FF7B38" stroke="#141B2D" strokeWidth="3" />
        <polygon points="280,95 245,112 245,148 280,131" fill="#D9531E" stroke="#141B2D" strokeWidth="3" />

        {/* Synth Bars */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            x={42 + i * 16}
            y={150 - ((i % 3) + 1) * 18}
            width="10"
            height={((i % 3) + 1) * 18 + 20}
            rx="3"
            fill={i % 2 === 0 ? '#6EC6FF' : '#FF7B38'}
            stroke="#141B2D"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  }

  if (variant === 'pulsenet') {
    return (
      <svg viewBox="0 0 400 220" className="level-preview-svg" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="220" fill="#141B2D" />
        <rect x="28" y="24" width="344" height="172" rx="14" fill="#1F2A44" stroke="#6EC6FF" strokeWidth="3.5" />
        {/* Radar Circle */}
        <circle cx="120" cy="110" r="54" fill="#141B2D" stroke="#52C478" strokeWidth="3" />
        <circle cx="120" cy="110" r="32" stroke="#52C478" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="120" y1="110" x2="158" y2="78" stroke="#8CE08A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="144" cy="92" r="5" fill="#FFD166" />
        {/* Telemetry Waveform */}
        <polyline
          points="200,120 225,120 240,84 256,144 274,72 292,130 310,110 350,110"
          fill="none"
          stroke="#6EC6FF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="200" y="48" width="144" height="14" rx="5" fill="#52C478" />
        <rect x="200" y="160" width="90" height="12" rx="5" fill="#FF7B38" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 220" className="level-preview-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="220" fill="#FFF8E7" />
      <rect y="160" width="400" height="60" fill="#FF9F1C" />
      {/* Dungeon Blocks */}
      <rect x="44" y="44" width="96" height="96" rx="12" fill="#8E7CFF" stroke="#141B2D" strokeWidth="4" />
      <rect x="152" y="44" width="96" height="96" rx="12" fill="#6EC6FF" stroke="#141B2D" strokeWidth="4" />
      <rect x="260" y="44" width="96" height="96" rx="12" fill="#8CE08A" stroke="#141B2D" strokeWidth="4" />
      <text x="92" y="102" textAnchor="middle" fill="#FFF8E7" fontSize="28" fontWeight="bold" fontFamily="monospace">
        {'{}'}
      </text>
      <text x="200" y="102" textAnchor="middle" fill="#141B2D" fontSize="28" fontWeight="bold" fontFamily="monospace">
        {'</>'}
      </text>
      <polygon points="308,72 328,92 308,112 288,92" fill="#FFD166" stroke="#141B2D" strokeWidth="3" />
    </svg>
  );
}
