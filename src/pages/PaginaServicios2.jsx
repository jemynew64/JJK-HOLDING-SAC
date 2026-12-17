import { Navbar } from "../components/Navbar";

import { Footer } from "../components/Footer";

import { AnalisisDiagnostico } from "../components/Servicios/carta2";

import { MiFormaDeTrabajar } from "../components/Servicios/formatrabajo";
import { Misionvision } from "../components/Servicios/unete";



export const PaginaServicios2 = () => {
  return (
    <>
      <div className="">
        <Navbar /><br /><br /> 

        <AnalisisDiagnostico />

        <MiFormaDeTrabajar />
        <Misionvision />


        <Footer />
      </div>
    </>
  );
};
