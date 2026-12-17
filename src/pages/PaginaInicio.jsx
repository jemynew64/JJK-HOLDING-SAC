
import { Presentaciones } from "../components/Inicio/Presentacion";
import { Contactanos } from "../components/Inicio/Contactanos";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { Acercademi } from "../components/Inicio/Massobremi";
import { Ayudarte } from "../components/Inicio/Puedoayudarte";
import { PorqueTrabajarConmigo } from "../components/Inicio/Controladas";
import { EventosYAportes } from "../components/Inicio/Eventosaporte";
 


export const PaginaInicio = () => {
  return (
    <div className="">
      <Navbar />
      <Presentaciones />
 
      <Ayudarte />
      <br />
      <Acercademi />
      <br /><br />
      <PorqueTrabajarConmigo />
      <EventosYAportes />
      <Contactanos />
      <Footer />
    </div>
  );
};
