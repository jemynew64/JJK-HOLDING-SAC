import { useEffect, useMemo, useState } from "react";
import { sanityClient } from "../../sanity/client";
import { urlFor } from "../../sanity/image";

const publicacionesAntiguas = [
  {
    img: "images/entrevistas/Auxiliadora.png",
    category: "Eventos",
    title:
      "Con Auxiliadora y José Raúl, Primer Encuentro MLA en Lima realizada el 21 y 22 abril de 2023.",
    href: null,
    authorImg: null,
    author: null,
    dateText: null,
  },
  {
    img: "images/entrevistas/Internacional.png",
    category: "Conferencia",
    title:
      "Conferencia de Máximo Kinast en el I Encuentro Internacional InfoCC, realizado en La Paz (Bolivia) del 28 al 30 de mayo de 2008.",
    href: "images/entrevistas/Información Cambio Ciudadano.pdf",
    authorImg: null,
    author: null,
    dateText: null,
  },
  {
    img: "images/entrevistas/UNMSM.jpeg",
    category: "Conferencia",
    title:
      "Conferencia impartida en la Escuela de Bibliotecología de la UNMSM.",
    href: null,
    authorImg: null,
    author: null,
    dateText: null,
  },
  {
    img: "images/entrevistas/Complutense.png",
    category: "Conferencia",
    title:
      "Conferencia impartida en la Biblioteca de la Universidad Complutense de Madrid",
    href: "https://webs.ucm.es/BUCM/blogs/bibliotecaysociedad/3827.php",
    authorImg: null,
    author: null,
    dateText: null,
  },
  {
    img: "images/entrevistas/clave.png",
    category: "Actualidad",
    title: "La clave del éxito es el absoluto respeto a los clientes.",
    href: "https://lacamara.pe/maximo-kinast-la-clave-del-exito-es-el-absoluto-respeto-a-los-clientes/",
    authorImg: "images/entrevistas/ccl.png",
    author: "Cámara de Comercio de Lima",
    dateText: "11 de Octubre 2021",
  },
  {
    img: "images/entrevistas/84years.png",
    category: "Emprender",
    title: 'Máximo Kinast: "EMPRENDER A LOS 84 AÑOS".',
    href: "https://cclconectados.com/maximo-kinast-emprender-a-los-84-anos/",
    authorImg: "images/entrevistas/conectados.png",
    author: "Cámara de Comercio de Lima | Conectados",
    dateText: "19 de Septiembre 2022",
  },
  {
    img: "images/entrevistas/multi.png",
    category: "Actualidad",
    title:
      'Máximo Kinast: "Si realmente se impone el multiverso, sería una locura generalizada".',
    href: "https://cclconectados.com/maximo-kinast-si-realmente-se-impone-el-metaverso-seria-una-locura-social-generalizada/",
    authorImg: "images/entrevistas/conectados.png",
    author: "Cámara de Comercio de Lima | Conectados",
    dateText: "14 de Junio 2022",
  },
  {
    img: "images/entrevistas/buenpunto.png",
    category: "Actualidad",
    title:
      'Entrevista realizada por Milagros Salinas de jóvenes del milenio en "Buen Punto".',
    href: "https://www.facebook.com/watch/?v=333389915295600",
    authorImg: "images/entrevistas/buenp.png",
    author: "Buen Punto",
    dateText: "29 de Diciembre 2021",
  },
  {
    img: "images/entrevistas/esquimal.png",
    category: "Novedad",
    title: 'Máximo Kinast: "¿Cómo vender un refrigerador a un esquimal?"',
    href: "https://www.youtube.com/watch?v=f2kdgG_8nSQ",
    authorImg: "images/entrevistas/youtube.png",
    author: "Máximo Kinast | Canal Youtube",
    dateText: null,
  },
  {
    img: "images/entrevistas/antofagasta.png",
    category: "Emprender",
    title:
      'En "la Portada" de Antofagasta, Chile, con José Raúl Vaquero, Presidente de la Fundación Ciencias de la Documentación de España.',
    href: null,
    authorImg: null,
    author: null,
    dateText: null,
  },
];

const formatearFecha = (fecha) => {
  if (!fecha) return null;

  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(fecha));
};

export const EntrevistasYReconocimientos = () => {
  const [publicacionesSanity, setPublicacionesSanity] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerPublicaciones = async () => {
      try {
        const query = `
          *[_type == "publicacion"]
          | order(publishedAt desc) {
            _id,
            title,
            "slug": slug.current,
            category,
            mainImage,
            excerpt,
            body,
            author,
            source,
            sourceImage,
            externalUrl,
            publishedAt,
            featured
          }
        `;

        const publicaciones = await sanityClient.fetch(query);

        const publicacionesFormateadas = publicaciones.map((publicacion) => ({
          id: publicacion._id,

          img: publicacion.mainImage
            ? urlFor(publicacion.mainImage)
                .width(900)
                .height(600)
                .fit("crop")
                .auto("format")
                .url()
            : null,

          category: publicacion.category || "Publicación",

          title: publicacion.title,

          href: publicacion.externalUrl || null,

          authorImg: publicacion.sourceImage
            ? urlFor(publicacion.sourceImage)
                .width(100)
                .height(100)
                .fit("max")
                .auto("format")
                .url()
            : null,

          author: publicacion.source || publicacion.author || null,

          dateText: formatearFecha(publicacion.publishedAt),

          slug: publicacion.slug,

          excerpt: publicacion.excerpt,

          featured: publicacion.featured,

          fromSanity: true,
        }));

        setPublicacionesSanity(publicacionesFormateadas);
        setError(null);
      } catch (err) {
        console.error("Error consultando publicaciones de Sanity:", err);
        setError(err);
      }
    };

    obtenerPublicaciones();
  }, []);

  /*
    Durante la migración conservamos las publicaciones antiguas.

    Si una publicación de Sanity tiene el mismo título o la misma URL
    que una publicación antigua, mostramos solamente la de Sanity.
    Así evitamos duplicados.
  */
  const items = useMemo(() => {
    const antiguasSinDuplicados = publicacionesAntiguas.filter(
      (antigua) =>
        !publicacionesSanity.some(
          (nueva) =>
            nueva.title === antigua.title ||
            (nueva.href &&
              antigua.href &&
              nueva.href.toLowerCase() === antigua.href.toLowerCase())
        )
    );

    return [...publicacionesSanity, ...antiguasSinDuplicados];
  }, [publicacionesSanity]);

  return (
    <section className="w-full py-16 px-4 font-inter bg-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center">
          Entrevistas y Reconocimientos
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mt-4 mb-8"></div>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-[#4D4643] text-center max-w-3xl mx-auto mb-14">
          Momentos importantes en mi vida.
        </p>

        {/* ERROR SILENCIOSO */}
        {error && import.meta.env.DEV && (
          <div className="mb-8 border border-red-200 bg-red-50 text-red-700 px-5 py-4 rounded-lg">
            No se pudieron cargar las publicaciones de Sanity.
            Revisa la consola del navegador.
          </div>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.map((it, idx) => (
            <article
              key={it.id || `${it.title}-${idx}`}
              className="bg-white shadow-lg overflow-hidden rounded-lg"
            >
              {/* IMAGEN */}
              {it.img && (
                <div className="w-full h-56">
                  <img
                    src={it.img}
                    alt={it.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
              )}

              {/* CONTENIDO */}
              <div className="px-7 py-7">
                {/* CATEGORÍA */}
                <p className="text-sm font-medium text-[#A6A7AC] mb-3">
                  {it.category}
                </p>

                {/* TÍTULO */}
                <h3 className="font-semibold text-lg md:text-xl leading-snug text-[#4D4643] mb-5">
                  {it.href ? (
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {it.title}
                    </a>
                  ) : (
                    <span>{it.title}</span>
                  )}
                </h3>

                {/* RESUMEN DE SANITY */}
                {it.excerpt && (
                  <p className="text-[#4D4643] text-base leading-relaxed mb-5">
                    {it.excerpt}
                  </p>
                )}

                {/* META */}
                {(it.author || it.dateText || it.authorImg) && (
                  <div className="flex items-center gap-3">
                    {it.authorImg && (
                      <img
                        src={it.authorImg}
                        alt={it.author || "Fuente"}
                        className="w-10 h-10 object-contain"
                      />
                    )}

                    <div>
                      {it.author && (
                        <p className="text-sm font-medium text-[#4D4643]">
                          {it.author}
                        </p>
                      )}

                      {it.dateText && (
                        <p className="text-sm text-[#A6A7AC] capitalize">
                          {it.dateText}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};