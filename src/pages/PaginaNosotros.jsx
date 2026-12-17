import { Navbar } from "../components/Navbar";
import { SobreNosotros } from "../components/Ayudame/Sobrenosotros";
import { Footer } from "../components/Footer";
import { LineaDeTiempo } from "../components/Ayudame/linea";
import { LoQueAprendi } from "../components/Ayudame/aprendido";
import { EntidadesColaboro } from "../components/Ayudame/entidades";


export const PaginaNosotros = () => {
  return (
    <>
      <Navbar /><br /><br /><br />
      <SobreNosotros />
      <LineaDeTiempo />
      <LoQueAprendi />
      <EntidadesColaboro />
      <Footer />
    </>
  );
};
