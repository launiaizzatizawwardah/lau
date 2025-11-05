import { motion } from "framer-motion";
import heroBg from "../assets/images/background.png"; // Pastikan path-nya benar

const Hero = () => {
  return (
    <section
      id="Hero"
      className="relative h-screen flex flex-col justify-end items-center bg-cover bg-center"
    >
      {/* Gambar Background */}
      <img
        src={heroBg}
        alt="Wedding Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay Navy Tipis (tanpa blur) */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Konten di Bawah */}
      <div className="relative z-10 text-center px-30 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-great-vibes text-5xl md:text-7xl text-[#1B3C53] mb-3 drop-shadow-lg">
            Launia & Egi
          </h1>
          <p className="text-lg md:text-2xl text-[#2E5673] mb-6 tracking-widest uppercase">
            02 April 2030
          </p>
        </motion.div>

        <motion.a
          href="#Couple"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-block px-8 py-3 bg-rose-600 text-white rounded-full hover:bg-rose-700 transition-all shadow-xl font-semibold"
        >
          Buka Undangan
        </motion.a>
      </div>

      {/* Panah ke Bawah */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-white text-3xl drop-shadow"
        >
          ↓
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
