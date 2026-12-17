export const UniversidadesGratis = () => {
  const items = [
    {
      img: "images/universidades/unam.png",
      alt: "UNAM cursos gratuitos",
      title: "UNAM – Cursos online gratuitos (Coursera)",
      url: "https://www.fundacionunam.org.mx/auriazul/la-unam-te-ofrece-cursos-online-y-gratuitos/",
      desc: "La Universidad Nacional Autónoma de México ofrece cursos gratuitos en línea a través de plataformas como Coursera.",
      country: "México",
    },
    {
      img: "images/universidades/tecmonterrey.png",
      alt: "Tec de Monterrey cursos en línea",
      title: "Tecnológico de Monterrey – Cursos en línea",
      url: "https://maestriasydiplomados.tec.mx/cursos-en-linea",
      desc: "Encuentra cursos y programas en línea orientados a especialización y actualización profesional.",
      country: "México",
    },
    {
      img: "images/universidades/salamanca.png",
      alt: "Universidad de Salamanca MOOC",
      title: "Universidad de Salamanca – Cursos MOOC",
      url: "https://diarium.usal.es/mooc/registrate-en-los-cursos/",
      desc: "Regístrate en cursos abiertos masivos (MOOC) impartidos por la USAL.",
      country: "España",
      extraLink: {
        label: "Becas y ayudas",
        url: "https://www.usal.es/becas-ayudas",
      },
    },
    {
      img: "images/universidades/valencia.png",
      alt: "UPVx cursos MOOC",
      title: "Universidad Politécnica de Valencia – UPVx (MOOC)",
      url: "https://upvx.es/",
      desc: "Plataforma de cursos abiertos de la UPV en múltiples áreas del conocimiento.",
      country: "España",
    },
    {
      img: "images/universidades/uba.png",
      alt: "UBA MOOCs",
      title: "Universidad de Buenos Aires (UBA) – MOOCs",
      url: "https://www.instagram.com/p/C820A5zhVeS/",
      desc: "Ofertas de cursos abiertos y contenidos formativos de la UBA.",
      country: "Argentina",
    },
    {
      img: "images/universidades/unc.png",
      alt: "UNC cursos gratuitos",
      title: "Universidad Nacional de Córdoba – Cursos gratuitos",
      url: "https://www.unc.edu.ar/direcci%C3%B3n-de-graduados/cursos-gratuitos",
      desc: "Propuestas de formación gratuitas para comunidad y graduados.",
      country: "Argentina",
    },
    {
      img: "images/universidades/pucp.png",
      alt: "PUCP cursos gratuitos Coursera",
      title: "Pontificia Universidad Católica del Perú (PUCP)",
      url: "https://departamento-comunicaciones.pucp.edu.pe/noticias/conoce-los-cursos-gratuitos-que-ofrece-la-pucp-en-alianza-con-coursera",
      desc: "Cursos gratuitos en alianza con Coursera para fortalecer competencias profesionales.",
      country: "Perú",
    },
    {
      img: "images/universidades/sanmarcos.png",
      alt: "UNMSM Aulas Abiertas",
      title: "Universidad Nacional Mayor de San Marcos – Aulas Abiertas",
      url: "https://unmsm.edu.pe/noticias-y-eventos/noticias/noticia-detalle/unmsm-lanza-aulas-abiertas-clases-magistrales-gratuitas-sobre-inteligencia-artificial-ciberseguridad-y-tecnologia",
      desc: "Clases magistrales gratuitas sobre IA, ciberseguridad y tecnología.",
      country: "Perú",
    },
    {
      img: "images/universidades/uni.png",
      alt: "UNI cursos virtuales gratuitos",
      title: "Universidad Nacional de Ingeniería (UNI) – Cursos virtuales",
      url: "https://www.gob.pe/institucion/uni/noticias/1215141-capacitate-gratis-la-uni-lanza-68-cursos-virtuales-para-fortalecer-tu-perfil-profesional",
      desc: "Capacítate gratis con programas virtuales para fortalecer tu perfil profesional.",
      country: "Perú",
    },
    {
      img: "images/universidades/edx.png",
      alt: "edX cursos de universidades",
      title: "edX – MOOCs de universidades internacionales",
      url: "https://www.edx.org/es",
      desc: "Plataforma global con cursos gratuitos (con opción de certificación de pago) de universidades de prestigio.",
      country: "Recursos Globales",
    },
    {
      img: "images/universidades/khan.png",
      alt: "Khan Academy en español",
      title: "Khan Academy (en español)",
      url: "https://es.khanacademy.org/",
      desc: "Recursos gratuitos y estructurados para aprender matemáticas, ciencias, informática y más.",
      country: "Recursos Globales",
    },
    {
      img: "images/universidades/ibs.png",
      alt: "IEBS School cursos gratuitos",
      title: "IEBS School – Cursos gratuitos online",
      url: "https://www.iebschool.com/hub/cursos-gratuitos-online-gratis-bonificados/",
      desc: "Cursos gratis en marketing digital, innovación, emprendimiento y transformación digital, orientados a profesionales.",
      country: "Recursos Globales",
    },
  ];

  return (
    <section className="w-full py-16 px-4 font-inter bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center">
          Guía para Estudiar Gratis
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mt-4 mb-8"></div>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-[#4D4643] text-center max-w-5xl mx-auto mb-14">
          En un mundo interconectado, el acceso a educación gratuita y de calidad
          abre oportunidades. Aquí encontrarás universidades e instituciones que
          ofrecen cursos, diplomados, maestrías y recursos gratuitos en español.
        </p>

        {/* GRID 3 POR FILA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((it, idx) => (
            <article
              key={idx}
              className="bg-white shadow-lg overflow-hidden"
            >
              {/* IMAGEN ARRIBA */}
              <div className="w-full h-56 flex items-center justify-center bg-white">
                <img
                  src={it.img}
                  alt={it.alt}
                  className="w-full h-full object-contain p-8"
                />
              </div>

              {/* CONTENIDO */}
              <div className="px-7 py-7">
                <h3 className="font-semibold text-xl leading-snug text-[#4D4643] mb-3">
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {it.title}
                  </a>
                </h3>

                <p className="text-[#4D4643] text-base leading-relaxed mb-6">
                  {it.desc}
                </p>

                {/* META */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#4D4643] opacity-80">
                    {it.country}
                  </span>

                  {it.extraLink?.url && (
                    <a
                      href={it.extraLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#FAAC29] hover:underline"
                    >
                      {it.extraLink.label}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
