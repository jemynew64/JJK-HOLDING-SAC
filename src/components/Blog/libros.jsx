export const LibrosGratis = () => {
  const items = [
    {
      img: "images/libros/cenfotur.jpg",
      alt: "CENFOTUR",
      title: "CENFOTUR",
      url: "https://biblioteca.cenfotur.edu.pe/",
      desc: "Accede a una biblioteca digital llena de recursos para tu aprendizaje y crecimiento profesional.",
    },
    {
      img: "images/libros/sentido-comun-2026.png",
      alt: "Sentido Comun 2026",
      title: "SENTIDO COMUN 2026",
      url: "/sentido-comun-2026.pdf",
      download: "Sentido Comun 2026.pdf",
      cover: true,
      desc: "Libro en PDF disponible para lectura y descarga gratuita.",
    },
    {
      img: "images/libros/projectgutenberg.png",
      alt: "Proyecto Gutenberg",
      title: "PROYECTO GUTENBERG",
      url: "https://www.gutenberg.org/",
      desc: "El Proyecto Gutenberg es una biblioteca de más de 75.000 libros electrónicos gratuitos.",
    },
    {
      img: "images/libros/europeana.png",
      alt: "Europeana",
      title: "EUROPEANA",
      url: "https://www.europeana.eu/es",
      desc: "Más de 60 millones de títulos europeos: libros, música, películas y arte.",
    },
    {
      img: "images/libros/elejandria.png",
      alt: "Elejandría",
      title: "ELEJANDRIA",
      url: "https://www.elejandria.com/",
      desc: "¡Descarga libros gratis sin registrarte! Descubre su amplio catálogo.",
    },
    {
      img: "images/libros/textoinfo.png",
      alt: "Textos.info",
      title: "TEXTOS.INFO",
      url: "https://www.textos.info/",
      desc: "Biblioteca digital abierta, legal y gratuita para textos y libros en formato electrónico.",
    },
    {
      img: "images/libros/Biblioteca digital hispánica.jpg",
      alt: "Biblioteca Digital Hispánica",
      title: "BIBLIOTECA DIGITAL HISPÁNICA",
      url: "https://www.bne.es/es/catalogos/catalogos-colectivos",
      desc: "Portal libre y gratuito de documentos digitalizados de la Biblioteca Nacional de España.",
    },
  ];

  return (
    <section className="w-full py-16 px-4 font-inter bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center">
          Libros Gratis
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mt-4 mb-8"></div>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-[#4D4643] text-center max-w-4xl mx-auto mb-14">
          Conoce estas grandes bibliotecas con miles de libros disponibles y descarga
          gratis millares de títulos para disfrutar.
        </p>

        {/* GRID 3 POR FILA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((it, idx) => (
            <article key={idx} className="bg-white shadow-lg overflow-hidden">
              {/* IMAGEN ARRIBA */}
              <div className="w-full h-56 flex items-center justify-center bg-white">
                <img
                  src={it.img}
                  alt={it.alt}
                  className={`w-full h-full ${
                    it.cover ? "object-cover p-0" : "object-contain p-8"
                  }`}
                />
              </div>

              {/* CONTENIDO */}
              <div className="px-7 py-7">
                <h3 className="font-semibold text-xl leading-snug text-[#4D4643] mb-3">
                  <a
                    href={it.url}
                    target={it.download ? undefined : "_blank"}
                    rel={it.download ? undefined : "noopener noreferrer"}
                    download={it.download}
                    className="hover:underline"
                  >
                    {it.title}
                  </a>
                </h3>

                <p className="text-[#4D4643] text-base leading-relaxed">
                  {it.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
