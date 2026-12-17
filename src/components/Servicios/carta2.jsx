export const AnalisisDiagnostico = () => {
  return (
<section className="font-inter bg-[url('/images/servicioz/fondogarantia2.png')] bg-cover bg-center">
      <div className="w-full flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-24 py-16 md:py-20">

        {/* IZQUIERDA: IMAGEN */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src="images/servicioz/pensan.png"
            alt="Análisis y diagnóstico organizacional"
            className="max-w-full max-h-[420px] object-contain"
          />
        </div>

        {/* DERECHA: TEXTO */}
        <div className="bg-white/80 p-8 md:p-10 flex-1 md:mr-6 lg:mr-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] mb-6">
            Análisis y diagnóstico organizacional
          </h2>

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed mb-6">
            Utilizo metodologías modernas y tradicionales para comprender el
            estado real de una empresa u organización, identificar problemas y
            definir caminos claros de mejora.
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

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed">
            Estas actividades no se plantean como exposiciones teóricas, sino
            como espacios de aprendizaje compartido. Busco que cada charla
            aporte ideas claras, reflexiones útiles y herramientas que las
            personas puedan aplicar de inmediato en su entorno profesional o
            social.
          </p>
        </div>

      </div>
    </section>
  );
};
