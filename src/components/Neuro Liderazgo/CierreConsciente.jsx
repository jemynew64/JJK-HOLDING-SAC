export const CierreConsciente = () => {
  return (
    <section className="w-full py-20 px-4 font-inter bg-white">
      <div className="max-w-5xl mx-auto text-center">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] mb-6">
          El cambio que necesitas empieza en la consciencia
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mb-10"></div>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-[#4D4643] max-w-3xl mx-auto mb-10 leading-relaxed">
          No se trata de imponer ideas ni de seguir modelos externos.  
          Se trata de cuestionar, comprender y actuar desde una mirada más humana,
          ética y responsable.
        </p>

        <p className="text-base md:text-lg text-[#4D4643] max-w-3xl mx-auto mb-14 leading-relaxed">
          Si eres una persona, empresa u organización que está trabajando por un
          mundo más justo y consciente, estaré encantado de acompañarte en este
          proceso de forma <span className="font-semibold">gratuita</span>.
        </p>

        {/* BOTÓN */}
        <a
          href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 text-white font-semibold text-lg rounded-lg transition"
          style={{ backgroundColor: "#FAAC29" }}
        >
          Inicia el cambio hoy
        </a>

      </div>
    </section>
  );
};
