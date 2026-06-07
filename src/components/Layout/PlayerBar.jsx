import { useState } from 'react';
import {
  SkipBack, Play, Pause, SkipForward, Volume2, Shuffle, Repeat,
  Heart, Maximize2, VolumeX
} from 'lucide-react';
import { usePlayer } from '../../contexts/PlayerContext';

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function PlayerBar() {
  const { currentMusic, isPlaying, progress, duration, play, pause, togglePlayPause, seek } = usePlayer();
  const [liked, setLiked] = useState(false);
  const [volume, setVolume] = useState(80);

  if (!currentMusic) {
    return (
      <footer className="fixed bottom-0 left-0 right-0 bg-spotify-dark border-t border-white/10 z-50 px-4 py-3">
        <div className="flex items-center justify-center max-w-screen-xl mx-auto h-20">
          <p className="text-spotify-light-gray text-sm">Selecione uma música para tocar</p>
        </div>
      </footer>
    );
  }

  const handleProgressClick = (e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-spotify-dark border-t border-white/10 z-50 px-4 py-3">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        {/* Info da faixa */}
        <div className="flex items-center gap-3 w-[30%]">
          <div className="w-12 h-12 rounded bg-gradient-to-br from-spotify-green/40 to-purple-600/40 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">🎵</span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{currentMusic.titulo}</p>
            <p className="text-spotify-light-gray text-xs truncate">{currentMusic.artista || 'Artista desconhecido'}</p>
          </div>
          <button
            onClick={() => setLiked(l => !l)}
            className={`ml-2 transition-colors ${liked ? 'text-spotify-green' : 'text-spotify-light-gray hover:text-white'}`}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Controles centrais */}
        <div className="flex flex-col items-center gap-2 w-[40%]">
          <div className="flex items-center gap-4">
            <button className="text-spotify-light-gray hover:text-white transition-colors">
              <Shuffle size={16} />
            </button>
            <button className="text-spotify-light-gray hover:text-white transition-colors">
              <SkipBack size={20} />
            </button>
            <button
              onClick={() => togglePlayPause(currentMusic)}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            >
              {isPlaying
                ? <Pause size={16} className="text-black" />
                : <Play size={16} className="text-black ml-0.5" />
              }
            </button>
            <button className="text-spotify-light-gray hover:text-white transition-colors">
              <SkipForward size={20} />
            </button>
            <button className="text-spotify-light-gray hover:text-white transition-colors">
              <Repeat size={16} />
            </button>
          </div>
          {/* Barra de progresso */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-spotify-light-gray text-xs w-8 text-right">{formatTime(progress)}</span>
            <div
              onClick={handleProgressClick}
              className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden group cursor-pointer"
            >
              <div
                className="h-full bg-spotify-green group-hover:bg-spotify-green-light transition-colors rounded-full"
                style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
              />
            </div>
            <span className="text-spotify-light-gray text-xs w-8">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 justify-end w-[30%]">
          <button className="text-spotify-light-gray hover:text-white transition-colors">
            {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
            className="w-24 accent-spotify-green"
          />
          <button className="text-spotify-light-gray hover:text-white transition-colors">
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
