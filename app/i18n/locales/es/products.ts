import type { ProductsMessages } from '../../types';

export const productsText: ProductsMessages = {
  nodupe: {
    category: 'Limpiador de archivos duplicados',
    platform: 'Escritorio de Windows',
    seoTitle: 'NoDupe: limpiador de archivos duplicados para Windows',
    seoDescription:
      'NoDupe encuentra archivos duplicados y similares en Windows, fusiona carpetas con un plan que revisas antes y limpia con Papelera de reciclaje y una red de seguridad para deshacer. Prueba gratuita.',
    headline: 'Encuentra archivos duplicados sin convertir la limpieza en una adivinanza.',
    shortPitch:
      'NoDupe encuentra duplicados exactos, archivos similares y fotos editadas, y te ayuda a limpiar o fusionar carpetas con un plan que revisas antes.',
    moat: {
      title: 'Encuentra duplicados, compara archivos similares y limpia con revisión.',
      detail:
        'NoDupe está hecho para quienes necesitan más que una lista de nombres de archivo iguales. Encuentra duplicados idénticos byte a byte, detecta medios y documentos similares, explica por qué se recomienda conservar un archivo y mantiene las decisiones de limpieza revisables.',
      proofLabel: 'Detección exacta, similar y profunda',
    },
    metrics: [
      { label: 'Modos de detección', value: 'Exacto, Similar, Profundo' },
      { label: 'Ideal para', value: 'Fotos, medios, documentos, copias de seguridad' },
      { label: 'Modelo de limpieza', value: 'Revisar primero, recuperar si hace falta' },
    ],
    highlights: [
      'Encuentra rápido duplicados idénticos byte a byte con el modo Exacto y luego profundiza con Similar y Profundo',
      'Detecta fotos similares y editadas, audio y vídeo recodificados y documentos con el mismo contenido',
      'Fusiona copias de seguridad desordenadas en una sola biblioteca con Consolidar carpetas y un plan que revisas antes',
      'Revisa vistas previas, detalles de archivo y recomendaciones de conservación con su motivo antes de limpiar',
      'Limpia fotos, vídeos, música, documentos, archivos ZIP, archivos basura y carpetas vacías',
      'Limpia con más seguridad usando la Papelera de reciclaje, Guaranteed Undo opcional, el historial y los registros de auditoría',
    ],
    workflow: [
      {
        title: 'Elige la profundidad del análisis',
        detail:
          'Usa Exacto para la comprobación de duplicados más rápida, Similar para fotos, audio y documentos, o Profundo cuando la biblioteca necesite el análisis más cuidadoso.',
      },
      {
        title: 'Revisa lo encontrado',
        detail:
          'NoDupe agrupa duplicados y archivos similares, muestra vistas previas, explica el método de detección y recomienda qué conservar.',
      },
      {
        title: 'Limpia con una red de seguridad',
        detail:
          'Los archivos van a la Papelera de reciclaje de forma predeterminada, puedes usar Guaranteed Undo para limpiezas de mayor riesgo y consultar el historial después si lo necesitas.',
      },
    ],
    proof: [
      'El modo Exacto compara archivos completos para identificar los que son realmente iguales.',
      'El modo Similar añade la comparación visual de imágenes, audio y contenido de documentos para archivos cuyo formato, tamaño o codificación cambió.',
      'El modo Profundo añade similitud de fotogramas de vídeo, detección de documentos editados, fotos giradas, reflejadas, recortadas o enderezadas, una revisión más laxa de casi duplicados y una Revisión de calidad de fotos opcional.',
      'Las fotos editadas se etiquetan como Girada, Reflejada, Recortada, Inclinada o Más ancha y nunca se seleccionan automáticamente para borrarse.',
      'Las recomendaciones de conservación se explican con motivos concretos, como mejor resolución, nombre de archivo más limpio, archivo más grande, fecha más antigua u orden de ruta.',
      'La limpieza usa la Papelera de reciclaje de forma predeterminada, Guaranteed Undo opcional basado en VSS, historial persistente, diagnósticos de fallos y registros de acciones locales.',
      'El uso empresarial puede incluir registros de auditoría exportables de las acciones de borrado y restauración.',
    ],
    audience: [
      'Usuarios domésticos que consolidan unidades antiguas e importaciones del teléfono',
      'Creadores que limpian bibliotecas de fotos, vídeo y audio',
      'Equipos pequeños que necesitan una limpieza revisable y exportaciones de auditoría',
    ],
    page: {
      eyebrow: 'NoDupe para una limpieza de archivos más segura',
      promise:
        'NoDupe es ante todo un limpiador de duplicados. También ofrece una forma más profunda de explorar fotos similares, medios recodificados, documentos editados, archivos comprimidos y carpetas de copias de seguridad cuando la coincidencia exacta no basta.',
      marketTitle:
        'La limpieza de duplicados empieza por las coincidencias exactas, pero las bibliotecas de archivos reales son más desordenadas.',
      marketCopy:
        'Pocas veces hay una carpeta ordenada con copias evidentes. Hay unidades antiguas, importaciones del teléfono, álbumes exportados, documentos renombrados, vídeos recodificados, archivos ZIP y carpetas de copias de seguridad de historial incierto. NoDupe cubre primero el trabajo clásico de limpiar duplicados y ofrece después herramientas de revisión más potentes para los archivos que requieren más criterio.',
      advantageTitle: 'NoDupe está pensado para encontrar mejor y conservar mejor.',
      advantageCopy:
        'Los modos Exacto, Similar y Profundo comparten el mismo flujo de análisis y las mismas cachés, así que puedes empezar rápido y profundizar cuando haga falta. La aplicación explica qué encontró, por qué recomienda conservar un archivo y dónde el análisis quedó limitado por el formato del archivo o la compatibilidad del equipo.',
      individualUse: {
        title: 'Para limpiar tu almacenamiento personal',
        intro:
          'NoDupe ayuda a limpiar el desorden diario de archivos sin perder las fotos, los vídeos, la música, los documentos y las copias de seguridad que de verdad te importan.',
        points: [
          'Encuentra descargas duplicadas exactas, carpetas copiadas y archivos multimedia repetidos.',
          'Detecta fotos o documentos similares que no son idénticos byte a byte.',
          'Previsualiza archivos, compara detalles y elige qué conservar antes de limpiar.',
        ],
      },
      businessUse: {
        title: 'Para bibliotecas de archivos empresariales',
        intro:
          'NoDupe ofrece a los equipos una forma más controlada de revisar carpetas de proyecto, entregas a clientes, unidades compartidas, trabajo archivado y copias de seguridad repetidas.',
        points: [
          'Usa Consolidar carpetas para fusionar una biblioteca en un único destino, con un plan que revisas antes de copiar o quitar nada.',
          'Consulta qué ya está a salvo, qué hay que copiar y qué requiere una decisión antes de actuar.',
          'Usa el historial local, las vías de recuperación y las exportaciones de auditoría cuando la limpieza deba quedar registrada.',
        ],
      },
      comparison: [
        {
          title: 'Empieza por la verdadera limpieza de duplicados',
          detail:
            'El modo Exacto está hecho para la tarea principal: encontrar archivos realmente idénticos y ayudar a eliminar copias redundantes.',
        },
        {
          title: 'Profundiza cuando lo exacto no basta',
          detail:
            'El modo Similar ayuda con imágenes redimensionadas, audio recodificado y documentos con el mismo contenido. Profundo añade coincidencias de fotogramas de vídeo, versiones editadas de documentos y fotos giradas, reflejadas o recortadas.',
        },
        {
          title: 'Convierte la seguridad en parte del producto',
          detail:
            'NoDupe combina la detección con vistas previas, motivos para conservar, flujos protegidos, limpieza con la Papelera de reciclaje, Guaranteed Undo opcional y registros aptos para auditoría.',
        },
      ],
      coverage: [
        {
          title: 'Archivos duplicados exactos',
          detail:
            'Detección rápida de duplicados mediante el tamaño del archivo, comprobaciones parciales y hashes de archivos completos.',
        },
        {
          title: 'Fotos y medios similares',
          detail:
            'El modo Similar revisa imágenes y audio que pueden haberse redimensionado, renombrado o recodificado. Profundo añade clips de vídeo y fotos que se giraron, reflejaron, recortaron o enderezaron.',
        },
        {
          title: 'Documentos y revisiones',
          detail:
            'Coincidencia de contenido de documentos en PDF, archivos de Office y formatos de texto, con un análisis más profundo de versiones editadas.',
        },
        {
          title: 'Archivos comprimidos, basura y flujos de trabajo',
          detail:
            'Análisis de duplicados en ZIP, limpieza de archivos basura y carpetas vacías, clic derecho en el Explorador, análisis programados, carpetas sincronizadas en la nube y Consolidar carpetas.',
        },
      ],
      scanModes: {
        title: 'Tres formas de mirar el mismo desorden de archivos',
        intro:
          'NoDupe permite empezar con la limpieza de duplicados de siempre y profundizar solo cuando los archivos merecen más revisión.',
        modes: [
          {
            name: 'Exacto',
            label: 'Limpieza rápida de duplicados',
            detail:
              'Encuentra archivos realmente idénticos. Ideal para descargas, carpetas copiadas, exportaciones repetidas y desperdicio de almacenamiento evidente.',
          },
          {
            name: 'Similar',
            label: 'Revisión cotidiana de casi coincidencias',
            detail:
              'Explora fotos similares, documentos con el mismo contenido y audio recodificado cuando el archivo cambió pero el contenido puede ser el mismo.',
          },
          {
            name: 'Profundo',
            label: 'Análisis exploratorio',
            detail:
              'Ve más allá con la similitud de fotogramas de vídeo, versiones editadas de documentos y fotos giradas, reflejadas o recortadas. La Revisión de calidad de fotos opcional te ayuda a elegir la mejor foto para conservar.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Primeros pasos',
        title: 'Pruébalo gratis y luego elige una licencia',
        copy:
          'NoDupe empieza con una prueba gratuita que incluye análisis en todos los modos. Para seguir analizando, compra una licencia en technowizsolutions.com. La copia de Microsoft Store se instala gratis y la licencia es lo que la mantiene en marcha después de la prueba.',
        points: [
          'La prueba incluye cinco análisis Exacto, tres Similar y uno Profundo. El primer análisis te pide una vez tu nombre y tu correo electrónico, y ese paso necesita conexión a Internet.',
          'Una licencia Individual es para una persona. Una licencia Empresarial es para una organización y añade un registro de auditoría exportable de borrados y restauraciones.',
          'Tras activar una clave de licencia, NoDupe funciona sin conexión. La aplicación está disponible en inglés, alemán, francés, español, italiano, japonés y coreano.',
        ],
      },
      heroSlides: [
        {
          eyebrow: 'Limpiador de duplicados NoDupe',
          headline: 'Encuentra archivos duplicados sin adivinar.',
          copy:
            'Empieza por la tarea principal: encontrar duplicados reales en carpetas, unidades, fotos, vídeos, música, documentos, archivos comprimidos y copias de seguridad.',
        },
        {
          eyebrow: 'Similitud y análisis profundo',
          headline: 'Encuentra archivos similares, editados y recodificados.',
          copy:
            'Usa los modos Similar y Profundo para explorar fotos casi duplicadas, audio o vídeo recodificados, documentos con el mismo contenido, revisiones editadas y pistas de calidad antes de decidir qué conservar.',
        },
      ],
      finalTitle: '¿Listo para convertir el desorden de archivos en una biblioteca de confianza?',
      finalCopy:
        'Usa NoDupe cuando la limpieza de duplicados necesite una detección sólida, una revisión clara y una recuperación práctica.',
    },
  },
  pinchpdf: {
    category: 'Optimizador de PDF local',
    platform: 'Escritorio de Windows',
    seoTitle: 'PinchPDF: optimizador de PDF local para Windows',
    seoDescription:
      'PinchPDF reduce el tamaño de los PDF en tu propio PC con Windows, muestra cada página en paralelo antes de guardar y puede apuntar al tamaño de archivo que elijas. Prueba gratuita.',
    headline: 'Reduce el tamaño de los PDF sin subirlos ni adivinar ajustes.',
    shortPitch:
      'PinchPDF mantiene los documentos en tu ordenador, muestra qué hace pesado un PDF y te deja comparar el resultado página por página antes de guardar. También puede apuntar al tamaño de archivo que elijas.',
    moat: {
      title: 'Archivos más pequeños con un paso de revisión antes de guardar.',
      detail:
        'PinchPDF ayuda a reducir el tamaño de archivo y te deja el control de la privacidad, la calidad visual y el documento final guardado.',
      proofLabel: 'Compresión local con vista previa primero',
    },
    metrics: [
      { label: 'Ideal para', value: 'PDF privados y límites de subida' },
      { label: 'Modelo de revisión', value: 'Vista previa antes de guardar' },
      { label: 'Control del tamaño', value: 'Smart, preajuste o tamaño objetivo' },
    ],
    highlights: [
      'Comprime PDF privados en tu propio ordenador, sin servicio de subida',
      'Compara el original y el resultado página por página, en paralelo, antes de guardar',
      'Apunta al tamaño de archivo que elijas, por ejemplo menos de 2 MB para un correo o un formulario de subida',
      'Usa Pinch inteligente para decidir imagen por imagen en documentos mixtos',
      'Comprime muchos PDF a la vez, incluidos escaneos y archivos protegidos con contraseña',
      'Guarda junto al original o en una carpeta que elijas, sin reemplazar ningún archivo',
    ],
    workflow: [
      {
        title: 'Abre el PDF en local',
        detail:
          'Suelta un PDF o elige uno con el selector de archivos. El documento se queda en el ordenador.',
      },
      {
        title: 'Mira qué ocupa espacio',
        detail:
          'La aplicación muestra qué hace grande el archivo y elige un enfoque sensato. O eliges tú un modo o un tamaño al que apuntar.',
      },
      {
        title: 'Compara y luego guarda',
        detail:
          'Revisa el original y el resultado página por página, en paralelo. Guarda cuando te convenza. Cada intento se conserva, así que puedes volver a uno anterior.',
      },
    ],
    proof: [
      'Creado para usuarios que no pueden tratar los documentos privados como subidas desechables.',
      'Muestra por qué un archivo es grande, qué piensa hacer y qué hizo, en lugar de esconderse tras un preajuste ciego.',
      'Admite el trabajo diario de escritorio: procesamiento por lotes y una opción en el menú contextual del Explorador, además de una línea de comandos para tareas repetidas con una licencia Empresarial.',
    ],
    audience: [
      'Profesionales que preparan documentos para límites de correo o de subida',
      'Usuarios atentos a su privacidad que evitan procesar PDF en la nube',
      'Equipos con necesidades repetidas de optimización de PDF y de lotes',
    ],
    page: {
      eyebrow: 'PinchPDF para el trabajo con documentos privados',
      promise:
        'Para quienes necesitan PDF más pequeños pero no pueden subir documentos sin más, PinchPDF mantiene el trabajo en local y pone la revisión antes de guardar.',
      marketTitle:
        'Los compresores en línea reducen los PDF, pero su flujo suele pedir confiar en una caja negra.',
      marketCopy:
        'Las herramientas de PDF habituales empiezan por subir, comprimir y descargar. Eso puede valer para archivos desechables, pero no encaja bien con documentos privados, registros de clientes, informes internos, archivos firmados o trabajo de escritorio repetido.',
      advantageTitle: 'PinchPDF está pensado para dar confianza al comprimir.',
      advantageCopy:
        'El producto analiza el archivo en local, explica qué ocupa espacio, elige una estrategia sensata y te deja previsualizar el resultado real antes de guardar. También puede apuntar a un tamaño que elijas y decir de antemano con qué probabilidad lo alcanzará. La promesa no es solo un PDF más pequeño, sino el control del equilibrio.',
      individualUse: {
        title: 'Para tareas personales con documentos',
        intro:
          'PinchPDF es para quienes necesitan enviar, subir, archivar o compartir PDF sin entregar antes documentos privados a un sitio web.',
        points: [
          'Consigue que un PDF quede por debajo del límite de un correo o de un formulario de subida, por ejemplo 2 MB, con Pinch dirigido.',
          'Mantén los documentos personales en el ordenador durante la compresión.',
          'Previsualiza el resultado antes de guardar encima o de compartir un archivo más pequeño.',
        ],
      },
      businessUse: {
        title: 'Para el trabajo documental de empresa',
        intro:
          'PinchPDF ayuda a los equipos a manejar informes, propuestas, facturas, documentos escaneados, archivos de clientes y lotes de PDF recurrentes con un flujo de escritorio más controlado.',
        points: [
          'Evita subir documentos confidenciales a herramientas de compresión en el navegador.',
          'Comprime muchos PDF a la vez o automatiza tareas repetidas desde la línea de comandos con una licencia Empresarial.',
          'Revisa la calidad antes de enviar archivos a clientes, portales o sistemas internos.',
        ],
      },
      comparison: [
        {
          title: 'Local por diseño',
          detail:
            'Muchos compresores de PDF empiezan con una subida. PinchPDF mantiene el trabajo principal con el archivo en el equipo del usuario.',
        },
        {
          title: 'Vista previa antes de guardar',
          detail:
            'En lugar de pedir al usuario que confíe en el resultado, el producto hace visible el antes y el después.',
        },
        {
          title: 'Decisiones de compresión más claras',
          detail:
            'La aplicación explica qué ocupa espacio y qué piensa hacer. Puedes usar Pinch inteligente, elegir un preajuste, afinar la calidad o pedir un tamaño objetivo.',
        },
      ],
      coverage: [
        {
          title: 'PDF privados',
          detail:
            'Trabaja con documentos que no deberían subirse sin más a la página de un compresor de terceros.',
        },
        {
          title: 'Escaneos y archivos con muchas imágenes',
          detail:
            'Reduce escaneos y archivos con muchas imágenes, incluidas imágenes CMYK, JPEG 2000, JBIG2 y de fax, donde las imágenes incrustadas determinan el tamaño. El texto que no forma parte de una imagen se mantiene nítido.',
        },
        {
          title: 'Límites de correo y de portales',
          detail:
            'Apunta al tamaño que permite un formulario, un correo o un portal con Pinch dirigido, que te dice de antemano con qué probabilidad lo alcanzará.',
        },
        {
          title: 'Lotes y tareas repetidas',
          detail:
            'Comprime muchos PDF a la vez, cada uno analizado por separado. Una licencia Empresarial añade una línea de comandos para tareas automatizadas.',
        },
      ],
      scanModes: {
        eyebrow: 'Modos de compresión',
        actionLabel: 'Comparar modos de compresión',
        title: 'Elige cómo decide PinchPDF o dile el tamaño que necesitas',
        intro:
          'Empieza con Pinch inteligente, fija un tamaño objetivo o elige cuánto comprimir. Cada cambio parte de tu archivo original, así que la calidad no se desgasta con los intentos repetidos.',
        modes: [
          {
            name: 'Pinch inteligente',
            label: 'Automático, imagen por imagen',
            detail:
              'Las fotos grandes se hacen más pequeñas, las imágenes que ya son eficientes se dejan como están y todo lo dudoso se trata con cuidado. Buenos resultados sin tocar ningún ajuste.',
          },
          {
            name: 'Pinch dirigido',
            label: 'Apuntar a un tamaño de archivo',
            detail:
              'Elige un tamaño, por ejemplo 2 MB. PinchPDF comprime en pasadas hasta que el archivo cabe, se detiene cuando otra pasada no compensaría y te dice de antemano con qué probabilidad alcanzará el objetivo.',
          },
          {
            name: 'Pinch de calidad · Pinch equilibrado · Pinch máximo',
            label: 'Tres pasos claros',
            detail:
              'Cambia tamaño por nitidez en tres pasos, o usa Pinch ajustado para fijar tú mismo la calidad JPEG y la resolución.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Primeros pasos',
        title: 'Pruébalo gratis y luego elige una licencia',
        copy:
          'PinchPDF empieza con una prueba gratuita. Para seguir usándolo, compra una licencia en technowizsolutions.com. La copia de Microsoft Store se instala gratis y la licencia es lo que la mantiene en marcha después de la prueba.',
        points: [
          'La prueba empieza la primera vez que abres la aplicación. Te pide una vez tu nombre y tu correo electrónico, y ese paso necesita conexión a Internet.',
          'Se consume una compresión gratuita cuando guardas un resultado, no cuando comprimes o previsualizas.',
          'Una licencia Individual es para una persona. Una licencia Empresarial es para una organización y añade además la línea de comandos.',
          'Tras activar una clave de licencia, PinchPDF funciona sin conexión. La aplicación está disponible en inglés, alemán, francés, español, italiano, japonés y coreano.',
        ],
      },
      finalTitle: '¿Necesitas PDF más pequeños sin renunciar al control?',
      finalCopy:
        'Usa PinchPDF cuando el tamaño del archivo importa, pero la privacidad, la calidad y la revisión importan también.',
    },
  },
};
