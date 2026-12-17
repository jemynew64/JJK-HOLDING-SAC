export const QueEsNLS = () => {
  return (
    <section className="w-full bg-white py-20 px-4 font-inter">
      <div className="max-w-6xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-6">
          ¿Qué es el Neuroliderazgo Social?
        </h2>

        {/* LÍNEA DECORATIVA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mb-10"></div>

        {/* TEXTO PRINCIPAL */}
        <p className="text-base md:text-lg text-[#4D4643] leading-relaxed text-center max-w-4xl mx-auto mb-10">
          El <strong>Neuroliderazgo Social (NLS)</strong> es un método de
          transformación consciente que combina neurociencia, liderazgo ético y
          acción colectiva para romper la inercia social, cuestionar la hipnosis
          cultural y generar cambios reales desde las personas hacia la
          comunidad.
        </p>

        {/* BLOQUES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">

          {/* BLOQUE 1 */}
          <div className="bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-semibold text-[#4D4643] mb-4">
              No es neuromarketing
            </h3>
            <p className="text-[#4D4643] leading-relaxed">
              El NLS no busca vender más ni manipular decisiones. Busca
              <strong> despertar conciencia</strong>, pensamiento crítico y
              responsabilidad social.
            </p>
          </div>

          {/* BLOQUE 2 */}
          <div className="bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-semibold text-[#4D4643] mb-4">
              Es liderazgo colectivo
            </h3>
            <p className="text-[#4D4643] leading-relaxed">
              No se trata de líderes carismáticos, sino de
              <strong> comunidades organizadas</strong> que actúan desde valores
              compartidos.
            </p>
          </div>

          {/* BLOQUE 3 */}
          <div className="bg-gray-100 p-8 rounded-lg">
            <h3 className="text-xl font-semibold text-[#4D4643] mb-4">
              Es acción consciente
            </h3>
            <p className="text-[#4D4643] leading-relaxed">
              El conocimiento solo sirve si se transforma en acción.
              El NLS convierte reflexión en impacto social real.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
