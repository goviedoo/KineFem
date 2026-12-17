export type BlogSection = { h2?: string; paragraphs?: string[]; list?: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  dateLabel: string;
  readMin: number;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageRatio?: "wide" | "portrait";
  sections: BlogSection[];
  note?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "giftcard-kinefem-navidad",
    title: "Esta Navidad, regala salud a quienes amas",
    category: "Novedades",
    date: "2026-12-08",
    dateLabel: "8 dic 2026",
    readMin: 1,
    excerpt: "Una giftcard de KineFem es una invitación a cuidarse: puedes regalarla para una evaluación, una sesión de masoterapia o el tratamiento que la persona elija.",
    image: "/images/blog/giftcard-navidad.webp",
    imageAlt: "Giftcard de KineFem Chile para regalar salud en Navidad",
    sections: [
      {
        paragraphs: [
          "En Navidad no siempre hace falta regalar objetos. Una **giftcard de KineFem** es una invitación a detenerse, escuchar al cuerpo y recibir una atención pensada para cada persona.",
          "Es una buena alternativa para mamás, embarazadas, personas que se recuperan de una lesión o alguien que simplemente necesita un espacio de bienestar.",
        ],
      },
      {
        h2: "¿Cómo se usa?",
        list: [
          "Escríbenos por WhatsApp al +56 9 3370 9683 indicando que quieres regalar una giftcard.",
          "Coordinamos el monto y el formato de entrega.",
          "La persona que la recibe puede usarla en consulta en Providencia, a domicilio o en la modalidad online, según lo acordado.",
        ],
      },
      {
        h2: "Un regalo con sentido",
        paragraphs: [
          "Si tienes dudas sobre qué elegir, conversamos contigo para orientarte. Las atenciones pueden ser por una evaluación kinésica, masoterapia u otro de nuestros tratamientos, siempre según las necesidades de quien la recibe.",
        ],
      },
    ],
  },
  {
    slug: "primera-evaluacion-piso-pelvico",
    title: "Primera evaluación de piso pélvico: qué esperar y qué preguntar",
    category: "Salud pélvica",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Cómo prepararte para una evaluación de piso pélvico, qué antecedentes llevar y por qué tu consentimiento importa durante la atención.",
    image: "/images/blog/evaluacion-piso-pelvico.webp",
    imageAlt: "Profesional de salud conversando con una paciente. Imagen referencial.",
    imageRatio: "portrait",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "La primera evaluación de piso pélvico comienza con una conversación sobre tus síntomas y antecedentes. Puede incluir una evaluación física y, cuando corresponde, una exploración interna que debe explicarse previamente y contar con tu consentimiento. Puedes preguntar, pedir una pausa o rechazar esa exploración.",
        ],
      },
      {
        h2: "La conversación también es parte de la evaluación",
        paragraphs: [
          "Los escapes de orina, el dolor, la sensación de peso y las dificultades para evacuar son motivos distintos de consulta. Explicar cuándo empezaron, qué los modifica y cómo afectan tu día a día ayuda a orientar la atención.",
          "No necesitas llegar con un diagnóstico ni con el nombre exacto de lo que sientes. Contar lo que te pasa es suficiente para comenzar.",
        ],
      },
      {
        h2: "¿Qué conviene llevar y preguntar?",
        list: [
          "Antecedentes médicos relevantes, exámenes o indicaciones si los tienes.",
          "Ropa cómoda y también una lista breve de tus dudas.",
          "Pregunta qué se va a evaluar, para qué sirve cada paso y cuáles son las alternativas de tratamiento.",
        ],
      },
      {
        h2: "Tu consentimiento importa",
        paragraphs: [
          "Cualquier evaluación física se conversa antes. Puedes pedir que se detenga, hacer preguntas o rechazar una exploración sin que eso afecte la calidad de la atención: siempre existen otras formas de evaluar y acompañar.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
  {
    slug: "ejercicios-kegel-cuando-no-hacerlos",
    title: "Ejercicios de Kegel: ¿sirven para todas las personas?",
    category: "Salud pélvica",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Los ejercicios de Kegel no son una receta universal. Aprende por qué conviene evaluar fuerza, relajación y coordinación antes de empezar.",
    image: "/images/blog/kegel.webp",
    imageAlt: "Mujer sentada en una esterilla en un espacio tranquilo. Imagen referencial.",
    imageRatio: "portrait",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "Los ejercicios de Kegel pueden ayudar en algunos problemas de continencia, pero no son adecuados para todas las personas. Antes de empezar conviene saber si necesitas fortalecer, aprender a relajar o mejorar la coordinación del piso pélvico.",
        ],
      },
      {
        h2: "No se trata solo de apretar",
        paragraphs: [
          "El entrenamiento pélvico incluye contraer y relajar los músculos correctos. Hacer más repeticiones no garantiza que el ejercicio esté bien realizado. Si no estás segura de lo que sientes, pide orientación; la dificultad para identificar la musculatura es frecuente y no significa que no puedas entrenarla.",
        ],
      },
      {
        h2: "¿Cuándo conviene una evaluación antes de hacer Kegel?",
        list: [
          "Si tienes dolor pélvico o molestias en las relaciones sexuales.",
          "Si sientes que tu piso pélvico está tenso, adolorido o te cuesta relajarlo.",
          "Si los escapes de orina aparecen con urgencia o son abundantes.",
          "Si ya hiciste ejercicios por tu cuenta y no notas mejoría.",
        ],
      },
      {
        h2: "Entrenar también es aprender a soltar",
        paragraphs: [
          "Para muchas personas el objetivo no es apretar más, sino aprender a relajar y coordinar la musculatura con la respiración y el movimiento. Por eso un plan guiado por una evaluación suele ser más útil que una rutina genérica.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
  {
    slug: "ejercicio-despues-parto-cesarea-cuando",
    title: "Ejercicio después del parto o cesárea: ¿cuándo retomar?",
    category: "Embarazo y postparto",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Volver a caminar no es lo mismo que volver a correr. Qué considerar para retomar el ejercicio después del parto vaginal o una cesárea.",
    image: "/images/blog/recuperacion-postparto.webp",
    imageAlt: "Madre acompañando a su guagua en casa. Imagen referencial.",
    imageRatio: "portrait",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "El retorno al ejercicio después del parto debe ser gradual. Tras un parto sin complicaciones, algunas actividades suaves pueden retomarse cuando te sientas preparada. Después de una cesárea o un parto con complicaciones, consulta antes de aumentar el esfuerzo. Volver a correr exige una decisión distinta de volver a caminar.",
        ],
      },
      {
        h2: "El calendario no cuenta toda la historia",
        paragraphs: [
          "El tipo de parto, la cicatrización, el cansancio y los síntomas influyen en la recuperación. Un control postparto es una buena oportunidad para preguntar qué actividades son razonables en tu caso y cómo progresar sin aumentar las molestias.",
        ],
      },
      {
        h2: "Señales para avanzar con más calma",
        list: [
          "Dolor o presión en la zona pélvica durante o después del ejercicio.",
          "Pérdidas de orina al saltar, toser o correr.",
          "Sensación de que el abdomen se abomba o se separa en exceso.",
          "Cansancio marcado que no mejora con el descanso.",
        ],
      },
      {
        h2: "¿Cómo ayuda la kinesiología postparto?",
        paragraphs: [
          "La evaluación kinésica revisa movilidad, fuerza, respiración, abdomen y piso pélvico para proponer un plan progresivo. El objetivo es que vuelvas a lo que te importa con seguridad y respetando tus tiempos, ya sea caminar con más comodidad, cargar a tu guagua o retomar el deporte.",
        ],
      },
    ],
    note: "Si tienes fiebre, dolor intenso, sangrado abundante o cambios en la herida o cicatriz, consulta a tu equipo médico.",
  },
  {
    slug: "dolor-relaciones-sexuales-piso-pelvico",
    title: "Dolor durante las relaciones sexuales: cuándo consultar y cómo pedir ayuda",
    category: "Salud pélvica",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "El dolor frecuente o intenso durante las relaciones sexuales merece evaluación. Conoce el rol de ginecología y la kinesiología de piso pélvico.",
    image: "/images/blog/dolor-pelvico.webp",
    imageAlt: "Detalle de una mujer con molestias abdominales. Imagen referencial.",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "Si las relaciones sexuales duelen de forma frecuente o intensa, consulta con un profesional de salud. La causa puede ser ginecológica, muscular o de otro tipo. La kinesiología de piso pélvico puede formar parte del tratamiento cuando corresponde, sin reemplazar el estudio de otras causas.",
        ],
      },
      {
        h2: "Describir el dolor ayuda",
        paragraphs: [
          "Puedes explicar si la molestia aparece en la entrada vaginal o se siente más profunda, cuándo comenzó y si ocurre en otras situaciones, como al usar tampones, al sentarte o durante una evaluación ginecológica. No necesitas conocer el término médico exacto para consultar.",
        ],
      },
      {
        h2: "La evaluación kinésica es respetuosa y gradual",
        paragraphs: [
          "En KineFem la atención parte por una conversación. Cualquier evaluación física se explica antes y solo se realiza con tu consentimiento; puedes pedir una pausa o rechazarla. El objetivo no es aguantar molestias, sino comprender qué está participando en el dolor y trabajar desde ahí, muchas veces combinando respiración, relajación de la musculatura pélvica y educación.",
        ],
      },
      {
        h2: "¿Cuándo consultar con más urgencia?",
        paragraphs: [
          "Si el dolor es intenso o aparece de forma súbita, o se acompaña de fiebre, sangrado fuera de lo esperado o secreción, acude a tu médico o a un servicio de urgencia.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
  {
    slug: "kinesiologia-embarazo-cuando-comenzar",
    title: "Kinesiología en el embarazo: ¿cuándo comenzar y para qué sirve?",
    category: "Embarazo y postparto",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Cuándo consultar por kinesiología durante el embarazo, cómo adaptar el movimiento y qué síntomas requieren hablar con el equipo obstétrico.",
    image: "/images/blog/movimiento-embarazo.webp",
    imageAlt: "Mujer embarazada realizando actividad física. Imagen referencial.",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "No existe una semana única para comenzar kinesiología durante el embarazo. La decisión depende de tu estado de salud, los síntomas y el objetivo de la atención. Conversa con tu equipo obstétrico para definir qué actividad y evaluación son apropiadas para ti.",
        ],
      },
      {
        h2: "¿Qué motivos de consulta existen?",
        paragraphs: [
          "El dolor lumbo-pélvico, los escapes de orina y las dudas sobre cómo moverse pueden motivar una evaluación. También hay acompañamiento orientado a la preparación física del parto. No necesitas tener una molestia importante para consultar: algunas personas buscan orientación para mantenerse activas con seguridad.",
        ],
      },
      {
        h2: "Moverse no es hacer lo mismo que antes",
        paragraphs: [
          "La kinesiología adapta el movimiento y el ejercicio terapéutico al trimestre, a tus antecedentes y a cómo te sientes. Las propuestas se ajustan según tu respuesta y las indicaciones de tu equipo tratante; no se trata de seguir una rutina estándar.",
        ],
      },
      {
        h2: "¿Dónde puedes atenderte?",
        paragraphs: [
          "Puedes elegir consulta presencial en Providencia, atención a domicilio (según tu comuna y disponibilidad) u online por videollamada. Al agendar, indica la modalidad que prefieres y tu comuna si es a domicilio.",
        ],
      },
    ],
    note: "Si tienes sangrado, dolor intenso, pérdida de líquido, contracciones o fiebre, acude a tu equipo tratante o a urgencias.",
  },
  {
    slug: "diastasis-abdominal-postparto-cuando-consultar",
    title: "Diástasis abdominal después del embarazo: qué es y cuándo consultar",
    category: "Embarazo y postparto",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Qué significa tener diástasis abdominal y cómo se evalúan la función, los síntomas y el retorno al movimiento después del embarazo.",
    image: "/images/blog/diastasis.webp",
    imageAlt: "Mujer durante una consulta de salud. Imagen referencial.",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "La diástasis abdominal es el aumento de la separación entre los músculos rectos del abdomen. Puede aparecer durante el embarazo y disminuir durante la recuperación. Si persiste, te genera molestias o notas dificultades para realizar actividades, una evaluación puede orientar los siguientes pasos.",
        ],
      },
      {
        h2: "No es solo una medida ni un asunto estético",
        paragraphs: [
          "La apariencia del abdomen no basta para definir un tratamiento. La evaluación también considera cómo respiras, te mueves y respondes a las tareas diarias, como cargar a tu guagua, incorporarte de la cama o volver a hacer ejercicio.",
        ],
      },
      {
        h2: "¿Qué se trabaja en kinesiología?",
        list: [
          "Coordinación entre respiración, musculatura profunda del abdomen y piso pélvico.",
          "Progresión de ejercicios de fuerza y movilidad adaptados a tu etapa.",
          "Educación sobre posturas y actividades cotidianas para disminuir molestias.",
        ],
      },
      {
        h2: "¿Cuándo consultar?",
        paragraphs: [
          "Si notas abombamiento, sensación de debilidad o inestabilidad en el tronco, dolor lumbar o dificultades para retomar el ejercicio. Una evaluación kinésica puede ayudarte a entender qué está pasando y cómo avanzar de forma segura.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
  {
    slug: "escape-orina-toser-reir-ejercicio",
    title: "¿Se te escapa la orina al toser, reír o hacer ejercicio?",
    category: "Salud pélvica",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Los escapes de orina al hacer esfuerzo tienen evaluación y tratamiento. Conoce cuándo consultar y cómo puede ayudar la kinesiología de piso pélvico.",
    image: "/images/blog/escape-orina.webp",
    imageAlt: "Mujer haciendo actividad física en un parque. Imagen referencial.",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "Perder orina al toser, reír, saltar o levantar peso puede corresponder a incontinencia urinaria de esfuerzo. No necesitas esperar a que el escape sea abundante para consultar: una evaluación permite conocer la causa y definir un tratamiento adecuado.",
        ],
      },
      {
        h2: "¿Por qué ocurre?",
        paragraphs: [
          "La continencia depende del trabajo coordinado de varias estructuras. El embarazo, el parto y otros cambios pueden alterar esa función. Sin embargo, los escapes no tienen una única explicación y no se diagnostican solo por la edad o por haber tenido hijos.",
        ],
      },
      {
        h2: "¿Qué puede aportar la kinesiología?",
        paragraphs: [
          "La evaluación de piso pélvico permite saber si lo que necesitas es mejorar la fuerza y coordinación de la musculatura, aprender a manejar la presión abdominal al moverte o abordar tensión y hábitos. El plan es individual y puede incluir ejercicios, educación y cambios en la rutina.",
        ],
      },
      {
        h2: "¿Cuándo consultar a un médico primero?",
        paragraphs: [
          "Si el escape es abundante o repentino, si hay dolor, fiebre, sangre en la orina o dificultad para orinar, consulta a un profesional médico. La kinesiología complementa la atención médica y no reemplaza ese estudio.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
  {
    slug: "prevenir-caidas-personas-mayores-kinesiologia",
    title: "Caídas en personas mayores: cómo prevenirlas sin dejar de moverse",
    category: "Personas mayores",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "La prevención de caídas combina revisión del hogar, estado de salud y movimiento adaptado. Cuándo pedir una evaluación para una persona mayor.",
    image: "/images/blog/movilidad-mayores.webp",
    imageAlt: "Mujer mayor realizando actividad física con una pelota. Imagen referencial.",
    imageRatio: "portrait",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "Para prevenir caídas en una persona mayor conviene revisar tanto el entorno como su movilidad y estado de salud. El entrenamiento adaptado de fuerza, equilibrio y marcha puede ser parte del apoyo. Evitar toda actividad por miedo no reemplaza una evaluación de los factores que aumentan el riesgo.",
        ],
      },
      {
        h2: "Parte por recorrer la casa",
        paragraphs: [
          "Observa el trayecto entre la cama y el baño: ¿hay luz suficiente, cables o desniveles? Revisa los apoyos del baño y las superficies resbalosas. Los cambios del entorno suelen ser simples y de alto impacto.",
        ],
      },
      {
        h2: "La autonomía se entrena",
        paragraphs: [
          "La kinesiología para personas mayores trabaja fuerza, movilidad, equilibrio y marcha con metas concretas: levantarse del sillón, caminar hasta la feria, subir escaleras o reducir el temor a caer. La evaluación funcional permite proponer ejercicios seguros y ajustados a cada capacidad.",
        ],
      },
      {
        h2: "¿Cuándo pedir una evaluación?",
        list: [
          "Si hubo una caída reciente, aunque no haya dejado lesiones.",
          "Si la persona muestra inestabilidad, lentitud o miedo al caminar.",
          "Después de un periodo de inactividad, hospitalización o enfermedad.",
          "Si trasladarse a un centro de salud resulta difícil: la atención a domicilio es una alternativa según comuna y disponibilidad.",
        ],
      },
    ],
    note: "Si hubo una caída con golpe de cabeza, desorientación, dolor intenso o imposibilidad de caminar, acude a urgencias.",
  },
  {
    slug: "guagua-tos-mocos-kinesiologia-respiratoria",
    title: "¿Mi guagua necesita kinesiología respiratoria si tiene tos o mocos?",
    category: "Salud respiratoria",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "La tos o los mocos no bastan para indicar kinesiología respiratoria. Qué evaluar y qué señales requieren acudir a urgencia en Chile.",
    image: "/images/blog/respiratoria-guagua.webp",
    imageAlt: "Madre cuidando a su guagua en casa. Imagen referencial.",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "Tener tos o mocos no permite decidir por sí solo que una guagua necesita kinesiología respiratoria. La indicación depende de la evaluación médica, el diagnóstico y su condición. Si hay dificultad para respirar, la prioridad es recibir atención de salud, no reservar una sesión.",
        ],
      },
      {
        h2: "¿Qué es la kinesiología respiratoria?",
        paragraphs: [
          "Es un área de atención que participa en el manejo de determinadas condiciones respiratorias. En niños, el equipo tratante define cuándo corresponde derivar. Pregunta cuál es el objetivo concreto de la indicación y qué técnicas se esperan, para que la atención tenga sentido.",
        ],
      },
      {
        h2: "Señales de alarma: acude a urgencia",
        list: [
          "Respiración muy rápida, agitada o con pausas.",
          "Hundimiento de las costillas o de la zona entre ellas.",
          "Labios o lengua azulados o pálidos.",
          "Silbidos en el pecho, quejido constante o dificultad para alimentarse.",
        ],
      },
      {
        h2: "¿Cuándo consultar por una atención kinésica respiratoria?",
        paragraphs: [
          "Cuando el equipo médico lo indicó o cuando necesitas orientación sobre el manejo de una condición respiratoria ya evaluada. Escríbenos indicando edad, comuna y si cuentas con indicación médica; te orientaremos sobre la modalidad (consulta, domicilio u online) según corresponda.",
        ],
      },
    ],
    note: "En caso de dificultad para respirar acude a urgencia o llama al 131 (SAMU). La kinesiología respiratoria no reemplaza la atención de urgencia.",
  },
  {
    slug: "dolor-lumbar-trabajo-sentada-kinesiologia",
    title: "Dolor lumbar al trabajar sentada: ¿reposo o movimiento?",
    category: "Movimiento y bienestar",
    date: "2026-11-03",
    dateLabel: "3 nov 2026",
    readMin: 2,
    excerpt: "Qué hacer si te duele la zona lumbar al trabajar, cuándo consultar y por qué el manejo no se limita a cambiar de silla o recibir masajes.",
    image: "/images/blog/dolor-lumbar.webp",
    imageAlt: "Mujer con una mano apoyada en la zona lumbar. Imagen referencial.",
    imageRatio: "portrait",
    sections: [
      {
        h2: "Respuesta breve",
        paragraphs: [
          "En muchos episodios de dolor lumbar sin señales de alarma se recomienda mantener actividades adaptadas, en lugar de hacer reposo prolongado en cama. Si el dolor persiste, se repite o limita tu trabajo, una evaluación ayuda a definir el manejo y un plan de movimiento.",
        ],
      },
      {
        h2: "La silla no explica todo",
        paragraphs: [
          "El dolor en la parte baja de la espalda puede tener distintas causas. Para evaluarlo importa saber cuándo aparece, si se extiende a las piernas y qué actividades lo modifican. Comprar un accesorio ergonómico puede ser una ayuda, pero no reemplaza una evaluación ni un plan de ejercicio.",
        ],
      },
      {
        h2: "Pausas activas: pequeños cambios, gran diferencia",
        list: [
          "Levántate y camina unos minutos cada 45–60 minutos de trabajo frente al computador.",
          "Alterna posiciones y adapta la pantalla a la altura de los ojos.",
          "Incluye movimiento variado durante la semana, no solo estiramientos.",
        ],
      },
      {
        h2: "¿Cuándo consultar?",
        paragraphs: [
          "Si el dolor dura más de unas semanas, reaparece con frecuencia o te impide trabajar. Si sientes pérdida de fuerza en las piernas, adormecimiento en la zona genital, fiebre o dolor muy intenso, consulta a un médico o a urgencias.",
        ],
      },
    ],
    note: "Este contenido es información general y no reemplaza una evaluación profesional individual.",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export const LATEST_POSTS = BLOG_POSTS.slice(0, 3);
