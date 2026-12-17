export const EntidadesColaboro = () => {
  const entidades = [
    {
      logo: "images/nozotros/aeh.png",
      title: "AEH, ASOCIACIÓN EDUCATIVA HISPANOAMERICANA",
      description:
        "Asociación peruana sin fines de lucro, orientada a difundir los últimos conocimientos sobre temas empresariales y nuevas TICs a fin de disminuir la Brecha Digital. Yo soy socio fundador y actual Presidente Ejecutivo.",
    },
    {
      logo: "images/nozotros/ubip.png",
      title: "UBIP, UNA BIBLIOTECA PARA MI PUEBLO",
      description:
        "Asociación legal peruana sin fines de lucro orientada a crear o reactivar bibliotecas en zonas de extrema pobreza.",
    },
    {
      logo: "images/nozotros/fundacioncd.png",
      title: "FCD, FUNDACIÓN CIENCIAS DE LA DOCUMENTACIÓN",
      description:
        "Institución internacional no lucrativa, no gubernamental, con sede en España, trabaja en colaboración con la OEA para reducir la Brecha Digital en LATAM e impulsa el liderazgo femenino a través de MUJERES LÍDERES.",
    },
    {
      logo: "images/nozotros/mla.png",
      title: "Mujeres Líderes América",
      description:
        "Comunidad de más de 400 mil lideresas que impulsa el cambio social y el liderazgo femenino desde el año 2000.",
    },
    {
      logo: "images/nozotros/masculinidad.png",
      title: "INSTITUTO NUEVA MASCULINIDAD",
      description:
        "Iniciativa social con sede en Londres que promueve un nuevo rol masculino basado en la empatía, la escucha activa y la inteligencia emocional.",
    },
    {
      logo: "images/nozotros/gandi.png",  
      title: "Gandhi Mandela Foundation (España)",
      description:
        "Fundación internacional registrada por el Gobierno de la India, dedicada a promover la libertad individual, los derechos humanos y los valores de paz y justicia social, inspirada en los legados de Mahatma Gandhi y Nelson Mandela.",
    },  

    {
      logo: "images/nozotros/oberleperu.jpg",
      title: "Oberle Perú",
      description:
        "Entidad solidaria que promueve el desarrollo integral y la lucha contra la pobreza extrema en Perú, Bolivia y Ecuador.",
    },
    {
      logo: "images/nozotros/agape.jpg",
      title: "AGAPE",
      description:
        "ONG cristiana que trabaja con niñas, niños y adolescentes en situación de riesgo, promoviendo su desarrollo integral.",
    },
    {
      logo: "images/nozotros/sinergia.png",
      title: "SINERGIA POR LA INFANCIA – Perú",
      description:
        "Asociación que desde 2005 brinda protección y oportunidades a niños y jóvenes en situación de calle.",
    },
  ];

  return (
    <section className="w-full py-20 px-4 font-inter">
      <div className="max-w-6xl mx-auto flex flex-col items-center">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-16">
          Entidades con las que Colaboro
        </h2>

        {/* LISTADO */}
        <div className="flex flex-col gap-20 w-full max-w-5xl">
          {entidades.map((entidad, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-14 text-center md:text-left"
            >
              {/* LOGO */}
              <div className="flex-shrink-0">
                <img
                  src={entidad.logo}
                  alt={entidad.title}
                  className="w-36 h-36 object-contain bg-transparent mix-blend-multiply"
                />
              </div>

              {/* TEXTO (empujado a la derecha) */}
              <div className="max-w-3xl md:pl-4">
                <h3 className="text-xl md:text-2xl font-semibold text-[#4D4643] mb-3">
                  {entidad.title}
                </h3>
                <p className="text-[#4D4643] text-base md:text-lg leading-relaxed">
                  {entidad.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
