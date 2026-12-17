import { Link } from "react-router-dom";

export const ImpactoGA5 = () => {
  const cards = [
    {
      image: "images/inisio/grupo.png",
      title: "Forma tu GA-5",
      description:
        "Un GA-5 es un grupo pequeño (5 personas) que se reúne para dialogar, observar patrones y recuperar libertad mental a través de acciones concretas.",
    },
    {
      image: "images/inisio/transformacion.png",
      title: "Transformación real",
      description:
        "Pasamos de la inercia a la consciencia: del automatismo a la elección. No es teoría: es práctica, reflexión y cambio aplicable al día a día.",
    },
    {
      image: "images/inisio/impacto.png",
      title: "Impacto social",
      description:
        "Cuando las personas se ordenan internamente, se ordena lo colectivo. El cambio empieza en lo humano y se expande hacia la familia, comunidad y sociedad.",
    },
  ];

  return (
    <section className="w-full  py-20 px-4 font-inter">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center">
          Neuroliderazgo Social en acción
        </h2>

        {/* LÍNEA DECORATIVA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mt-4 mb-8"></div>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-[#4D4643] text-center max-w-4xl mx-auto mb-14 leading-relaxed">
          El Neuroliderazgo Social no es una charla ni una teoría: es una práctica
          de consciencia aplicada. Se vive en pequeños grupos que dialogan,
          cuestionan patrones, recuperan libertad mental y transforman su entorno
          desde acciones reales y sostenibles.
        </p>

        {/* CARDS (1 fila en desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {cards.map((c, idx) => (
            <article
              key={idx}
              className="bg-white shadow-lg overflow-hidden rounded-xl"
            >
              {/* IMAGEN ARRIBA */}
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-56 object-cover"
              />

              {/* CONTENIDO */}
              <div className="p-8">
                <h3 className="text-xl md:text-2xl font-semibold text-[#575A66] mb-4">
                  {c.title}
                </h3>
                <p className="text-base md:text-lg text-[#A6A7AC] leading-relaxed">
                  {c.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-14">
          <a
    href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-lg text-white font-semibold text-lg shadow-md"
            style={{ backgroundColor: "#FAAC29" }}
          >
            Forma tu GA-5 hoy
          </a>

          <Link
            to="/eventos"
            className="px-8 py-3 rounded-lg bg-white text-[#4D4643] font-semibold text-lg shadow-md border border-gray-200 hover:bg-gray-50 transition text-center"
          >
            Ver eventos realizados
          </Link>
        </div>
      </div>
    </section>
  );
};
