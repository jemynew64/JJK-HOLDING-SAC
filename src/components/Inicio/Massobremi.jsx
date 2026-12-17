export const Acercademi = () => {
  return (
    <div className="my-10 w-full bg-white flex justify-center py-5"><br />
      <div className="w-full max-w-7xl flex flex-col-reverse md:flex-row items-center gap-8 px-4">

        {/* COLUMNA IZQUIERDA: TEXTO + LISTA */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Más sobre mí <br />
            <span className="font-bold">Más de 30 años de experiencia</span>
          </h2>

          <p className="text-lg text-gray-700 mb-6">
            Cuento con una amplia trayectoria profesional como consultor de
            empresas, con experiencia internacional en distintos sectores.
            Viví durante 31 años en Barcelona, donde acompañé a organizaciones
            y emprendimientos en sus procesos de crecimiento y transformación.
          </p>

          {/* LISTA */}
          <ul className="text-lg text-gray-700 space-y-3">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-yellow-500 font-bold">•</span>
              Experiencia internacional
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-yellow-500 font-bold">•</span>
              Consultoría empresarial
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-yellow-500 font-bold">•</span>
              Trabajo con organizaciones sociales
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-yellow-500 font-bold">•</span>
              Enfoque estratégico y humano
            </li>
          </ul>
        </div>

        {/* COLUMNA DERECHA: IMAGEN */}
        <div className="md:w-1/2 flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4">
          <img
            className="w-full max-w-xs sm:w-1/2 md:max-w-[260px] lg:max-w-xs object-contain"
            src="images/inisio/sobremi.png"
            alt="Sobre Máximo Kinast"
          />
          <img
            className="w-full max-w-xs sm:w-1/2 md:max-w-[260px] lg:max-w-xs rounded-lg object-cover"
            src="images/nozotros/julio.jpeg"
            alt="Julio"
          />
        </div>

      </div>
    </div>
  );
};
