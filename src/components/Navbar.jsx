import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openAyuda, setOpenAyuda] = useState(false);
  const [openBlogs, setOpenBlogs] = useState(false);
  const location = useLocation();

  return (
    <nav className="border-b border-gray-200 fixed w-full z-20 top-0 bg-white">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-3">
          <img src="images/inisio/Logo.png" className="h-12" alt="Logo" />
        </Link>

        {/* BOTÓN MOBILE */}
        <button
          onClick={() => {
            const next = !isOpen;
            setIsOpen(next);
            if (!next) {
              setOpenAyuda(false);
              setOpenBlogs(false);
            }
          }}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded md:hidden hover:bg-gray-100"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>

        {/* LINKS */}
        <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`}>
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border rounded md:flex-row md:space-x-8 md:mt-0 md:border-0 bg-gray-50 md:bg-white">
            {/* Inicio */}
            <li>
              <Link
                to="/"
                className={`block py-2 px-3 rounded md:p-0 transition
                  ${
                    location.pathname === "/"
                      ? "text-gray-400 cursor-default"
                      : "text-gray-900 hover:bg-gray-100 hover:text-yellow-600 md:hover:bg-transparent"
                  }`}
              >
                Inicio
              </Link>
            </li>

            {/* Ayúdame a Ayudar */}
            <li>
              <Link
                to="/nosotros"
                className={`block py-2 px-3 rounded md:p-0 transition
                  ${
                    location.pathname === "/nosotros"
                      ? "text-gray-400 cursor-default"
                      : "text-gray-900 hover:bg-gray-100 hover:text-yellow-600 md:hover:bg-transparent"
                  }`}
              >
                Ayúdame a Ayudar
              </Link>
            </li>

            {/* Cómo puedo ayudarte */}
            <li className="relative">
              <button
                onClick={() => {
                  setOpenAyuda(!openAyuda);
                  setOpenBlogs(false);
                }}
                className="flex items-center gap-1 w-full py-2 px-3 rounded md:p-0 text-gray-900 hover:bg-gray-100 hover:text-yellow-600 md:hover:bg-transparent"
              >
                Cómo puedo ayudarte
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>

              {openAyuda && (
                <div className="md:absolute md:left-0 md:top-full md:mt-2 w-full md:w-80 bg-white border border-gray-200 shadow-lg rounded z-50">
                  <ul className="p-2 text-sm font-medium text-gray-700">
                    <li>
                      <Link
                        to="/servicios"
                        onClick={() => {
                          setOpenAyuda(false);
                          setOpenBlogs(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Eres Emprendedor o Empresario
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/servicios2"
                        onClick={() => {
                          setOpenAyuda(false);
                          setOpenBlogs(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Eres un CEO de una ONG o Colectivo Humanitario
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/servicios3"
                        onClick={() => {
                          setOpenAyuda(false);
                          setOpenBlogs(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Eres un CEO de un colectivo que luche por causas justas
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </li>

            {/* Eventos */}
            <li>
              <Link
                to="/eventos"
                className={`block py-2 px-3 rounded md:p-0 transition
                  ${
                    location.pathname === "/eventos"
                      ? "text-gray-400 cursor-default"
                      : "text-gray-900 hover:bg-gray-100 hover:text-yellow-600 md:hover:bg-transparent"
                  }`}
              >
                Eventos
              </Link>
            </li>

            {/* Blogs */}
            <li className="relative">
              <button
                onClick={() => {
                  setOpenBlogs(!openBlogs);
                  setOpenAyuda(false);
                }}
                className="flex items-center gap-1 w-full py-2 px-3 rounded md:p-0 text-gray-900 hover:bg-gray-100 hover:text-yellow-600 md:hover:bg-transparent"
              >
                Blogs
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>

              {openBlogs && (
                <div className="md:absolute md:left-0 md:top-full md:mt-2 w-full md:w-72 bg-white border border-gray-200 shadow-lg rounded z-50">
                  <ul className="p-2 text-sm font-medium text-gray-700">
                    <li>
                      <Link
                        to="/universidades"
                        onClick={() => {
                          setOpenBlogs(false);
                          setOpenAyuda(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Universidades y cursos gratis
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/libros"
                        onClick={() => {
                          setOpenBlogs(false);
                          setOpenAyuda(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Libros gratis
                      </Link>
                    </li>
                    <li>
  <Link
    to="/nuevas-conversaciones-alucinantes"
    onClick={() => {
      setOpenBlogs(false);
      setOpenAyuda(false);
      setIsOpen(false);
    }}
    className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
  >
    Nuevas Conversaciones Alucinantes
  </Link>
</li>
                    <li>
                      <Link
                        to="/entrevistas"
                        onClick={() => {
                          setOpenBlogs(false);
                          setOpenAyuda(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Entrevistas y reconocimientos
                      </Link>
                    </li>

                    {/* ✅ NUEVO: Neuroliderazgo */}
                    <li>
                      <Link
                        to="/nls"
                        onClick={() => {
                          setOpenBlogs(false);
                          setOpenAyuda(false);
                          setIsOpen(false);
                        }}
                        className="block p-2 rounded hover:bg-gray-100 hover:text-yellow-600"
                      >
                        Neuroliderazgo Social
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </li>

            {/* Conectemos */}
            <li>
              <Link
                to="/contactos"
                className="block py-2 px-4 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition md:py-1 md:px-4"
              >
                Conectemos
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
