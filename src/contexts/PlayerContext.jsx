import { createContext, useContext, useState, useRef } from 'react';

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [currentMusic, setCurrentMusic] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(new Audio());

  const play = (music) => {
    const audio = audioRef.current;

    // Se for música diferente, muda a fonte
    if (currentMusic?.id !== music.id) {
      // Construir URL do áudio (ajuste conforme sua API retorna)
      const audioUrl = music.url || `${import.meta.env.VITE_API_URL}/api/musicas/${music.id}/stream`;
      audio.src = audioUrl;
      setCurrentMusic(music);
    }

    audio.play().catch(err => console.error('Erro ao tocar:', err));
    setIsPlaying(true);
  };

  const pause = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlayPause = (music) => {
    if (currentMusic?.id === music.id && isPlaying) {
      pause();
    } else if (currentMusic?.id === music.id && !isPlaying) {
      play(music);
    } else {
      play(music);
    }
  };

  const seek = (seconds) => {
    audioRef.current.currentTime = seconds;
    setProgress(seconds);
  };

  // Atualizar progresso quando o áudio toca
  const handleTimeUpdate = () => {
    setProgress(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentMusic,
        isPlaying,
        progress,
        duration,
        play,
        pause,
        togglePlayPause,
        seek,
      }}
    >
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        crossOrigin="anonymous"
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer deve ser usado dentro de PlayerProvider');
  }
  return context;
}
