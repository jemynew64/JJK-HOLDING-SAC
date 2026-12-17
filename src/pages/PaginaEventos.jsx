
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

import { EventosRealizados } from "../components/Eventos/lista";

export const PaginaEventos = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24">
        <EventosRealizados />
      </div>
      <Footer />
    </>
  );
};
