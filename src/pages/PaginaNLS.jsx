import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { ImpactoGA5 } from "../components/Neuro Liderazgo/Impacto";
import { HeroNLS } from "../components/Neuro Liderazgo/Activismo";
import { PrincipiosNLS } from "../components/Neuro Liderazgo/PrincipiosNLS";
import { GA5 } from "../components/Neuro Liderazgo/GA5";
import { ImpactoSocial } from "../components/Neuro Liderazgo/ImpactoSocial";
import { CierreConsciente } from "../components/Neuro Liderazgo/CierreConsciente";


 

export const PaginaNLS = () => {
  return (
    <div className="">
      <Navbar />
      <br />
      <br />
      <br />

      <HeroNLS />
      <ImpactoGA5 />
      <PrincipiosNLS />
      <GA5 />
      <ImpactoSocial />
      <CierreConsciente />
 
      <Footer />
    </div>
  );
};
