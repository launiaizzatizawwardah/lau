import bgLove from "../assets/images/bg4.JPG"; // ✨ import background foto

const LoveStory = () => {
  const milestones = [
    {
      year: "2023",
      title: "Pertemuan Pertama",
      description: "Bertemu di Universitas A'isyiyah Yogyakarta",
    },
    {
      year: "2023",
      title: "Mulai Hubungan",
      description: "Resmi berpacaran setelah UAS semester genap",
    },
    {
      year: "2028",
      title: "Lamaran",
      description: "Melangsungkan acara lamaran di hotel ballroom",
    },
    {
      year: "2030",
      title: "Pernikahan",
      description: "Menikah di ballroom hotel, Purbalingga",
    },
  ];

  return (
    <section
      id="love-story"
      className="relative py-16 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgLove})` }}
    >
      {/* Overlay lembut biar teks tetap terbaca */}
      <div className="absolute inset-0 bg-[#F7F3EF]/20"></div>

      <div className="relative max-w-4xl mx-auto z-10">
        <h2 className="font-great-vibes text-4xl text-center text-[#1B3C53] mb-12">
          Perjalanan Cinta Kami
        </h2>

        <div className="relative">
          {/* Garis Tengah */}
          <div className="absolute left-1/2 h-full w-0.5 bg-[#234C6A] transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start`}
              >
                {/* Tahun */}
                <div
                  className={`w-24 flex-shrink-0 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  } md:px-4`}
                >
                  <span className="inline-block px-3 py-1 bg-[#1B3C53] text-[#F7F3EF] rounded-full">
                    {milestone.year}
                  </span>
                </div>

                {/* Titik Tengah */}
                <div className="absolute left-1/2 w-4 h-4 rounded-full bg-[#1B3C53] transform -translate-x-1/2 mt-2"></div>

                {/* Card */}
                <div
                  className={`flex-1 bg-[#F7F3EF] p-6 rounded-lg shadow-sm ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  <h3 className="text-xl font-semibold text-[#1B3C53] mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-700">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveStory;
