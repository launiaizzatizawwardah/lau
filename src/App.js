import React, { useRef, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Quote from "./components/Quote";
import CoupleProfile from "./components/CoupleProfile";
import EventDetail from "./components/EventDetail";
import Countdown from "./components/Countdown";
import LoveStory from "./components/LoveStory";
import RSVP from "./components/RSVP";
import Gift from "./components/Gift";
import Footer from "./components/Footer";
import Route from "./components/Route";

function App() {
  const [showRoute, setShowRoute] = useState(false);
  const audioRef = useRef(null);

  // 🔊 Mainkan musik otomatis setelah render
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const playMusic = () => {
        audio.play().catch((err) =>
          console.warn("Autoplay diblokir, user harus interaksi:", err)
        );
        window.removeEventListener("click", playMusic);
      };

      // langsung coba play
      audio.play().catch(() => {
        // kalau gagal autoplay (karena policy browser), tunggu klik user sekali
        window.addEventListener("click", playMusic);
      });
    }
  }, []);

  // Navbar muncul pas scroll
  useEffect(() => {
    const handleScroll = () => setShowRoute(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      {showRoute && <Route />}

      <div className="overflow-hidden">
        <div id="Hero"><Hero /></div>
        <div id="Couple"><CoupleProfile /></div>
        <div id="Quote"><Quote /></div>
        <div id="Events"><EventDetail /></div>
        <div id="Story"><LoveStory /></div>
        <div id="RSVP"><RSVP /></div>
        <div id="Countdown"><Countdown /></div>
        <div id="Gift"><Gift /></div>
        <Footer />
      </div>

      {/* Musik Latar */}
      <audio id="bgMusic" ref={audioRef} loop preload="auto">
        <source
          src={process.env.PUBLIC_URL + "/music/nadin.mp3"}
          type="audio/mpeg"
        />
      </audio>
    </div>
  );
}

export default App;
