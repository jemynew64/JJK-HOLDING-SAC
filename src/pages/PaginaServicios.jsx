import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ConsultoriaEmpresarial } from "../components/Servicios/carta1";
import { MiFormaDeTrabajar } from "../components/Servicios/formatrabajo";
import { Misionvision } from "../components/Servicios/unete";



export const PaginaServicios = () => {
  return (
    <>
      <div className="">
        <Navbar /><br /><br /> 
         <ConsultoriaEmpresarial />
 
        <MiFormaDeTrabajar />
        <Misionvision />


        <Footer />
      </div>
    </>
  );
};
