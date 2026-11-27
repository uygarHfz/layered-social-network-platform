import Maskot from "../../../assets/maskot1.png";

export const AboutHero = () => (
  <div className="bg-base-primary text-base-text-50 overflow-hidden relative">
    <div className="max-w-6xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center justify-between relative z-10">
      <div className="md:w-3/5">
        <h2 className="text-6xl md:text-7xl font-black mb-8 leading-[0.9] uppercase tracking-tighter italic">
          İnternet'in <br />
          <span className="opacity-80">Buluşma noktası</span>
        </h2>
        <p className="text-lg md:text-xl font-black max-w-lg leading-relaxed opacity-90 tracking-tight">
          Gerçek bağlantılar, tutkulu tartışmalar ve her ilgi alanına özel
          topluluklar. Dünyanın konuştuğu her şey ve merak ettiğiniz her detay
          için Node'da size de yer var. Sizin topluluğunuz, sizin dünyanız.
        </p>
      </div>
      <div className="md:w-2/5 flex justify-end mt-12 md:mt-0">
        <img
          src={Maskot}
          alt="Gizlilik Maskotu"
          className="w-72 md:w-100 object-contain hover:scale-105 transition-transform duration-500 cursor-pointer"
        />
      </div>
    </div>
  </div>
);
