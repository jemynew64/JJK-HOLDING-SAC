import {defineField, defineType} from 'sanity'

export const publicacionType = defineType({
  name: 'publicacion',
  title: 'Publicaciones',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'slug',
      title: 'URL / Slug',
      type: 'slug',
      description:
        'Se genera a partir del título. Se utilizará para abrir la publicación individual.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          {title: 'Artículo', value: 'Articulo'},
          {title: 'Entrevista', value: 'Entrevista'},
          {title: 'Reconocimiento', value: 'Reconocimiento'},
          {title: 'Conferencia', value: 'Conferencia'},
          {title: 'Eventos', value: 'Eventos'},
          {title: 'Actualidad', value: 'Actualidad'},
          {title: 'Emprender', value: 'Emprender'},
          {title: 'Opinión / Comentario', value: 'Opinion'},
          {title: 'Novedad', value: 'Novedad'},
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'mainImage',
      title: 'Imagen principal',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          description:
            'Descripción breve de la imagen para accesibilidad.',
        }),
      ],
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'excerpt',
      title: 'Resumen',
      type: 'text',
      rows: 4,
      description:
        'Texto corto que aparecerá en la tarjeta antes de entrar a la publicación.',
    }),

    defineField({
      name: 'body',
      title: 'Contenido del artículo',
      type: 'array',
      description:
        'Utiliza este campo cuando la publicación tenga contenido completo dentro de la web.',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Título 2', value: 'h2'},
            {title: 'Título 3', value: 'h3'},
            {title: 'Cita', value: 'blockquote'},
          ],

          marks: {
            decorators: [
              {title: 'Negrita', value: 'strong'},
              {title: 'Cursiva', value: 'em'},
              {title: 'Subrayado', value: 'underline'},
            ],

            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Enlace',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                  },
                  {
                    name: 'blank',
                    type: 'boolean',
                    title: 'Abrir en nueva pestaña',
                    initialValue: true,
                  },
                ],
              },
            ],
          },
        },

        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'author',
      title: 'Autor',
      type: 'string',
      initialValue: 'Máximo Kinast',
    }),

    defineField({
      name: 'source',
      title: 'Fuente / Medio',
      type: 'string',
      description:
        'Ejemplo: Cámara de Comercio de Lima, Buen Punto, YouTube, etc.',
    }),

    defineField({
      name: 'sourceImage',
      title: 'Logo de la fuente',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'externalUrl',
      title: 'Enlace externo',
      type: 'url',
      description:
        'Úsalo cuando la entrevista o publicación se encuentre en otra página, YouTube, Facebook, etc.',
    }),

    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'featured',
      title: 'Publicación destacada',
      type: 'boolean',
      description:
        'Actívalo si deseas destacar esta publicación en la página.',
      initialValue: false,
    }),
  ],

  orderings: [
    {
      title: 'Más recientes primero',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Más antiguas primero',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
  ],

  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'mainImage',
      date: 'publishedAt',
    },

    prepare({title, category, media, date}) {
      return {
        title,
        subtitle: `${category || 'Sin categoría'}${
          date
            ? ` · ${new Date(date).toLocaleDateString('es-PE')}`
            : ''
        }`,
        media,
      }
    },
  },
})