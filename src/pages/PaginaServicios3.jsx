import { Navbar } from "../components/Navbar";

import { Footer } from "../components/Footer";

import { ConferenciasCharlasEventos } from "../components/Servicios/carta3";
import { MiFormaDeTrabajar } from "../components/Servicios/formatrabajo";
import { Misionvision } from "../components/Servicios/unete";



export const PaginaServicios3 = () => {
  return (
    <>
      <div className="">
        <Navbar /><br /><br /> 

        <ConferenciasCharlasEventos />
        <MiFormaDeTrabajar />
        <Misionvision />


        <Footer />
      </div>
    </>
  );
};
