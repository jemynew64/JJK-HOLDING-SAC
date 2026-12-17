export const EventosYAportes = () => {
  return (
    <section className="relative w-full bg-white flex flex-col justify-center items-center py-16 px-4">

      {/* LÍNEA IZQUIERDA */}
      <div className="hidden md:block absolute left-12 top-1/2 -translate-y-1/2 w-1 h-60 bg-[#E4E4E4]"></div>

      {/* LÍNEA DERECHA */}
      <div className="hidden md:block absolute right-12 top-1/2 -translate-y-1/2 w-1 h-60 bg-[#E4E4E4]"></div>

      {/* TÍTULO */}
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">
        Eventos y aportes
      </h2>

      {/* TEXTO */}
      <p className="text-lg md:text-xl text-gray-700 text-center max-w-4xl mb-12">
        Comparto mis conocimientos a través de conferencias, entrevistas y
        publicaciones, muchas de ellas disponibles de forma gratuita.
      </p>

      {/* BOTÓN */}
      <a
        href="/eventos"
        className="px-10 py-3 bg-[#FAAC29] text-white font-semibold
                   rounded-none hover:bg-yellow-600 transition"
      >
        Ver eventos y entrevistas
      </a>

    </section>
  );
};
