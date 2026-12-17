import { Mapa } from "../components/Contactame/Mapa";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Contacto } from "../components/Contactame/Contacto";
import { Controladas } from "../components/Contactame/fourcards";

export const PaginaContactanos = () => {
  return (
    <>
      <Navbar />      <br />      <br />      <br />
      <Contacto />
      <Controladas />

      <Mapa />
      <Footer />
    </>
  );
};
