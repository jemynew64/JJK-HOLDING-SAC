export const Presentaciones = () => {
  return (
    <div className="my-10 w-full bg-white flex flex-col justify-center items-center py-5 font-inter">
      <br /><br /><br />

      <div className="w-full max-w-7xl flex flex-col-reverse md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">

        {/* TEXTO */}
        <div className="text-center md:text-left md:w-1/2">
          
          {/* TÍTULO */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Hola, soy{" "}
            <span className="text-yellow-500">Máximo Kinast</span>
          </h2>

          {/* SUBTÍTULO */}
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
            Consultor con amplia experiencia internacional
          </h3>

          {/* TEXTO */}
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Acompaño de forma{" "}
            <span className="font-semibold">gratuita</span> a personas,
            empresas y organizaciones que están comprometidas con generar un{" "}
            <span className="font-semibold">impacto positivo</span> y contribuir
            a la construcción de un mundo mejor.
            <br /><br />
            Integro estrategias de neuromarketing, neuroventas y comunicación
            digital, junto a mi enfoque de{" "}
            <span className="font-semibold">Neuroliderazgo Social</span>, orientado
            a fortalecer la consciencia, la colaboración y el crecimiento
            sostenible de proyectos con propósito.
          </p>

          {/* BOTONES */}
          <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start flex-wrap">
            <a
              href="/eventos"
              className="px-6 py-2 rounded-lg bg-yellow-300 text-gray-900 font-semibold hover:bg-yellow-500 transition"
            >
              Próximo webinar de IA
            </a>
            
            {/* CONVERSEMOS */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=maximokinast@gmail.com&su=Acompa%C3%B1amiento%20gratuito%20con%20impacto%20social&body=Estimado%20M%C3%A1ximo,%0A%0AMi%20nombre%20es%20(Nombre%20y%20apellido)%20y%20represento%20a%20(Proyecto/Empresa/Organizaci%C3%B3n).%0A%0AEstamos%20trabajando%20por%20un%20impacto%20positivo%20en%20(tema%20o%20causa)%20y%20me%20gustar%C3%ADa%20recibir%20tu%20acompa%C3%B1amiento%20gratuito.%0A%0ADatos:%0A-%20Celular:%20_____%0A-%20Ciudad/Pa%C3%ADs:%20_____%0A-%20Organizaci%C3%B3n:%20_____%0A%0AGracias%20por%20tu%20tiempo.%0A%0ASaludos,%0A(Nombre)"
              className="px-6 py-2 rounded-lg bg-orange-300 text-black font-semibold hover:bg-orange-600 transition"
            >
              Conversemos
            </a>

            {/* TRAYECTORIA */}
            <a
              href="/nosotros"
              className="px-6 py-2 rounded-lg bg-yellow-300 text-gray-900 font-semibold hover:bg-yellow-500 transition"
            >
              Conoce mi trayectoria
            </a>

            {/* UNIRSE */}
            <a
              href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
              className="px-6 py-2 rounded-lg bg-blue-200 text-gray-900 font-semibold hover:bg-blue-500 transition"
            >
              Únete al movimiento
            </a>

          </div>
        </div>

        {/* IMAGEN */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img
            className="w-full max-w-sm md:max-w-md lg:max-w-lg"
            src="images/inisio/fotico.png"
            alt="Acerca de Máximo Kinast"
          />
        </div>

      </div>
    </div>
  );
};
