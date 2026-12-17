export const Contactanos = () => {
  const servicios = [
    {
      image: "images/inisio/telefono.png",
      title: "TELEFONO",
      description: "+51 969 455 631",
    },
    {
      image: "images/inisio/correo.png",
      title: "CORREO ELECTRONICO",
      description: "info@maximokinast.com",
    },
    {
      image: "images/inisio/atencion.png",
      title: "MI COMUNIDAD",
      description: (
        <a
          href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8E6B30] font-semibold hover:underline"
        >
          Haz clic para unirte
        </a>
      ),
    },
  ];

  return (
    <div className="p-16 w-full bg-gray-100 flex flex-col justify-center items-center relative">
      {/* TÍTULO */}
      <div className="w-full max-w-7xl mb-8 text-left">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">CONECTEMOS</h2>
        <hr className="w-32 border-t-4 border-[#E2A029]" />
        <br />
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-10 w-full max-w-7xl">
        {servicios.map((servicio, index) => (
          <div
            key={index}
            className="flex-grow bg-white border border-gray-200 rounded-lg shadow"
          >
            <br />
            <br />        <br />

            <img
              className="rounded-t-lg w-full h-24 object-contain"
              src={servicio.image}
              alt={servicio.title}
            />
            <br />

            <div className="p-5 text-center font-itim">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
                {servicio.title}
              </h5>
              <p className="mb-3 text-lg text-gray-700">
                {servicio.description}
              </p>
            </div>        <br />

          </div>
        ))}
      </div>

      <br />
      <br />

      {/* RECTÁNGULO */}
      <div className="hidden sm:block absolute bottom-0 right-0 w-32 sm:w-48 md:w-64 lg:w-96 h-12 bg-[#E2A029] shadow-lg"></div>
    </div>
  );
};
