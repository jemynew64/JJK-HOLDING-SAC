export const ConsultoriaEmpresarial = () => {
  return (
<section className="font-inter bg-[url('/images/servicioz/fondogarantia.png')] bg-cover bg-center">

      <div className="w-full flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-24 py-16 md:py-20">
        
        {/* IZQUIERDA: TEXTO */}
        <div className="bg-white/80 p-8 md:p-10 flex-1 md:ml-6 lg:ml-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] mb-6">
            Consultoría empresarial
          </h2>

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed mb-6">
            Acompaño a empresas y emprendedores en el análisis y mejora de sus
            modelos de negocio, procesos y estrategias.{" "}
            <strong>
              Brindo esta consultoría de manera gratuita
            </strong>{" "}
            a personas, empresas u organizaciones que estén trabajando
            activamente por generar un impacto positivo y contribuir a la
            construcción de un mundo mejor. Mi enfoque es práctico y adaptado a
            la realidad de cada organización.
          </p>

          {/* LISTA */}
          <ul className="space-y-4 mb-6">
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Análisis integral de la empresa
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Identificación de oportunidades de mejora
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Acompañamiento estratégico
            </li>
            <li className="flex items-start gap-3 text-[#4D4643] text-base md:text-lg">
              <span className="mt-2 w-2 h-2 bg-[#FAAC29] inline-block"></span>
              Enfoque ético y humano
            </li>
          </ul>

          <p className="text-base md:text-lg text-[#4D4643] leading-relaxed">
            A lo largo de mi trayectoria he trabajado con empresas de distintos
            tamaños y sectores, lo que me ha permitido entender que no existen
            soluciones universales. Cada organización tiene su propia realidad,
            por ello mi trabajo se basa en escuchar, analizar y proponer acciones
            concretas que realmente puedan aplicarse y generar resultados
            sostenibles en el tiempo.
          </p>
        </div>

        {/* DERECHA: IMAGEN */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src="images/servicioz/trato.png"
            alt="Consultoría empresarial"
            className="max-w-full max-h-[420px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};
