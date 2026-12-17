export const Mapa = () => {
  return (
    <div className="bg-[#F4DEB5] text-black text-center relative overflow-hidden flex flex-col items-center justify-center p-16">
      <div className="mb-6">
        <h2 className="text-lg md:text-2xl font-bold">
          Encuéntranos en Google Maps
        </h2>
        <p className="text-sm md:text-base mt-2">
          Encuentra fácilmente nuestra ubicación en Google Maps. Visítanos en
          nuestra oficina para cualquier consulta o reunión.
        </p>
      </div>

      <div className="w-full max-w-4xl">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7801.8211465636705!2d-77.03465!3d-12.118271!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c83d444f9753%3A0x8255648301793661!2sEl%C3%ADas%20Aguirre%20180%2C%20Miraflores%2015074!5e0!3m2!1ses-419!2spe!4v1767753208161!5m2!1ses-419!2spe"
          width="100%"
          height="400"
          className="rounded-lg shadow-lg"
          style={{ border: "0" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};
