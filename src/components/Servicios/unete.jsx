import { Link } from "react-router-dom";

export const Misionvision = () => {
  return (
    <div
      className="w-full flex flex-col justify-center items-center py-16"
      style={{
        backgroundImage: "url('images/servicioz/fondiu.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <br /><br />

      {/* GRID MÁS ANCHO Y CON MÁS GAP */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-12 px-6">

        {/* CARD 1 */}
        <div className="bg-white shadow-xl flex flex-col min-h-[460px]">
          <div className="p-10 flex-1">
            <div className="flex justify-center mb-6">
              <img
                src="images/servicioz/emprendedor.png"
                alt="Emprendedores"
                className="w-28 h-28 object-contain"
              />
            </div>

            <h3 className="text-2xl font-semibold text-center mb-6 text-[#575A66]">
              Emprendedores y empresarios
            </h3>

            <p className="text-lg text-center text-[#A6A7AC] leading-relaxed">
              Personas que buscan ordenar, fortalecer y hacer crecer sus proyectos.
            </p>
          </div>

<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=maximokinast@gmail.com&su=Colaboración%20estratégica%20para%20fortalecer%20mi%20proyecto&body=Hola%20Máximo,%0A%0AMi%20nombre%20es%20______%20y%20soy%20emprendedor/empresario.%0AActualmente%20estoy%20buscando%20ordenar,%20fortalecer%20y%20hacer%20crecer%20mi%20proyecto%20de%20manera%20estratégica%20y%20sostenible.%0A%0AMe%20gustaría%20conversar%20contigo%20para%20explorar%20una%20posible%20guía%20o%20acompañamiento%20que%20me%20ayude%20a%20tomar%20mejores%20decisiones%20y%20generar%20un%20impacto%20real%20en%20mi%20negocio.%0A%0AQuedo%20atento/a%20a%20tu%20disponibilidad.%0A%0AMuchas%20gracias%20por%20tu%20tiempo.%0A%0ASaludos,%0A______"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full text-center py-5 text-white font-semibold text-lg block"
  style={{ backgroundColor: "#FAAC29" }}
>
  ¿Listo para crecer de verdad?
</a>

        </div>

        {/* CARD 2 */}
        <div className="bg-white shadow-xl flex flex-col min-h-[460px]">
          <div className="p-10 flex-1">
            <div className="flex justify-center mb-6">
              <img
                src="images/servicioz/edificio.png"
                alt="ONG"
                className="w-28 h-28 object-contain"
              />
            </div>

            <h3 className="text-2xl font-semibold text-center mb-6 text-[#575A66]">
              Organizaciones sociales y ONG
            </h3>

            <p className="text-lg text-center text-[#A6A7AC] leading-relaxed">
              Entidades comprometidas con el impacto social y el desarrollo humano.
            </p>
          </div>

<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=maximokinast@gmail.com&su=Acompañamiento%20estratégico%20para%20fortalecer%20el%20impacto%20de%20nuestra%20organización&body=Hola%20Máximo,%0A%0AMi%20nombre%20es%20________________________%20y%20soy%20________________________%20de%20la%20organización%20________________________.%0ANuestra%20organización%20trabaja%20en%20el%20ámbito%20de%20________________________%20y%20está%20comprometida%20con%20el%20impacto%20social%20y%20el%20desarrollo%20humano.%0A%0AActualmente%20buscamos%20fortalecer%20nuestro%20liderazgo,%20ordenar%20nuestros%20procesos%20y%20mejorar%20nuestros%20resultados,%20manteniendo%20siempre%20nuestro%20enfoque%20humano%20y%20social.%0A%0AMe%20gustaría%20conversar%20contigo%20para%20explorar%20un%20posible%20acompañamiento%20estratégico%20que%20nos%20ayude%20a%20alinear%20nuestra%20visión,%20nuestras%20acciones%20y%20nuestro%20impacto.%0A%0AQuedo%20atento/a%20a%20tu%20disponibilidad.%0A%0AMuchas%20gracias%20por%20tu%20tiempo.%0A%0ASaludos,%0A________________________"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full text-center py-5 text-white font-semibold text-lg block"
  style={{ backgroundColor: "#FAAC29" }}
>
  ¿Listo para liderar con resultados?
</a>

        </div>

        {/* CARD 3 */}
        <div className="bg-white shadow-xl flex flex-col min-h-[460px]">
          <div className="p-14 flex-1">
            <div className="flex justify-center mb-6">
              <img
                src="images/servicioz/colaboracion.png"
                alt="Comunidades"
                className="w-28 h-28 object-contain"
              />
            </div>

            <h3 className="text-2xl font-semibold text-center mb-6 text-[#575A66]">
              Colectivos y comunidades
            </h3>

            <p className="text-lg text-center text-[#A6A7AC] leading-relaxed">
              Grupos que trabajan por causas justas y necesitan visibilidad y estrategia.
            </p>
          </div>

<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=maximokinast@gmail.com&su=Colaboración%20para%20impulsar%20una%20causa%20justa&body=Hola%20Máximo,%0A%0AMi%20nombre%20es%20________________________%20y%20formo%20parte%20del%20colectivo/comunidad%20________________________.%0ANuestro%20colectivo%20trabaja%20por%20la%20causa%20de%20________________________%20y%20busca%20generar%20un%20impacto%20positivo%20y%20sostenible%20en%20la%20sociedad.%0A%0AActualmente%20sentimos%20la%20necesidad%20de%20mejorar%20nuestra%20visibilidad,%20ordenar%20nuestras%20ideas%20y%20definir%20una%20estrategia%20clara%20que%20nos%20permita%20crecer%20y%20llegar%20a%20más%20personas,%20sin%20perder%20nuestros%20valores.%0A%0ANos%20gustaría%20conversar%20contigo%20para%20explorar%20una%20posible%20colaboración%20o%20acompañamiento%20estratégico.%0A%0AQuedamos%20atentos/as%20a%20tu%20disponibilidad.%0A%0AMuchas%20gracias%20por%20tu%20tiempo.%0A%0ASaludos,%0A________________________"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full text-center py-5 text-white font-semibold text-lg block"
  style={{ backgroundColor: "#FAAC29" }}
>
  Únete al cambio conmigo
</a>

        </div>

      </div>

      <br /><br />
    </div>
  );
};
