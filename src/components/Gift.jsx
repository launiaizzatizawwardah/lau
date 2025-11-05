import { FaCopy, FaQrcode } from "react-icons/fa";
import bgGift from "../assets/images/bg5.JPG"; // ✨ ganti sesuai nama file background kamu

const Gift = () => {
  const bankAccounts = [
    {
      bank: "BCA",
      name: "launia izzati z",
      number: "123 456 7890 ",
    },
    {
      bank: "Mandiri",
      name: "Virgiawan Aqil R",
      number: "987 654 321 ",
    },
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Nomor rekening berhasil disalin!");
  };

  return (
    <section
      id="gift"
      className="relative py-16 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgGift})` }}
    >
      {/* Overlay lembut supaya teks tetap terbaca */}
      <div className="absolute inset-0 bg-[#F7F3EF]/10"></div>

      <div className="relative max-w-2xl mx-auto z-10">
  <h2 className="font-great-vibes text-4xl text-center text-white mb-6">
    Amplop Digital
  </h2>

  <p className="text-center text-white mb-8">
    Tanpa mengurangi rasa hormat, bagi yang ingin memberikan tanda kasih:
  </p>



        {/* Daftar Rekening */}
<div className="space-y-6">
  {bankAccounts.map((account, index) => (
    <div
      key={index}
      className="bg-[#F7F3EF]/15 p-6 rounded-lg shadow-lg backdrop-blur-md transition-all hover:bg-[#F7F3EF]/40"
    >
      <h3 className="text-xl font-semibold text-white mb-3">
        {account.bank}
      </h3>
      <div className="space-y-2 text-white">
        <p>
          Atas Nama: <span className="font-medium">{account.name}</span>
        </p>
        <div className="flex justify-between items-center">
          <p>
            No. Rekening:{" "}
            <span className="font-medium">{account.number}</span>
          </p>
          <button
            onClick={() =>
              copyToClipboard(account.number.replace(/\s/g, ""))
            }
            className="text-white hover:text-[#D2C1B6] flex items-center gap-1 text-sm"
          >
            <FaCopy /> Salin
          </button>
        </div>
      </div>
    </div>
  ))}
</div>


        {/* QRIS */}
        <div className="mt-8 bg-[#F7F3EF]/80 p-6 rounded-lg shadow-md text-center backdrop-blur-sm">
          <h3 className="text-xl font-semibold text-[#1B3C53] mb-4">QRIS</h3>
          <div className="flex justify-center mb-4">
            <div className="bg-white/80 p-4 rounded-lg inline-flex items-center justify-center">
              <FaQrcode className="text-6xl text-[#1B3C53]/50" />
            </div>
          </div>
          <button className="px-4 py-2 bg-[#1B3C53] text-[#F7F3EF] rounded-lg hover:bg-[#234C6A] transition-colors flex items-center gap-2 mx-auto">
            <FaQrcode /> Lihat QR Code
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gift;
