export const GA5 = () => {
  const pasos = [
    {
      number: "01",
      title: "Grupo pequeño",
      text: "Un GA-5 está formado por un mínimo de 5 personas comprometidas con el cambio consciente.",
    },
    {
      number: "02",
      title: "Conciencia compartida",
      text: "El grupo se forma para reflexionar, cuestionar la inercia y romper la hipnosis social.",
    },
    {
      number: "03",
      title: "Acción ética",
      text: "No se trata solo de pensar distinto, sino de actuar con coherencia, ética y responsabilidad social.",
    },
    {
      number: "04",
      title: "Impacto local",
      text: "Cada GA-5 actúa en su entorno inmediato: comunidad, organización, barrio o institución.",
    },
    {
      number: "05",
      title: "Efecto multiplicador",
      text: "Un GA-5 consciente puede inspirar y activar a muchos más, generando cambio real.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-4 font-inter">
      <div className="max-w-6xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-6">
          GA-5 · Grupos de Acción Consciente
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mb-10"></div>

        {/* DESCRIPCIÓN */}
        <p className="text-center text-base md:text-lg text-[#4D4643] max-w-4xl mx-auto mb-14">
          El cambio social no comienza en las masas, comienza en grupos pequeños
          de personas despiertas, conscientes y comprometidas con actuar.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {pasos.map((p, i) => (
            <div
              key={i}
              className="bg-gray-100 p-6 text-center border-b-4 border-[#FAAC29]"
            >
              <span className="text-4xl font-bold text-[#FAAC29] block mb-4">
                {p.number}
              </span>
              <h3 className="text-lg font-semibold text-[#4D4643] mb-3">
                {p.title}
              </h3>
              <p className="text-sm text-[#4D4643] leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-16">
          <a
              href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-[#FAAC29] text-white font-semibold rounded-lg hover:bg-[#e39a20] transition"
          >
            Formar un GA-5
          </a>
        </div>

      </div>
    </section>
  );
};
