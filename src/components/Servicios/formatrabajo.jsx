export const MiFormaDeTrabajar = () => {
  const items = [
    {
      image: "images/servicioz/1.png",
      title: "Escucha activa",
      description:
        "Comprender primero la realidad de cada persona u organización.",
    },
    {
      image: "images/servicioz/2.png",
      title: "Impacto sostenible",
      description: "Resultados que se mantengan en el tiempo.",
    },
    {
      image: "images/servicioz/3.png",
      title: "Enfoque humano",
      description: "Las personas están siempre en el centro de las decisiones.",
    },
    {
      image: "images/servicioz/4.png",
      title: "Experiencia práctica",
      description:
        "Soluciones basadas en años de trabajo real, no solo teoría.",
    },
  ];

  return (
    <div className="w-full bg-gray-100 flex flex-col justify-center items-center py-24 px-4 font-inter">
      <div className="w-full max-w-7xl">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-14">
          Mi forma de trabajar
        </h2>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden shadow bg-[#A7DEEA]"
            >
              {/* IMAGEN ARRIBA (ocupa toda la parte superior) */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-44 object-cover"
              />

              {/* CONTENIDO (alineado a la izquierda) */}
              <div className="px-6 py-6 text-left">
                <h3 className="text-xl font-semibold text-[#000000] mb-3">
                  {item.title}
                </h3>

                <p className="text-base text-[#000000] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
