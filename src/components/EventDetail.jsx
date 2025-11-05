import { FaClock, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import bgEvent from "../assets/images/bg3.JPG"; // ✨ import background

const EventDetail = () => {
  const events = [
    {
      title: "Akad Nikah",
      date: "Sabtu, 2 April 2030",
      time: "08:00 - 10:00 WIB",
      location: "Kediaman Mempelai Wanita, Purbalingga, Jawa Tengah",
    },
    {
      title: "Resepsi",
      date: "Sabtu, 2 April 2030",
      time: "11:00 - 15:00 WIB",
      location: "Hotel Grand Purbalingga, Jl. Raya Purbalingga No.123",
    },
  ];

  return (
    <section
      id="events"
      className="relative py-16 px-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgEvent})` }}
    >
      {/* Overlay lembut agar teks tetap terbaca */}
      <div className="absolute inset-0 bg-[#F7F3EF]/20"></div>

      <div className="relative max-w-4xl mx-auto z-10">
        <h2 className="font-great-vibes text-4xl text-center text-[#1B3C53] mb-12">
          Detail Acara
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-[#1B3C53] mb-4">
                {event.title}
              </h3>

              <div className="space-y-3 text-gray-700">
                <div className="flex items-start gap-3">
                  <FaCalendarAlt className="text-[#234C6A] mt-1 flex-shrink-0" />
                  <p>{event.date}</p>
                </div>

                <div className="flex items-start gap-3">
                  <FaClock className="text-[#234C6A] mt-1 flex-shrink-0" />
                  <p>{event.time}</p>
                </div>

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-[#234C6A] mt-1 flex-shrink-0" />
                  <p>{event.location}</p>
                </div>
              </div>

              <button className="mt-6 px-4 py-2 bg-[#1B3C53] text-[#F7F3EF] rounded-full hover:bg-[#234C6A] transition-all flex items-center gap-2 mx-auto">
                <FaMapMarkerAlt /> Lihat Lokasi
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-6 rounded-lg shadow-md">
          <div className="h-64 w-full bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              title="Lokasi Pernikahan"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.028920711012!2d115.25972231533865!3d-8.733752393758266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd246bc8b3b08a5%3A0x4c1e3b0d5b9d5b1f!2sUbud%2C%20Gianyar%2C%20Bali!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetail;
