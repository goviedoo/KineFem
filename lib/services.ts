export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  category: string;
  h1Lead: string;
  h1Em: string;
  intro: string;
  cardImage: string;
  image: string;
  imageAlt: string;
  whatTitleLead: string;
  whatTitleEm: string;
  whatIs: string[];
  whenTitleLead: string;
  whenTitleEm: string;
  whenLead?: string;
  whenItems: string[];
  whenImage: string;
  whenImageAlt: string;
  howTitleLead: string;
  howTitleEm: string;
  howIntro: string;
  howSubtitle: string;
  howText: string;
  howPoints: string[];
  faqs: ServiceFaq[];
  related: string[];
};

export const CATEGORIES = [
  {
    id: "mujer",
    kicker: "Salud de la mujer",
    titleLead: "Cuidamos de ti",
    titleEm: "en cada etapa",
    intro:
      "Salud pélvica, embarazo y recuperación postparto: acompañamiento respetuoso para momentos que transforman el cuerpo.",
    slugs: ["rehabilitacion-piso-pelvico", "kinesiologia-para-embarazadas", "kinesiologia-postparto"],
  },
  {
    id: "movimiento",
    kicker: "Movimiento y rehabilitación",
    titleLead: "Más movimiento,",
    titleEm: "más posibilidades",
    intro:
      "Atención orientada a la movilidad, la respiración y la funcionalidad, desde la infancia hasta la adultez mayor.",
    slugs: [
      "rehabilitacion-fisica",
      "kinesiologia-respiratoria",
      "kinesiologia-adulto-mayor",
      "estimulacion-temprana",
    ],
  },
  {
    id: "bienestar",
    kicker: "Bienestar y recuperación",
    titleLead: "Tu bienestar también",
    titleEm: "merece un espacio",
    intro: "Cuidados específicos de tejidos y bienestar muscular según tus necesidades.",
    slugs: ["kinesiologia-dermatofuncional", "masoterapia-y-bienestar"],
  },
] as const;

export const SERVICES: Service[] = [
  {
    slug: "rehabilitacion-piso-pelvico",
    title: "Rehabilitación de piso pélvico",
    category: "Salud pélvica",
    h1Lead: "Rehabilitación de",
    h1Em: "piso pélvico",
    intro:
      "Tratamos los escapes de orina, los cambios en el control urinario y las molestias o tensión en la zona pélvica, con una evaluación kinésica respetuosa, educación y ejercicios terapéuticos.",
    cardImage: "/images/tratamientos/piso-pelvico.webp",
    image: "/images/tratamientos/piso-pelvico.webp",
    imageAlt: "Kinesióloga acompañando a una paciente durante una evaluación de movimiento",
    whatTitleLead: "¿Qué es la rehabilitación del",
    whatTitleEm: "piso pélvico?",
    whatIs: [
      "Es un abordaje kinésico que evalúa y trabaja la función de los músculos y estructuras que participan en el sostén de los órganos pélvicos, el control urinario y otras funciones de esta zona. Puede considerarse cuando aparecen síntomas que afectan la comodidad, el movimiento o la vida cotidiana.",
      "La rehabilitación no consiste en indicar los mismos ejercicios a todas las personas. Algunas situaciones requieren aprender a coordinar la musculatura; otras necesitan abordar tensión, hábitos o función. Por eso es importante comprender primero los síntomas y los antecedentes.",
    ],
    whenTitleLead: "Tu bienestar íntimo",
    whenTitleEm: "también merece atención",
    whenItems: [
      "Escapes de orina o cambios en el control urinario.",
      "Molestias o sensación de tensión en la zona pélvica.",
      "Necesidad de acompañamiento durante el postparto u otra etapa de la vida.",
    ],
    whenImage: "/images/blog/dolor-pelvico.webp",
    whenImageAlt: "Detalle de una mujer con molestias abdominales. Imagen referencial.",
    howTitleLead: "¿Cómo es la primera evaluación de",
    howTitleEm: "piso pélvico?",
    howIntro:
      "La atención comienza con una conversación sobre los motivos de consulta, antecedentes de salud y objetivos. La kinesióloga explica qué aspectos conviene evaluar y propone un plan individual. Cualquier procedimiento de evaluación se conversa previamente y requiere tu consentimiento.",
    howSubtitle: "Un espacio para hablar, comprender y avanzar",
    howText:
      "La kinesiología de piso pélvico considera la evaluación de la función muscular y los síntomas que afectan tu calidad de vida. A partir de esa información se propone un abordaje adecuado a tu situación.",
    howPoints: [
      "Evaluación individual y conversación sobre tus molestias.",
      "Educación y ejercicios terapéuticos según la evaluación.",
      "Seguimiento del proceso y ajustes cuando correspondan.",
    ],
    faqs: [
      {
        q: "¿La rehabilitación de piso pélvico es solo para después del parto?",
        a: "No. Puede ser útil en distintas etapas de la vida, incluso sin haber tenido hijos. Los escapes de orina, el dolor pélvico o la tensión muscular pueden aparecer por diversas razones y merecen una evaluación individual.",
      },
      {
        q: "¿Qué ocurre en la primera atención?",
        a: "Primero conversamos sobre tus molestias, antecedentes y objetivos. Luego se explica qué conviene evaluar y se propone un plan. Cualquier evaluación física o exploración se conversa antes y solo se realiza con tu consentimiento; puedes pedir una pausa o rechazarla.",
      },
      {
        q: "¿Puedo consultar si no sé qué está causando mi molestia?",
        a: "Sí. No necesitas llegar con un diagnóstico ni con el nombre exacto de lo que sientes. Contar cuándo aparecen los síntomas y cómo afectan tu día a día es suficiente para comenzar.",
      },
    ],
    related: ["kinesiologia-para-embarazadas", "kinesiologia-postparto", "kinesiologia-dermatofuncional"],
  },
  {
    slug: "kinesiologia-para-embarazadas",
    title: "Kinesiología para embarazadas",
    category: "Embarazo",
    h1Lead: "Kinesiología para",
    h1Em: "embarazadas",
    intro:
      "Cada embarazo se vive de manera diferente. Queremos ayudarte a encontrar movimiento y bienestar con atención kinésica adaptada a esta etapa y a las indicaciones de tu equipo de salud.",
    cardImage: "/images/tratamientos/embarazo.webp",
    image: "/images/tratamientos/embarazo.webp",
    imageAlt: "Mujer embarazada realizando ejercicio suave de movilidad",
    whatTitleLead: "¿En qué consiste la kinesiología durante el",
    whatTitleEm: "embarazo?",
    whatIs: [
      "La kinesiología para embarazadas busca acompañar los cambios del cuerpo mediante evaluación, movimiento orientado y ejercicio terapéutico adecuado a la etapa gestacional. El objetivo no es seguir una rutina estándar, sino considerar cómo se siente cada mujer y qué necesita en ese momento.",
      "Pueden abordarse molestias musculoesqueléticas, movilidad, conciencia corporal y dudas sobre actividad física, siempre dentro de las indicaciones del equipo obstétrico. Las propuestas se adaptan a los antecedentes, el trimestre de embarazo y la respuesta de cada persona.",
    ],
    whenTitleLead: "Tu cuerpo está haciendo mucho.",
    whenTitleEm: "Escuchémoslo",
    whenItems: [
      "Molestias lumbares, pélvicas o cambios en tu movilidad.",
      "Dudas sobre ejercicios apropiados para tu etapa.",
      "Interés en prepararte físicamente para el parto con acompañamiento.",
    ],
    whenImage: "/images/blog/movimiento-embarazo.webp",
    whenImageAlt: "Mujer embarazada realizando actividad física. Imagen referencial.",
    howTitleLead: "¿Cómo se define qué ejercicios son",
    howTitleEm: "adecuados?",
    howIntro:
      "Primero se revisan las indicaciones y precauciones del equipo tratante. Después, la kinesióloga evalúa las necesidades de movilidad, los síntomas y los objetivos personales. Con esa información se seleccionan actividades y se ajusta su intensidad cuando sea pertinente.",
    howSubtitle: "Movimiento y cuidado, de acuerdo con tu etapa",
    howText:
      "La atención comienza por conocer tu historia, cómo te estás sintiendo y las indicaciones de tu equipo tratante. Desde ahí, la kinesióloga adapta las propuestas de movilidad y ejercicio terapéutico.",
    howPoints: [
      "Evaluación de molestias y objetivos de atención.",
      "Ejercicio terapéutico y movilidad adaptados al embarazo.",
      "Orientación para continuar el cuidado con seguridad.",
    ],
    faqs: [
      {
        q: "¿Puedo realizar kinesiología en cualquier etapa del embarazo?",
        a: "No existe una semana única para comenzar. La pertinencia depende de tu estado de salud, tus síntomas y las indicaciones de tu equipo obstétrico. Puedes plantear tus dudas desde los controles iniciales.",
      },
      {
        q: "¿Sirve si tengo dolor lumbar o pélvico?",
        a: "Sí, es uno de los motivos de consulta frecuentes. La evaluación permite identificar qué movimientos y ejercicios pueden ayudarte a moverte con más comodidad, siempre considerando tu etapa y antecedentes.",
      },
      {
        q: "¿La atención puede ser a domicilio?",
        a: "Sí, la modalidad domiciliaria es una alternativa según tu comuna y la disponibilidad del equipo. Puedes indicarlo al agendar y lo confirmamos contigo.",
      },
    ],
    related: ["kinesiologia-postparto", "rehabilitacion-piso-pelvico", "masoterapia-y-bienestar"],
  },
  {
    slug: "kinesiologia-postparto",
    title: "Recuperación postparto",
    category: "Postparto",
    h1Lead: "Recuperación",
    h1Em: "postparto",
    intro:
      "Después del nacimiento también mereces cuidado. Te acompañamos en el proceso de recuperar movilidad, fuerza y funcionalidad, respetando tus tiempos y necesidades.",
    cardImage: "/images/tratamientos/postparto.webp",
    image: "/images/tratamientos/postparto.webp",
    imageAlt: "Mamá realiza una rutina de movimiento suave en casa",
    whatTitleLead: "¿Qué es la rehabilitación",
    whatTitleEm: "kinésica postparto?",
    whatIs: [
      "Es un proceso de acompañamiento físico después del nacimiento, orientado a recuperar progresivamente movimiento, fuerza y función. Puede incluir la evaluación del abdomen, la zona pélvica, la postura y las actividades que una mujer desea retomar, según su evolución individual.",
      "La recuperación no ocurre al mismo ritmo para todas. Importan los antecedentes del embarazo, el tipo de parto, los síntomas, el descanso y las indicaciones médicas. Por eso la atención se adapta a la etapa real de recuperación y no a plazos rígidos.",
    ],
    whenTitleLead: "Tu recuperación no tiene que seguir",
    whenTitleEm: "un calendario ajeno",
    whenItems: [
      "Quieres retomar la actividad física de forma gradual.",
      "Notas cambios en tu fuerza o en la zona abdominal y pélvica.",
      "Necesitas orientación sobre movimiento y recuperación después del parto.",
    ],
    whenImage: "/images/blog/recuperacion-postparto.webp",
    whenImageAlt: "Madre acompañando a su guagua en casa. Imagen referencial.",
    howTitleLead: "¿Cómo se vuelve a la actividad física después del",
    howTitleEm: "parto?",
    howIntro:
      "El punto de partida es una evaluación kinésica y, cuando corresponde, la orientación del equipo médico. El trabajo puede progresar desde movilidad y ejercicios básicos hacia actividades funcionales de mayor exigencia, con seguimiento de la respuesta del cuerpo.",
    howSubtitle: "Un proceso gradual, pensado para ti",
    howText:
      "La rehabilitación postparto integra la evaluación de tu estado actual, tus objetivos y las indicaciones médicas cuando corresponda. El tratamiento se ajusta a tu recuperación y a tus actividades cotidianas.",
    howPoints: [
      "Evaluación kinésica de movilidad y funcionalidad.",
      "Ejercicios progresivos y adaptados a tu recuperación.",
      "Orientación para retomar actividades según evolución.",
    ],
    faqs: [
      {
        q: "¿Cuándo puedo comenzar la kinesiología postparto?",
        a: "Depende del tipo de parto, de tu recuperación y de las indicaciones de tu equipo médico. No hay una fecha única: si tienes dudas o molestias, puedes consultar para definir el mejor momento según tu caso.",
      },
      {
        q: "¿El tratamiento incluye el piso pélvico?",
        a: "Sí, cuando la evaluación lo indica. Se pueden abordar síntomas como escapes de orina, sensación de peso o tensión pélvica, además de la función abdominal y el retorno gradual al movimiento.",
      },
      {
        q: "¿Puedo atenderme en casa?",
        a: "Sí, la atención a domicilio es una alternativa cómoda en esta etapa, sujeta a tu comuna y disponibilidad. También ofrecemos rehabilitación online por videollamada.",
      },
    ],
    related: ["rehabilitacion-piso-pelvico", "kinesiologia-para-embarazadas", "kinesiologia-dermatofuncional"],
  },
  {
    slug: "rehabilitacion-fisica",
    title: "Rehabilitación física y traumatológica",
    category: "Movimiento y recuperación",
    h1Lead: "Rehabilitación",
    h1Em: "física y traumatológica",
    intro:
      "Cuando una lesión o molestia interrumpe tu rutina, queremos ayudarte a avanzar con objetivos claros y un plan kinésico adaptado a tu situación.",
    cardImage: "/images/tratamientos/rehabilitacion-fisica.webp",
    image: "/images/tratamientos/rehabilitacion-fisica.webp",
    imageAlt: "Kinesióloga guía el movimiento del hombro de una paciente",
    whatTitleLead: "¿Qué es la rehabilitación física y",
    whatTitleEm: "traumatológica?",
    whatIs: [
      "Es una atención kinésica que aborda dificultades de movimiento y función relacionadas con lesiones o molestias musculoesqueléticas. Puede considerar músculos, articulaciones y actividades cotidianas que se han vuelto difíciles, siempre a partir de una evaluación individual.",
      "El propósito de un proceso de rehabilitación no es solo trabajar una zona dolorosa: también es comprender qué actividades están limitadas, qué factores influyen y cuáles son las metas importantes para la persona. Los ejercicios y otras estrategias se seleccionan según esa información.",
    ],
    whenTitleLead: "Hay movimientos cotidianos que queremos",
    whenTitleEm: "volver a hacer",
    whenItems: [
      "Molestias musculoesqueléticas que afectan tu movilidad.",
      "Recuperación después de una lesión, según indicación profesional.",
      "Necesidad de recuperar funcionalidad para actividades diarias.",
    ],
    whenImage: "/images/blog/dolor-lumbar.webp",
    whenImageAlt: "Mujer con una mano apoyada en la zona lumbar. Imagen referencial.",
    howTitleLead: "¿Cómo se organiza un plan de",
    howTitleEm: "rehabilitación?",
    howIntro:
      "La kinesióloga revisa antecedentes, indicaciones y movimiento funcional. Luego se acuerdan objetivos realistas, se proponen ejercicios terapéuticos cuando están indicados y se reevalúa la evolución. La duración y frecuencia de la atención dependen de cada caso.",
    howSubtitle: "Una evaluación para definir el camino",
    howText:
      "La atención kinésica considera tus antecedentes, la evaluación del movimiento y tus objetivos de recuperación. El plan puede incluir ejercicios terapéuticos, orientación y seguimiento según la evolución.",
    howPoints: [
      "Evaluación inicial y objetivos de tratamiento.",
      "Trabajo de movilidad y función según necesidad.",
      "Reevaluación del progreso y educación para tu rutina.",
    ],
    faqs: [
      {
        q: "¿Necesito una orden médica?",
        a: "Puedes consultar directamente por una evaluación kinésica. Si cuentas con indicaciones, diagnósticos o exámenes previos, tráelos para complementar la evaluación. Si tu caso requiere revisión médica, te orientaremos.",
      },
      {
        q: "¿Trabajan molestias de espalda y articulaciones?",
        a: "Sí. Abordamos molestias musculoesqueléticas que afectan la movilidad y las actividades diarias, como dolor lumbar, cervical, de hombro o rodilla, siempre según evaluación individual.",
      },
      {
        q: "¿Puedo pedir atención a domicilio?",
        a: "Sí, según tu comuna y disponibilidad del equipo. La modalidad se confirma al coordinar tu hora.",
      },
    ],
    related: ["kinesiologia-adulto-mayor", "masoterapia-y-bienestar", "kinesiologia-respiratoria"],
  },
  {
    slug: "kinesiologia-respiratoria",
    title: "Kinesiología respiratoria",
    category: "Cuidado respiratorio",
    h1Lead: "Kinesiología",
    h1Em: "respiratoria",
    intro:
      "Brindamos atención kinésica respiratoria para niños y adultos cuando existe una indicación o necesidad que requiere evaluación profesional.",
    cardImage: "/images/tratamientos/respiratoria.webp",
    image: "/images/tratamientos/respiratoria.webp",
    imageAlt: "Fotografía referencial de un niño con dispositivo inhalador",
    whatTitleLead: "¿Para qué sirve la",
    whatTitleEm: "kinesiología respiratoria?",
    whatIs: [
      "La kinesiología respiratoria reúne evaluaciones y técnicas que pueden indicarse como parte del manejo de determinadas condiciones respiratorias. La necesidad de atención y la elección de las técnicas dependen de la edad, los antecedentes, los síntomas y la indicación clínica.",
      "No todas las personas necesitan las mismas intervenciones. En una consulta es importante revisar el motivo de derivación, el estado del paciente y las indicaciones del equipo médico. La atención kinésica no sustituye la evaluación médica ni está diseñada para resolver urgencias.",
    ],
    whenTitleLead: "Respirar es esencial.",
    whenTitleEm: "Cada caso requiere cuidado",
    whenItems: [
      "Tu equipo tratante indicó kinesiología respiratoria.",
      "Buscas atención respiratoria kinésica para un niño o adulto.",
      "Necesitas consultar por una prestación en el domicilio, según disponibilidad.",
    ],
    whenImage: "/images/blog/respiratoria-guagua.webp",
    whenImageAlt: "Madre cuidando a su guagua en casa. Imagen referencial.",
    howTitleLead: "¿Qué se revisa antes de una",
    howTitleEm: "sesión respiratoria?",
    howIntro:
      "Se consideran antecedentes relevantes, edad, indicación profesional y necesidades actuales. La kinesióloga evalúa si corresponde realizar la prestación y qué técnicas son apropiadas. Si hay dificultad respiratoria importante u otros signos de alarma, se debe buscar atención médica inmediata.",
    howSubtitle: "Evaluación y manejo según indicación",
    howText:
      "Las técnicas de kinesiología respiratoria se seleccionan de acuerdo con la evaluación del paciente y su indicación clínica. La atención debe ser adecuada a la edad y a las condiciones particulares de cada persona.",
    howPoints: [
      "Revisión de antecedentes e indicación profesional.",
      "Evaluación kinésica respiratoria.",
      "Manejo y seguimiento según la necesidad identificada.",
    ],
    faqs: [
      {
        q: "¿Atienden a niños y adultos?",
        a: "Sí, atendemos a niños y adultos cuando existe una indicación o necesidad que requiere evaluación kinésica respiratoria.",
      },
      {
        q: "¿Puedo solicitar atención respiratoria a domicilio?",
        a: "Sí, según disponibilidad y pertinencia clínica. Escríbenos o agenda indicando la comuna para confirmar la modalidad.",
      },
      {
        q: "¿Sirve para una urgencia respiratoria?",
        a: "No. Si hay dificultad para respirar, respiración rápida, hundimiento de costillas, labios azulados o silbidos en el pecho, acude a un servicio de urgencia o llama al 131. La kinesiología respiratoria no reemplaza la atención de urgencia.",
      },
    ],
    related: ["estimulacion-temprana", "kinesiologia-adulto-mayor", "rehabilitacion-fisica"],
  },
  {
    slug: "kinesiologia-adulto-mayor",
    title: "Kinesiología para el adulto mayor",
    category: "Personas mayores",
    h1Lead: "Kinesiología del",
    h1Em: "adulto mayor",
    intro:
      "El bienestar en la adultez mayor también se construye con movimiento y acompañamiento. Nos enfocamos en las necesidades funcionales de cada persona y en lo que importa para su vida cotidiana.",
    cardImage: "/images/tratamientos/adulto-mayor.webp",
    image: "/images/tratamientos/adulto-mayor.webp",
    imageAlt: "Persona mayor recibe acompañamiento para la movilidad en su hogar",
    whatTitleLead: "¿Qué trabaja la kinesiología para",
    whatTitleEm: "personas mayores?",
    whatIs: [
      "La kinesiología en la adultez mayor puede enfocarse en fuerza, movilidad, equilibrio, marcha y capacidad para realizar actividades diarias. Las metas se definen a partir de lo que cada persona quiere o necesita seguir haciendo con la mayor autonomía posible.",
      "La edad por sí sola no determina el tratamiento. Dos personas de la misma edad pueden tener capacidades, antecedentes y objetivos muy distintos. Por eso se considera la situación funcional, el entorno cotidiano y, cuando es pertinente, la participación de la familia o cuidadores.",
    ],
    whenTitleLead: "Autonomía significa cosas distintas",
    whenTitleEm: "para cada persona",
    whenItems: [
      "Cambios en la movilidad, equilibrio o marcha.",
      "Necesidad de acompañamiento después de periodos de inactividad.",
      "Interés en trabajar fuerza y funcionalidad para la vida diaria.",
    ],
    whenImage: "/images/blog/movilidad-mayores.webp",
    whenImageAlt: "Mujer mayor realizando actividad física con una pelota. Imagen referencial.",
    howTitleLead: "¿Cómo se evalúan la movilidad y el",
    howTitleEm: "equilibrio?",
    howIntro:
      "La atención comienza por conocer las actividades habituales, las dificultades percibidas y los antecedentes de salud. La evaluación funcional permite elegir ejercicios y estrategias apropiadas, observar avances y ajustar el acompañamiento sin imponer exigencias innecesarias.",
    howSubtitle: "El objetivo es cuidar lo que te permite ser tú",
    howText:
      "La kinesiología para personas mayores considera las capacidades actuales, antecedentes y metas concretas. El plan se construye de forma gradual y con atención a las necesidades familiares cuando corresponda.",
    howPoints: [
      "Evaluación funcional, equilibrio y movilidad.",
      "Ejercicios adaptados a cada capacidad y objetivo.",
      "Orientación para actividades y hábitos cotidianos.",
    ],
    faqs: [
      {
        q: "¿Se puede atender a una persona mayor en su casa?",
        a: "Sí, la atención a domicilio es una alternativa según la comuna y disponibilidad del equipo. Puede ser especialmente útil cuando trasladarse resulta difícil.",
      },
      {
        q: "¿El tratamiento depende de la edad?",
        a: "No solo de la edad. Importan las capacidades actuales, los antecedentes de salud, el entorno y los objetivos de la persona. La evaluación funcional orienta el plan.",
      },
      {
        q: "¿La familia puede participar?",
        a: "Sí, cuando la persona lo desea y es pertinente. La familia o cuidadores pueden aportar información valiosa y aprender orientaciones para acompañar el día a día.",
      },
    ],
    related: ["rehabilitacion-fisica", "kinesiologia-respiratoria", "masoterapia-y-bienestar"],
  },
  {
    slug: "estimulacion-temprana",
    title: "Estimulación temprana",
    category: "Infancia y desarrollo",
    h1Lead: "Estimulación",
    h1Em: "temprana",
    intro:
      "Cada niño crece a su propio ritmo. Acompañamos el desarrollo motor en los primeros años con una mirada respetuosa de cada etapa y de las necesidades de su familia.",
    cardImage: "/images/tratamientos/estimulacion-temprana.webp",
    image: "/images/tratamientos/estimulacion-temprana.webp",
    imageAlt: "Manos adultas acompañan los movimientos de los pies de un bebé",
    whatTitleLead: "¿Qué es la estimulación temprana del",
    whatTitleEm: "desarrollo motor?",
    whatIs: [
      "Es un acompañamiento profesional que observa y favorece habilidades de movimiento durante los primeros años de vida. Considera la etapa del niño o niña, su manera de explorar, las inquietudes de la familia y los antecedentes que puedan influir en su desarrollo motor.",
      "No busca adelantar etapas ni comparar a todos los niños con un mismo calendario. El juego, el movimiento espontáneo y la participación familiar son parte del contexto que se observa para proponer actividades adecuadas, cuando la evaluación indica que pueden resultar útiles.",
    ],
    whenTitleLead: "Descubrir el mundo comienza con",
    whenTitleEm: "pequeños movimientos",
    whenItems: [
      "Quieres orientación sobre el desarrollo motor de tu bebé.",
      "Un profesional recomendó evaluación o estimulación motora.",
      "Buscas ideas de acompañamiento adecuadas a su etapa.",
    ],
    whenImage: "/images/site/estimulacion-guagua.webp",
    whenImageAlt: "Kinesióloga juega con una guagua sobre una colchoneta junto a su mamá. Imagen referencial.",
    howTitleLead: "¿Qué sucede en una evaluación de",
    howTitleEm: "desarrollo motor?",
    howIntro:
      "La kinesióloga conversa con la familia sobre antecedentes e inquietudes, observa las habilidades de movimiento acordes con la etapa y explica sus hallazgos. Si corresponde, propone actividades para acompañar el desarrollo y orienta cuándo podría necesitarse seguimiento o evaluación de otros profesionales.",
    howSubtitle: "Acompañamos su etapa, respetamos su ritmo",
    howText:
      "La estimulación temprana considera las habilidades motoras, la etapa de crecimiento y la participación de la familia. Las propuestas de movimiento se adaptan a la evaluación del niño.",
    howPoints: [
      "Evaluación del desarrollo motor y antecedentes.",
      "Actividades y acompañamiento acordes con la etapa.",
      "Orientación para la familia y seguimiento cuando corresponda.",
    ],
    faqs: [
      {
        q: "¿A qué edad se puede consultar?",
        a: "Se puede consultar durante los primeros años de vida, desde la etapa de lactante. La evaluación considera la edad, los antecedentes y las inquietudes de la familia.",
      },
      {
        q: "¿La estimulación significa adelantar etapas?",
        a: "No. El objetivo es acompañar el desarrollo respetando el ritmo de cada niño, sin compararlo ni forzarlo a cumplir metas antes de tiempo.",
      },
      {
        q: "¿Participan los padres o cuidadores?",
        a: "Sí. La familia es parte central del acompañamiento: comparte observaciones, aprende actividades para el día a día y recibe orientación para continuar en casa.",
      },
    ],
    related: ["kinesiologia-respiratoria", "kinesiologia-para-embarazadas", "kinesiologia-postparto"],
  },
  {
    slug: "kinesiologia-dermatofuncional",
    title: "Kinesiología dermatofuncional",
    category: "Cuidado de tejidos",
    h1Lead: "Kinesiología",
    h1Em: "dermatofuncional",
    intro:
      "Hay procesos de recuperación que necesitan cuidados específicos en los tejidos. La kinesiología dermatofuncional ofrece un abordaje personalizado según las características de cada caso.",
    cardImage: "/images/tratamientos/dermatofuncional.webp",
    image: "/images/tratamientos/dermatofuncional.webp",
    imageAlt: "Profesional realiza una técnica manual en el brazo de una paciente",
    whatTitleLead: "¿Qué es la",
    whatTitleEm: "kinesiología dermatofuncional?",
    whatIs: [
      "Es un área de la kinesiología dedicada a evaluar y abordar, cuando corresponde, alteraciones funcionales de la piel y los tejidos asociados. Puede formar parte de determinados procesos de recuperación, incluidos algunos cuidados posteriores a procedimientos o cirugías.",
      "Las características de una cicatriz, el momento de recuperación, los antecedentes y las indicaciones médicas influyen en lo que puede recomendarse. No todas las técnicas son adecuadas para cualquier tejido ni deben iniciarse en la misma etapa.",
    ],
    whenTitleLead: "Cada tejido cuenta",
    whenTitleEm: "una historia distinta",
    whenItems: [
      "Necesidad de evaluar cicatrices o tejidos durante la recuperación.",
      "Consulta kinésica vinculada a un proceso postquirúrgico.",
      "Interés en conocer un tratamiento adaptado a tu situación.",
    ],
    whenImage: "/images/site/drenaje-linfatico.webp",
    whenImageAlt: "Kinesióloga realiza drenaje linfático manual en las piernas de una paciente. Imagen referencial.",
    howTitleLead: "¿Cómo se decide el tratamiento de una cicatriz o",
    howTitleEm: "tejido?",
    howIntro:
      "Primero se consideran los antecedentes, el estado actual de la zona y las indicaciones del equipo médico cuando existen. Después de la evaluación, la kinesióloga puede orientar sobre los cuidados kinésicos pertinentes y el seguimiento de la evolución.",
    howSubtitle: "Atención que respeta los tiempos de recuperación",
    howText:
      "El tratamiento dermatofuncional se define a partir de una evaluación, antecedentes relevantes y, cuando corresponde, indicaciones médicas. No todos los tejidos ni procesos requieren las mismas técnicas.",
    howPoints: [
      "Evaluación individual de tejidos y antecedentes.",
      "Selección de técnicas kinésicas según cada proceso.",
      "Educación y seguimiento de los cuidados indicados.",
    ],
    faqs: [
      {
        q: "¿La kinesiología dermatofuncional se usa después de una cirugía?",
        a: "Puede formar parte de algunos procesos postquirúrgicos, siempre según la evaluación, el estado de los tejidos y las indicaciones de tu equipo médico.",
      },
      {
        q: "¿Atienden cicatrices?",
        a: "Sí, se pueden evaluar cicatrices y tejidos asociados cuando existe una necesidad funcional o de recuperación. La pertinencia de las técnicas depende de cada caso y del momento de evolución.",
      },
      {
        q: "¿Necesito consultar antes de reservar?",
        a: "Puedes agendar una evaluación directamente. Si vienes por un proceso postquirúrgico, te recomendamos indicarlo en el mensaje de tu reserva para orientar mejor la atención.",
      },
    ],
    related: ["kinesiologia-postparto", "masoterapia-y-bienestar", "rehabilitacion-fisica"],
  },
  {
    slug: "masoterapia-y-bienestar",
    title: "Masoterapia y bienestar",
    category: "Bienestar corporal",
    h1Lead: "Masoterapia",
    h1Em: "y bienestar",
    intro:
      "Entre las exigencias de cada día, el cuerpo acumula tensiones. Te ofrecemos masoterapia orientada al bienestar y a las necesidades musculares identificadas en cada atención.",
    cardImage: "/images/tratamientos/masoterapia.webp",
    image: "/images/tratamientos/masoterapia.webp",
    imageAlt: "Profesional realiza masaje terapéutico en cuello y hombros",
    whatTitleLead: "¿Qué es la",
    whatTitleEm: "masoterapia?",
    whatIs: [
      "La masoterapia utiliza técnicas manuales de masaje con objetivos que pueden incluir bienestar corporal y abordaje de ciertas tensiones musculares. El tipo de atención se conversa según las necesidades, antecedentes y preferencias de cada persona.",
      "Un masaje de bienestar no es lo mismo que un plan de rehabilitación física ni reemplaza una evaluación clínica cuando existen síntomas persistentes o de causa desconocida. Antes de comenzar, es importante comentar antecedentes o condiciones que requieran precauciones.",
    ],
    whenTitleLead: "A veces, cuidarte empieza por",
    whenTitleEm: "hacer una pausa",
    whenItems: [
      "Tensión muscular asociada a actividades diarias.",
      "Necesidad de consultar por masaje terapéutico o de relajación.",
      "Interés en una atención de bienestar corporal personalizada.",
    ],
    whenImage: "/images/site/masoterapia-espalda.webp",
    whenImageAlt: "Kinesióloga realiza un masaje terapéutico de espalda. Imagen referencial.",
    howTitleLead: "¿Cómo se elige el tipo de",
    howTitleEm: "masaje?",
    howIntro:
      "La profesional consulta qué zonas generan molestias, qué se espera de la sesión y si hay antecedentes relevantes. Con esa información puede orientar la atención o sugerir una evaluación kinésica diferente si el motivo de consulta lo requiere.",
    howSubtitle: "El bienestar no debería sentirse igual para todos",
    howText:
      "Antes de cada atención se consideran tus necesidades, molestias y antecedentes relevantes. La masoterapia se adapta a la zona corporal y al objetivo de la sesión cuando corresponde.",
    howPoints: [
      "Conversación inicial sobre tensión y objetivos.",
      "Técnicas manuales acordes con la atención indicada.",
      "Orientación para cuidar tu bienestar en el día a día.",
    ],
    faqs: [
      {
        q: "¿Masoterapia es lo mismo que rehabilitación kinésica?",
        a: "No. La masoterapia se orienta al bienestar y a ciertas tensiones musculares; la rehabilitación kinésica evalúa y trabaja función, movimiento y síntomas con un plan terapéutico. Si tu molestia es persistente, te orientaremos hacia la atención más adecuada.",
      },
      {
        q: "¿Se puede elegir la zona a trabajar?",
        a: "Sí, en la conversación inicial se define la zona y el objetivo de la sesión según tus necesidades y antecedentes. La profesional te orientará sobre lo que es pertinente para tu caso.",
      },
      {
        q: "¿Hay atención a domicilio?",
        a: "Puede coordinarse según tu comuna y la disponibilidad del equipo. Al agendar, selecciona la modalidad a domicilio e indícanos tu comuna.",
      },
    ],
    related: ["kinesiologia-dermatofuncional", "rehabilitacion-fisica", "kinesiologia-adulto-mayor"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceTitle(slug: string): string {
  return getService(slug)?.title ?? slug;
}

/** Servicios que se muestran en el módulo de agendamiento. */
export const EVALUATION_OPTION = "Evaluación kinesiológica integral (a definir)";
export const BOOKING_SERVICES = [EVALUATION_OPTION, ...SERVICES.map((s) => s.title)] as const;

export const BOOKING_MODALITIES = ["Presencial en Providencia", "A domicilio", "Online"] as const;
