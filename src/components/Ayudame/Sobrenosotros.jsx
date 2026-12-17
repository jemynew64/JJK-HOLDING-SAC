export const SobreNosotros = () => {
  return (
    <div
      className="p-16 md:p-22 w-full flex flex-col justify-center items-center"
      style={{ backgroundColor: "#288196" }}
    ><br />
      <div className="w-full max-w-7xl flex flex-col-reverse md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
        {/* Imagenes a la izquierda */}
        <div className="md:w-1/2 flex justify-center items-center">
          <div className="relative w-full max-w-md md:max-w-full">
            <img
              className="w-full h-auto object-cover rounded-lg"
              src="images/nozotros/aea.png"
              alt="Reparación"
            />
          </div>
        </div>

        {/* Contenido a la derecha (Título y Texto) */}
        <div className="text-center md:text-left md:w-1/2 text-white mt-4">
          <h2 className="text-4xl font-bold mb-4">
            <span style={{ color: "#254048" }}>Trayectoria</span>{" "}
            <span className="text-white">Profesional</span>
          </h2>
          {/* Línea blanca más larga y más delgada */}
          <div className="w-96 h-0.5 bg-white mx-auto md:mx-0 mb-4"></div>
          <p className="text-lg mb-4">
            Mi trayectoria profesional se ha construido 
            a lo largo de muchos años de experiencia, 
            aprendizaje constante y trabajo cercano con personas, 
            empresas y organizaciones de distintos contextos culturales, 
            sociales y económicos.
<br /><br />
            He tenido la oportunidad de acompañar procesos de crecimiento, 
            transformación y cambio, enfrentando realidades muy diversas que 
            me han permitido comprender que cada organización es única y que
            no existen soluciones universales.
<br /><br />
            Este recorrido ha moldeado una forma de trabajar basada en la 
            observación, la escucha activa y el respeto por las personas, 
            integrando la estrategia empresarial con una mirada ética y 
            profundamente humana.

          </p>
        </div>
      </div><br />
    </div>
  );
};
