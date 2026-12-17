import { Link } from "react-router-dom";

export const Ayudarte = () => {
  const servicios = [
    {
      image: "images/inisio/neuromkt.png",
      title: "Neuromarketing",
      description:
        "Comprender cómo funcionan las emociones en la toma de decisiones permite comunicar mejor y generar mayor impacto.",
      path: "/nosotros",
    },
    {
      image: "images/inisio/neuroventas.png",
      title: "Neuroventas",
      description:
        "La ciencia aplicada a la venta para conectar con las emociones y lograr resultados de manera ética.",
      path: "/nosotros",
    },
    {
      image: "images/inisio/mktdig.png",
      title: "Marketing Digital",
      description:
        "Construcción de un ecosistema digital que permita existir, comunicar y crecer en el mundo actual.",
      path: "/nosotros",
    },
  ];

  return (
    <div className="w-full bg-gray-100 flex flex-col justify-center items-center py-14">
      
      {/* TÍTULO + TEXTO */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
        ¿En qué puedo ayudarte?
      </h2>

      <p className="mt-4 mb-10 text-base md:text-lg text-gray-700 text-center max-w-3xl px-4">
        Trabajo con personas y organizaciones que buscan mejorar sus resultados,
        fortalecer su mensaje y conectar de forma auténtica con su público.
      </p>

      {/* GRID DE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 w-full max-w-7xl">
        {servicios.map((servicio, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 shadow hover:shadow-md transition flex flex-col h-full"
          ><br />
            <Link to={servicio.path}>
              <img
                className="w-full h-48 object-contain p-6"
                src={servicio.image}
                alt={servicio.title}
              />
            </Link>

            {/* CONTENIDO */}
            <div className="p-6 text-center flex flex-col h-full">
              <Link to={servicio.path}>
                <h5 className="mb-4 text-2xl font-semibold tracking-tight text-gray-900">
                  {servicio.title}
                </h5>
              </Link>

              <p className="mb-6 font-normal text-gray-700">
                {servicio.description}
              </p>

              {/* BOTÓN ALINEADO ABAJO Y COMPACTO */}
              <Link
                to={servicio.path}
                className="mt-auto self-center inline-flex items-center justify-center
                           px-5 py-2 text-sm font-semibold
                           text-white bg-yellow-500 rounded-none
                           hover:bg-yellow-600 transition"
              >
                VER MÁS
                <svg
                  className="w-3.5 h-3.5 ms-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
