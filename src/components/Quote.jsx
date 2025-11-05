import { motion } from 'framer-motion';

const Quote = () => {
  return (
    <section className="py-16 px-4 bg-[#F7F3EF]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          {/* Doa Pembuka */}
          <div className="mb-8">
            <h3 className="font-great-vibes text-3xl md:text-4xl text-[#1B3C53] mb-4">
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
            </h3>
            <p className="text-gray-700 italic">
              Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang
            </p>
          </div>

          {/* Garis pemisah dekoratif */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-[#234C6A]/40 w-16"></div>
            <div className="mx-4 text-[#234C6A]">✻</div>
            <div className="h-px bg-[#234C6A]/40 w-16"></div>
          </div>

          {/* Kutipan dari Al-Qur'an */}
          <div>
            <h3 className="font-great-vibes text-3xl md:text-4xl text-[#1B3C53] mb-4 leading-relaxed">
              “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri,  
              supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”
            </h3>
            <p className="text-gray-700 mt-2">— QS. Ar-Rum: 21 —</p>
          </div>
        </motion.div>

        {/* Elemen dekoratif */}
        <div className="flex justify-center mt-12 space-x-4">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2,
                delay: item * 0.3
              }}
              className="text-[#234C6A] text-xl"
            >
              ❈
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Quote;
