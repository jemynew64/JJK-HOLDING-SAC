export const Footer = () => {
  return (
    <footer className="bg-white font-alata">
      <div className="mx-auto w-full max-w-screen-xl p-6 py-8">
        
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 items-start">

          {/* COLUMNA 1: LOGO + REDES */}
          <div className="flex flex-col items-center lg:items-start">
            <img
            src="images/inisio/Logo.png"
              className="h-16 w-auto"
              alt="Máximo Kinast Logo"
            />

            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.facebook.com/neuroventasconmaximokinast/?locale=es_LA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/inisio/facebook.png" alt="Facebook" className="h-8 w-8" />
              </a>

              <a
                href="https://www.linkedin.com/in/maximokinast/?originalSubdomain=pe"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/inisio/linkedin.png" alt="LinkedIn" className="h-8 w-8" />
              </a>

              <a
                href="https://x.com/MaximoKinast?s=20"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/inisio/twitter.png" alt="Twitter" className="h-8 w-8" />
              </a>
            </div>
          </div>

          {/* COLUMNA 2: CONTACTO */}
          <div className="text-center lg:text-left">
            <h2 className="mb-6 text-base font-semibold text-gray-900 uppercase">
              Contáctame
            </h2>

            <ul className="text-gray-700 text-base space-y-4">
              <li>
                <a href="mailto:info@maximokinast.com" className="hover:underline">
                  info@maximokinast.com
                </a>
              </li>

              <li>
                Elias Aguirre 180, Miraflores <br />
                Playa de Estacionamiento al frente<br /><br />
                969 455 631
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: COMUNIDAD */}
          <div className="text-center lg:text-left">
            <h2 className="mb-6 text-base font-bold text-gray-900 uppercase">
              Únete a nuestra comunidad
            </h2>

            <p className="text-gray-700 text-base mb-4">
              El cambio que necesitas está a un click, <br />
              con impacto nacional e internacional.
            </p>

            {/* BOTÓN AJUSTADO */}
            <a
              href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-[#D9D9D9] text-black text-sm
                         font-medium rounded-md hover:bg-gray-300 transition"
            >
              Unirse al grupo
            </a>
          </div>
        </div>

        {/* DIVISOR */}
        <hr className="my-4 border-gray-300" />

        {/* COPYRIGHT */}
        <span className="block text-base text-gray-600 text-center sm:text-right">
          © 2025 | Máximo Kinast Avilés | Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
};
