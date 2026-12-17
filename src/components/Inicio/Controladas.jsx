export const PorqueTrabajarConmigo = () => {
  const beneficios = [
    {
      image: "images/inisio/relog.png",
      title: "Ahorrarás tiempo",
      description:
        "Resultados más claros y rápidos, enfocados en lo que realmente importa.",
    },
    {
      image: "images/inisio/arco.png",
      title: "Cumplirás tus objetivos",
      description: "Estrategias claras orientadas a resultados reales.",
    },
    {
      image: "images/inisio/correr.png",
      title: "Tendrás más apoyo",
      description:
        "Atrae personas comprometidas y construye comunidades sólidas.",
    },
    {
      image: "images/inisio/trofeo.png",
      title: "Aumentarás tus logros",
      description:
        "Conecta emocionalmente con tu público y mejora el impacto de tus acciones.",
    },
  ];

  return (
    <section className="w-full bg-gray-100 flex flex-col items-center py-16 px-4">
      <br />
      {/* TÍTULO + LÍNEA */}
      <div className="w-full max-w-7xl mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-left">
          ¿Por qué trabajar conmigo?
        </h2>
        <div className="mt-3 w-16 h-1 bg-yellow-500"></div>
      </div>

      {/* GRID DE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        {beneficios.map((item, index) => (
          <div
            key={index}
            className="flex items-center bg-white border border-gray-200 shadow p-6"
          >
            {/* IMAGEN */}
            <div className="flex-shrink-0 w-20 h-20 flex justify-center items-center border-r-2 border-yellow-500 pr-4">
              <img
                className="max-w-full max-h-full"
                src={item.image}
                alt={item.title}
              />
            </div>

            {/* TEXTO */}
            <div className="ml-5">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {item.title}
              </h3>
              <p className="text-gray-800">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div><br />
    </section>
  );
};
