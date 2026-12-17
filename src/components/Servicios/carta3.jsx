export const ConferenciasCharlasEventos = () => {
  return (
<section className="font-inter bg-[url('/images/servicioz/fondogarantia3.png')] bg-cover bg-center">
      <div className="w-full flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-24 py-16 md:py-20">

        {/* IZQUIERDA: TEXTO */}
        <div className="bg-white/80 p-8 md:p-10 flex-1 md:ml-6 lg:ml-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] mb-6">
            Conferencias, charlas y eventos
          </h2>

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed mb-6">
            Comparto conocimientos y experiencias a través de conferencias,
            charlas y encuentros, muchos de ellos gratuitos. Estas actividades
            pueden realizarse de forma virtual o presencial.
          </p>

          {/* LISTA */}
          <ul className="space-y-4 mb-6">
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Contenidos claros y aplicables
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Espacios de diálogo e intercambio
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Enfoque práctico y humano
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Grabaciones disponibles posteriormente
            </li>
          </ul>

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed mb-8">
            El diagnóstico no se limita a detectar problemas visibles, sino a
            comprender las causas que los generan. A partir de una visión global
            del negocio, es posible tomar mejores decisiones, priorizar acciones
            y construir estrategias alineadas con los objetivos reales de la
            organización y su contexto.
          </p>

          {/* BOTÓN */}
          <a
            href="/eventos"
            className="inline-block px-8 py-3 bg-[#FAAC29] text-white font-semibold
                       rounded-none hover:bg-yellow-600 transition"
          >
            Ver eventos realizados
          </a>
        </div>

        {/* DERECHA: IMAGEN */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src="images/servicioz/esca.png"
            alt="Conferencias y eventos"
            className="max-w-full max-h-[420px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};
