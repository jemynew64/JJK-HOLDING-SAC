export const LineaDeTiempo = () => {
  const timeline = [
    {
      date: "1990s",
      title: "Inicio profesional",
      description:
        "Comienzo de mi carrera en el ámbito empresarial, aprendiendo desde la práctica y el contacto directo con personas y empresas.",
      image: "images/nozotros/consulta.png",
    },
    {
      date: "2000",
      title: "Barcelona",
      description:
        "Viví y trabajé durante 31 años en Barcelona, donde desarrollé gran parte de mi carrera profesional como consultor.",
      image: "images/nozotros/sagrada.png",
    },
    {
      date: "2010",
      title: "Consultoría internacional",
      description:
        "Trabajo con empresas de diversos sectores y tamaños, adquiriendo una visión amplia y estratégica del mundo empresarial.",
      image: "images/nozotros/hoy.png",
    },
    {
      date: "Hoy",
      title: "Compromiso y acompañamiento",
      description:
        "Asesoría a empresas, emprendedores y organizaciones sociales, con un enfoque humano y ético.",
      image: "images/nozotros/yo.png",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-4 flex justify-center">
      <ol className="relative border-l border-gray-300 max-w-5xl w-full">
        {timeline.map((item, index) => (
          <li key={index} className="mb-16 ml-12 relative">
            
            {/* Punto */}
            <span className="absolute -left-[8px] top-10 w-4 h-4 bg-yellow-500 rounded-full border border-white"></span>

            {/* Fila: imagen + contenido */}
            <div className="flex items-start gap-8">
              
              {/* Imagen (más grande, sin fondo) */}
              <div className="flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 md:w-24 md:h-24 object-contain"
                />
              </div>

              {/* Contenido */}
              <div className="flex-1">
                <time className="block mb-2 text-sm font-medium text-gray-500">
                  {item.date}
                </time>

                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
