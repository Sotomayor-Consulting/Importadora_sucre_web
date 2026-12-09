import { defineVilla } from './src/config/define.ts';

const paperRollsPhoto = {
  image: 'onlipaper.jpeg',
  alt: { es: 'Cuatro rollos de papel para plotter de distintos tamaños', en: 'Four rolls of plotter paper in different sizes' },
};

export const villa = defineVilla({
  site: {
    // Cambia esta dirección por el dominio real al publicar.
    url: 'https://importadora-sucre.example.com',
    demoNotice: {
      es: 'Las imágenes y los formatos del catálogo son referenciales. La disponibilidad y las condiciones comerciales se confirman al cotizar.',
      en: 'Catalog images and formats are for reference. Availability and commercial terms are confirmed with your quote.',
    },
  },
  languages: {
    default: 'es',
    active: ['es', 'en'],
  },
  features: { calendar: false, structuredData: false },
  theme: {
    fonts: {
      heading: "'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif",
      body: "'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    },
  },
  sections: {
    house: true,
    faq: true,
    gallery: true,
    bedrooms: true,
    amenities: true,
    area: true,
    rates: true,
    reviews: true,
    availability: true,
    booking: true,
    rules: true,
  },
  property: {
    name: 'Importadora Sucre',
    id: 'importadora-sucre',
    tagline: {
      es: 'Importadora de insumos para la industria textil.',
      en: 'Importer of supplies for the textile industry.',
    },
  },
  contact: {
    email: 'info@importadorasucre.ec',
    phone: '+593 96 884 4557',
    whatsapp: '',
  },
  seo: {
    title: {
      es: 'Importadora Sucre | Insumos para la industria textil',
      en: 'Importadora Sucre | Supplies for the textile industry',
    },
    description: {
      es: 'Importamos papel para plotter, tintas y spray para la industria textil.',
      en: 'We import plotter paper, inks and sprays for the textile industry.',
    },
  },
  hero: {
    video: 'video_hero.mp4',
    image: 'fondo_portada.png',
    imageAlt: {
      es: 'Logotipo de Importadora Sucre',
      en: 'Importadora Sucre logo',
    },
    eyebrow: {
      es: 'Insumos para la industria textil',
      en: 'Supplies for the textile industry',
    },
    title: {
      es: 'Importadora *Sucre*',
      en: 'Importadora *Sucre*',
    },
  },

  // La sección de productos usa el bloque «house» de la plantilla.
  house: {
    navLabel: { es: 'Productos', en: 'Products' },
    eyebrow: { es: 'Nuestros productos', en: 'Our products' },
    title: { es: 'Papel para plotter, tintas y spray', en: 'Plotter paper, inks and sprays' },
    images: [ 'chicav1.jpeg', 'productos-general.jpeg'],
    imageAlts: [
      { es: 'Rollo de papel para plotter, cartucho de tinta y envase de spray', en: 'Roll of plotter paper, ink cartridge, and spray can' },
      { es: 'Trabajadora trazando un patrón junto a un plotter en un taller textil', en: 'Worker tracing a pattern next to a plotter in a textile workshop' },
    ],
    intro: {
      es: 'En Importadora Sucre nos dedicamos a la importación de insumos para la industria textil.',
      en: 'At Importadora Sucre, we import supplies for the textile industry.',
    },
    highlights: [
      {
        title: { es: 'Papel para plotter', en: 'Plotter paper' },
        text: {
          es: 'Papel para imprimir trazos y patrones con plotter.',
          en: 'Paper for printing textile layouts and patterns with a plotter.',
        },
      },
      {
        title: { es: 'Tintas', en: 'Inks' },
        text: {
          es: 'Tintas para los procesos de impresión de la industria textil.',
          en: 'Inks for printing processes in the textile industry.',
        },
      },
      {
        title: { es: 'Spray', en: 'Sprays' },
        text: {
          es: 'Insumos en presentación de spray para uso en la industria textil.',
          en: 'Spray products for use in the textile industry.',
        },
      },
    ],
  },
  // Textos comerciales para las secciones originales de la plantilla.
  storefront: {
    trust: [
      { es: 'Insumos para talleres y producción textil', en: 'Supplies for workshops and textile production' },
      { es: 'Pedidos por volumen', en: 'Bulk orders' },
      { es: 'Cotizaciones según el pedido', en: 'Quotes based on your order' },
    ],
      gallery: {
        navLabel: { es: 'Catálogo', en: 'Catalog' },
        eyebrow: { es: 'Catálogo visual', en: 'Visual catalog' },
        title: { es: 'Tres líneas de insumos', en: 'Three supply lines' },
         intro: { es: 'Imágenes de referencia de cada familia de productos.', en: 'Reference images for each product family.' },
        items: [
          {
            title: { es: 'Papel para plotter', en: 'Plotter paper' },
             text: { es: 'Rollos para imprimir trazos y patrones de corte.', en: 'Rolls for printing layouts and cutting patterns.' },
             photo: {
               image: 'papelOnly.jpeg',
               alt: { es: 'Rollo de papel blanco para plotter sobre fondo azul', en: 'Roll of white plotter paper against a blue background' },
             },
            illustration: {
              name: 'plotter-paper',
              alt: { es: 'Ilustración de un rollo de papel con líneas de un patrón de corte', en: 'Illustration of a paper roll with cutting pattern lines' },
            },
          },
          {
            title: { es: 'Tintas', en: 'Inks' },
             text: { es: 'Insumos para impresión, según el equipo y el proceso.', en: 'Printing supplies matched to the equipment and process.' },
             photo: {
               image: 'tintaOnly.jpeg',
               alt: { es: 'Cartucho de tinta negro sobre fondo azul', en: 'Black ink cartridge against a blue background' },
             },
            illustration: {
              name: 'textile-ink',
              alt: { es: 'Ilustración de tres botellas de tinta', en: 'Illustration of three ink bottles' },
            },
          },
          {
            title: { es: 'Spray', en: 'Sprays' },
             text: { es: 'Presentaciones en aerosol para distintas tareas del taller.', en: 'Aerosol products for different workshop tasks.' },
             photo: {
               image: 'sprayOnly.jpeg',
               alt: { es: 'Envase de spray rojo y plateado sobre fondo azul', en: 'Red and silver spray can against a blue background' },
             },
            illustration: {
              name: 'textile-spray',
              alt: { es: 'Ilustración de un envase de spray con boquilla', en: 'Illustration of a spray can with a nozzle' },
            },
          },
        ],
      },
      bedrooms: {
        eyebrow: { es: 'Presentaciones', en: 'Formats' },
         title: { es: 'Medidas y formatos de ejemplo', en: 'Sample sizes and formats' },
         images: [
           paperRollsPhoto,
           {
             image: 'productos-general.jpeg',
             alt: { es: 'Rollo de papel para plotter, cartucho de tinta y envase de spray', en: 'Roll of plotter paper, ink cartridge, and spray can' },
           },
         ],
        items: [
          {
            title: { es: 'Rollos de papel', en: 'Paper rolls' },
            reference: { es: 'Anchos de 90, 120 y 160 cm', en: 'Widths of 90, 120 and 160 cm' },
            text: { es: 'Confirma el ancho útil y el diámetro del núcleo de tu plotter.', en: 'Check your plotter’s usable width and core diameter.' },
          },
          {
            title: { es: 'Botellas de tinta', en: 'Ink bottles' },
            reference: { es: '500 ml o 1 L', en: '500 ml or 1 L' },
            text: { es: 'Indica la marca, el modelo y la tecnología de impresión.', en: 'Specify the make, model and printing technology.' },
          },
          {
            title: { es: 'Aerosol', en: 'Aerosol' },
            reference: { es: 'Envase de 400 ml', en: '400 ml can' },
            text: { es: 'Elige la referencia según el material y el tipo de aplicación.', en: 'Select the product based on the material and intended application.' },
          },
        ],
      },
      amenities: {
        navLabel: { es: 'Servicios', en: 'Services' },
        eyebrow: { es: 'Atención comercial', en: 'Sales support' },
        title: { es: 'Apoyo para preparar tu pedido', en: 'Help planning your order' },
        items: [
          { title: { es: 'Selección de insumos', en: 'Product selection' }, text: { es: 'Revisamos medidas, equipo y uso para orientar la consulta.', en: 'We review sizes, equipment and intended use to guide your inquiry.' } },
          { title: { es: 'Pedidos por volumen', en: 'Bulk orders' }, text: { es: 'Solicita una cotización por caja, lote o pedido recurrente.', en: 'Request a quote by case, batch or recurring order.' } },
          { title: { es: 'Reposición programada', en: 'Scheduled replenishment' }, text: { es: 'Comparte tu consumo mensual para estimar un pedido de reposición.', en: 'Share your monthly usage to estimate a replenishment order.' } },
        ],
      },
      area: {
        navLabel: { es: 'Entregas', en: 'Delivery' },
        eyebrow: { es: 'Logística', en: 'Logistics' },
         title: { es: 'Opciones de entrega', en: 'Delivery options' },
         images: [
           {
             image: 'chicav1.jpeg',
             alt: { es: 'Trabajadora trazando un patrón junto a un plotter en un taller textil', en: 'Worker tracing a pattern next to a plotter in a textile workshop' },
           },
           paperRollsPhoto,
         ],
        intro: { es: 'Modalidades de ejemplo. Confirma si están disponibles para tu destino al cotizar.', en: 'Sample options. Confirm availability for your destination when requesting a quote.' },
        items: [
          { title: { es: 'Retiro coordinado', en: 'Scheduled pickup' }, text: { es: 'Confirma el punto de retiro y el horario antes de desplazarte.', en: 'Confirm the pickup point and time before travelling.' } },
          { title: { es: 'Despacho local', en: 'Local delivery' }, text: { es: 'Indica tu zona y el volumen del pedido para estimar el costo.', en: 'Provide your area and order volume for a delivery estimate.' } },
          { title: { es: 'Envío a otras ciudades', en: 'Shipping to other cities' }, text: { es: 'Consulta transportistas y restricciones aplicables a aerosoles.', en: 'Ask about carriers and any restrictions on aerosols.' } },
        ],
      },
      rates: {
         navLabel: { es: 'Cómo cotizamos', en: 'How we quote' },
         eyebrow: { es: 'Cotizaciones', en: 'Quotes' },
         title: { es: 'Cada pedido se cotiza a medida', en: 'A quote tailored to your order' },
         intro: {
           es: 'El papel para plotter se cotiza por longitud. El precio puede variar según las medidas, la presentación y la cantidad, por eso lo confirmamos para cada pedido.',
           en: 'Plotter paper is quoted by length. Prices can vary by size, packaging and quantity, so we confirm the price for each order.',
         },
         items: [
           { title: { es: 'Papel para plotter', en: 'Plotter paper' }, reference: { es: 'Por longitud', en: 'By length' }, text: { es: 'Indica el ancho y cuántos metros de papel necesitas.', en: 'Tell us the width and how many metres of paper you need.' } },
           { title: { es: 'Tinta para impresión', en: 'Printing ink' }, reference: { es: 'Por presentación', en: 'By packaging' }, text: { es: 'Indica el modelo del equipo, los colores y la cantidad.', en: 'Tell us the equipment model, colours and quantity.' } },
           { title: { es: 'Spray textil', en: 'Textile spray' }, reference: { es: 'Por presentación', en: 'By packaging' }, text: { es: 'Indica el uso, el tamaño del envase y cuántas unidades necesitas.', en: 'Tell us the intended use, can size and number of units you need.' } },
        ],
      },
      reviews: {
        eyebrow: { es: 'Ejemplos de uso', en: 'Example applications' },
        title: { es: 'Insumos según el tipo de trabajo', en: 'Supplies by type of work' },
        items: [
          { title: { es: 'Taller de confección', en: 'Garment workshop' }, text: { es: 'Papel para imprimir patrones antes de organizar el corte por tallas.', en: 'Paper for printing patterns before organising cutting by size.' } },
          { title: { es: 'Área de impresión', en: 'Print department' }, text: { es: 'Tintas seleccionadas según la tecnología y los consumibles admitidos por el equipo.', en: 'Ink selected according to the machine’s technology and supported consumables.' } },
          { title: { es: 'Mesa de trabajo', en: 'Workstation' }, text: { es: 'Spray seleccionado según la tarea y la compatibilidad con el material.', en: 'Spray selected for the task and checked for compatibility with the material.' } },
        ],
      },
      availability: {
        eyebrow: { es: 'Disponibilidad', en: 'Availability' },
        title: { es: 'Qué confirmar antes de pedir', en: 'What to confirm before ordering' },
        intro: { es: 'La web no muestra existencias en tiempo real. Confirma la referencia, cantidad y fecha de entrega al cotizar.', en: 'This site does not show live stock. Confirm the product, quantity and delivery date when requesting a quote.' },
        items: [
          { title: { es: 'Referencia y medida', en: 'Product and size' }, text: { es: 'Anota el formato y cualquier requisito de compatibilidad.', en: 'Note the format and any compatibility requirements.' } },
          { title: { es: 'Cantidad', en: 'Quantity' }, text: { es: 'Indica cuántos rollos, botellas, envases o cajas necesitas.', en: 'Indicate how many rolls, bottles, cans or cases you need.' } },
          { title: { es: 'Fecha y destino', en: 'Date and destination' }, text: { es: 'Comparte cuándo y dónde necesitas recibir el pedido.', en: 'Share when and where you need to receive the order.' } },
        ],
      },
      rules: {
        eyebrow: { es: 'Condiciones comerciales', en: 'Commercial terms' },
        title: { es: 'Antes de confirmar tu compra', en: 'Before confirming your purchase' },
        items: [
          { title: { es: 'Validez de la cotización', en: 'Quote validity' }, text: { es: 'Toma como referencia la fecha de vigencia indicada en la cotización final.', en: 'Use the validity date stated on the final quote.' } },
          { title: { es: 'Pago y envío', en: 'Payment and shipping' }, text: { es: 'Verifica el total, el medio de pago y el costo de entrega antes de confirmar.', en: 'Check the total, payment method and delivery cost before confirming.' } },
          { title: { es: 'Cambios y devoluciones', en: 'Exchanges and returns' }, text: { es: 'Consulta las condiciones aplicables a la referencia y presentación que deseas comprar.', en: 'Ask which conditions apply to the product and format you plan to buy.' } },
        ],
      },
    quote: {
      navLabel: { es: 'Cotizar', en: 'Get a quote' },
      eyebrow: { es: 'Contacto comercial', en: 'Sales inquiries' },
      title: { es: 'Solicita una cotización', en: 'Request a quote' },
      intro: {
        es: 'Ten a mano el producto, formato, cantidad y ciudad de entrega para que podamos revisar tu pedido.',
        en: 'Have the product, format, quantity and delivery city ready so we can review your order.',
      },
      unavailable: {
        es: 'Los canales de contacto aún no están publicados.',
        en: 'Contact channels have not been published yet.',
      },
      subject: { es: 'Cotización de insumos textiles', en: 'Quote for textile supplies' },
    },
  },
  faq: [
    {
      question: { es: '¿Qué productos ofrece Importadora Sucre?', en: 'What products does Importadora Sucre offer?' },
      answer: {
        es: 'Ofrecemos papel para plotter, tintas y spray.',
        en: 'We offer plotter paper, inks and sprays.',
      },
    },
    {
      question: { es: '¿Qué información necesito para cotizar tintas?', en: 'What information do I need for an ink quote?' },
      answer: {
        es: 'Indica la marca y el modelo del equipo, la tecnología de impresión, los colores y la cantidad.',
        en: 'Specify the equipment brand and model, printing technology, colours and quantity.',
      },
    },
    {
      question: { es: '¿Cómo se cotiza el papel para plotter?', en: 'How is plotter paper quoted?' },
      answer: {
        es: 'Se cotiza por longitud. Indica el ancho y la cantidad de metros que necesitas para confirmar el precio, la disponibilidad y el envío.',
        en: 'It is quoted by length. Tell us the width and number of metres you need so we can confirm the price, availability and shipping.',
      },
    },
  ],
  legal: {
    publisherName: 'Importadora Sucre',
    updated: '2026-12-09',
  },
});
