export const Controladas = () => {
  const servicios = [
    {
      image: "images/contactanoz/fonofijo.png",
      title: "TELEFONO",
      description: "969 455 631",
    },
    {
      image: "images/contactanoz/fono.png",
      title: "CELULAR: ",
      description: "+51 969 455 631",
    },
    {
      image: "images/contactanoz/correu.png",
      title: "CORREO: ",
      description: "info@maximokinast.com",
    },
    {
      image: "images/contactanoz/ubi.png",
      title: "UBICACIÓN:",
      description:
        "Elias Aguirre 180, Miraflores Playa de Estacionamiento al frente - Elias Aguirre 161 Miraflores",
    },
  ];

  return (
    <div className="w-full bg-gray-100 flex flex-col justify-center items-center relative px-4 py-12 md:p-24">
      {/* Grid responsivo para las tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-5 w-full max-w-5xl">
        {servicios.map((servicio, index) => (
          <div
            key={index}
            className="flex items-center bg-white border border-gray-200 rounded-lg shadow p-5 w-full"
          >
            {/* Contenedor de imagen ajustado */}
            <div className="flex-shrink-0 w-20 sm:w-24 h-20 flex justify-center items-center border-r-2 border-[#DA9546] pr-4">
              <img
                className="max-w-full max-h-full"
                src={servicio.image}
                alt={servicio.title}
              />
            </div>

            {/* Texto a la derecha */}
            <div className="ml-5 min-w-0">
              <h5 className="mb-2 text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                {servicio.title}
              </h5>
              <p className="mb-3 font-normal text-gray-700 break-words">
                {servicio.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
