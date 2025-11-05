import { FaInstagram } from "react-icons/fa";
import madeft from "../assets/images/egi.JPG";
import putuft from "../assets/images/nia.JPG";
import bgCouple from "../assets/images/bg2.JPG"; // ✨ import background foto

const CoupleProfile = () => {
  const groomInstagram = "https://instagram.com/made";
  const brideInstagram = "https://instagram.com/putu";

  return (
    <section
      id="couple"
      className="relative py-16 px-7 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgCouple})` }}
    >
      {/* Overlay lembut biar teks tetap kebaca */}
      <div className="absolute inset-0 bg-[#F7F3EF]/50"></div>

      {/* Konten */}
      <div className="relative max-w-6xl mx-auto z-10">
        <h2 className="font-great-vibes text-4xl text-center text-[#1B3C53] mb-12">
          Mempelai
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Groom */}
          <div className="text-center">
            <div className="rounded-full overflow-hidden border-4 border-[#234C6A] w-48 h-48 mx-auto mb-6 shadow-lg">
              <img
                src={madeft}
                alt="Made - Mempelai Pria"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-[#1B3C53]">
              Virgiawan Aqil Ridwan
            </h3>
            <p className="text-gray-700 mb-1">Anak ke 2 dari</p>
            <p className="text-gray-700 mb-4">
              Bapak Ridwansyah S.K.m & Ibu Yenny Santri S.Tr.Kg
            </p>

            {groomInstagram ? (
              <a
                href={groomInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B3C53] hover:text-[#234C6A] flex items-center justify-center gap-2"
                aria-label="Instagram Mempelai Pria"
              >
                <FaInstagram /> @egiiiii
              </a>
            ) : (
              <div className="text-[#1B3C53] flex items-center justify-center gap-2">
                <FaInstagram /> @egiiii
              </div>
            )}
          </div>

          <div className="font-great-vibes text-4xl text-[#1B3C53] hidden md:block">
            &
          </div>

          {/* Bride */}
          <div className="text-center">
            <div className="rounded-full overflow-hidden border-4 border-[#234C6A] w-48 h-48 mx-auto mb-6 shadow-lg">
              <img
                src={putuft}
                alt="Putu - Mempelai Wanita"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-[#1B3C53]">
              Launia Izzati Zawwardah
            </h3>
            <p className="text-gray-700 mb-1">Putri ke 1 dari</p>
            <p className="text-gray-700 mb-4">
              Bapak Mario Marfin & Ibu Ngasriyatin S.Pd.I
            </p>

            {brideInstagram ? (
              <a
                href={brideInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B3C53] hover:text-[#234C6A] flex items-center justify-center gap-2"
                aria-label="Instagram Mempelai Wanita"
              >
                <FaInstagram /> @lauuu
              </a>
            ) : (
              <div className="text-[#1B3C53] flex items-center justify-center gap-2">
                <FaInstagram /> @lauuu
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleProfile;
