import { useRef } from "react";

const MusicPlayer = ({ playOnOpen }) => {
  const audioRef = useRef(null);

  // Mainkan musik saat parent memanggil playOnOpen()
  if (playOnOpen && audioRef.current) {
    audioRef.current
      .play()
      .then(() => console.log("🎶 Musik diputar"))
      .catch((err) => console.warn("Autoplay diblokir:", err));
  }

  return (
    <audio ref={audioRef} id="bgMusic" loop preload="auto">
      <source src="/music/nadin.mp3" type="audio/mpeg" />
    </audio>
  );
};

export default MusicPlayer;
