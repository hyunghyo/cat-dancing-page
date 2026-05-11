import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const NOTES = ['♪', '♫', '♩', '♬'];

function MusicNote({ note, style }) {
  return (
    <span className="music-note" style={style}>
      {note}
    </span>
  );
}

export default function DancingCat({ isPlaying, speed }) {
  const danceDuration = `${(0.8 / speed).toFixed(2)}s`;
  const swayDuration  = `${(1.6 / speed).toFixed(2)}s`;
  const noteDuration  = `${(1.5 / speed).toFixed(2)}s`;
  const playState     = isPlaying ? 'running' : 'paused';

  const notePositions = [
    { top: '8%',  left: '15%',  delay: '0s',   color: '#FF6B9D' },
    { top: '12%', right: '18%', delay: '0.4s', color: '#A78BFA' },
    { top: '25%', left: '8%',   delay: '0.8s', color: '#34D399' },
    { top: '20%', right: '10%', delay: '1.2s', color: '#FBBF24' },
  ];

  return (
    <div className="cat-stage">
      {notePositions.map((pos, i) => (
        <MusicNote
          key={i}
          note={NOTES[i % NOTES.length]}
          style={{
            position: 'absolute',
            top: pos.top,
            left: pos.left,
            right: pos.right,
            color: pos.color,
            fontSize: '2rem',
            fontWeight: 'bold',
            animationName: 'noteFloat',
            animationDuration: noteDuration,
            animationDelay: pos.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-out',
            animationPlayState: playState,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))',
          }}
        />
      ))}

      {/* outer: 좌우 흔들기(sway) */}
      <div
        className="cat-sway"
        style={{
          animationDuration: swayDuration,
          animationPlayState: playState,
        }}
      >
        {/* inner: 점프 + 회전(dance) */}
        <div
          className="cat-dance"
          style={{
            animationDuration: danceDuration,
            animationPlayState: playState,
          }}
        >
          <img src={catSvg} alt="춤추는 고양이" className="cat-image" />
        </div>
      </div>

      <div className="stage-shadow" style={{ animationPlayState: playState }} />
    </div>
  );
}
