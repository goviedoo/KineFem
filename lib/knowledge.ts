// Base de conocimiento local del asistente de KineFem Chile.
// Se usa para (1) entregar contexto al LLM (RAG simple por palabras clave) y
// (2) responder con un fallback local si el proveedor LLM no está disponible.
// Contenido basado en la información publicada por KineFem Chile; no incluye
// precios, diagnósticos ni indicaciones individuales.

export type KbEntry = {
  id: string;
  tema: string;
  keywords: string[];
  resumen: string;
};

export const KB: KbEntry[] = [
  {
    id: "piso-pelvico",
    tema: "Piso pélvico y rehabilitación",
    keywords: [
      "piso pelvico",
      "suelo pelvico",
      "rehabilitacion piso pelvico",
      "musculos pelvicos",
      "pelvis",
      "kegel",
      "ejercicios kegel",
      "debilidad piso pelvico",
      "tension piso pelvico",
      "salud pelvica",
    ],
    resumen:
      "El piso pélvico es un conjunto de músculos y tejidos de sostén en la parte inferior de la pelvis. Participa en sostener órganos pélvicos, en el control de la orina y las deposiciones y en la respuesta sexual. La rehabilitación de piso pélvico evalúa fuerza, coordinación, relajación y hábitos para armar un plan individual; no es una misma rutina para todas las personas. Los ejercicios de Kegel pueden ayudar en algunos casos de incontinencia, pero no son adecuados para todo el mundo: conviene evaluar primero si necesitas fortalecer, relajar o coordinar la musculatura. En KineFem la primera evaluación parte con una conversación sobre síntomas y antecedentes; cualquier evaluación física o exploración interna se explica antes y requiere tu consentimiento, y puedes pedir una pausa o rechazarla.",
  },
  {
    id: "escapes-orina",
    tema: "Escapes de orina e incontinencia",
    keywords: [
      "escapes de orina",
      "escape de orina",
      "se me escapa la orina",
      "incontinencia",
      "incontinencia urinaria",
      "orina al toser",
      "orina al reir",
      "orina al saltar",
      "orina al hacer ejercicio",
      "perdida de orina",
      "ganas de orinar",
    ],
    resumen:
      "Perder orina al toser, reír, saltar o levantar peso puede corresponder a incontinencia urinaria de esfuerzo. No hace falta esperar a que el escape sea abundante para consultar: una evaluación kinésica permite conocer qué factores participan y definir un tratamiento. Los escapes no tienen una única causa ni se explican solo por la edad o por el parto; embarazo, parto y otros cambios pueden alterar la continencia. La kinesiología de piso pélvico puede trabajar coordinación, fuerza y hábitos, según cada caso. Si los escapes son abundantes, aparecen de golpe, hay dolor, fiebre o sangre en la orina, corresponde consultar a un profesional médico.",
  },
  {
    id: "dolor-relaciones",
    tema: "Dolor durante las relaciones sexuales y dolor pélvico",
    keywords: [
      "dolor relaciones sexuales",
      "dolor al tener relaciones",
      "dispareunia",
      "dolor en relaciones",
      "dolor sexual",
      "dolor pelvico",
      "dolor en la pelvis",
      "dolor en relaciones sexuales",
      "vaginismo",
    ],
    resumen:
      "Si las relaciones sexuales duelen de forma frecuente o intensa, corresponde una evaluación profesional. La causa puede ser ginecológica, muscular u otra, por lo que la kinesiología de piso pélvico puede formar parte del tratamiento cuando corresponde, sin reemplazar el estudio de otras causas. Ayuda describir si la molestia aparece en la entrada vaginal o más profunda, cuándo comenzó y si ocurre en otras situaciones. En KineFem la atención es respetuosa: se conversa primero, se explica cada paso y cualquier evaluación requiere tu consentimiento. Si el dolor es intenso o súbito, o se acompaña de fiebre o sangrado, consulta a un médico o a urgencias.",
  },
  {
    id: "embarazo",
    tema: "Kinesiología durante el embarazo",
    keywords: [
      "embarazo",
      "embarazada",
      "gestacion",
      "kinesiologia embarazo",
      "kinesiologia para embarazadas",
      "dolor lumbar embarazo",
      "dolor pelvico embarazo",
      "ejercicio embarazo",
      "preparacion parto",
      "movimiento embarazo",
      "cuando comenzar kinesiologia embarazo",
    ],
    resumen:
      "No existe una semana única para comenzar kinesiología durante el embarazo: depende de tu estado de salud, tus síntomas, tus objetivos y las indicaciones de tu equipo obstétrico. Motivos de consulta frecuentes son dolor lumbo-pélvico, escapes de orina, dudas sobre cómo moverse y preparación física para el parto. La atención adapta la evaluación, el movimiento y el ejercicio terapéutico a la etapa gestacional y a cómo te sientes, sin rutinas estándar. La modalidad puede ser presencial en Providencia, a domicilio (según comuna y disponibilidad) u online. Si tienes sangrado, dolor intenso, pérdida de líquido o contracciones, acude a tu equipo tratante o a urgencias.",
  },
  {
    id: "postparto",
    tema: "Recuperación postparto y cesárea",
    keywords: [
      "postparto",
      "posparto",
      "cesarea",
      "recuperacion postparto",
      "kinesiologia postparto",
      "despues del parto",
      "volver a correr",
      "volver al ejercicio",
      "ejercicio despues del parto",
      "puerperio",
    ],
    resumen:
      "La recuperación física después del nacimiento es gradual y distinta para cada mujer: importan el tipo de parto, la cicatrización, el cansancio, los síntomas y las indicaciones médicas. Tras un parto sin complicaciones, algunas actividades suaves pueden retomarse cuando te sientas preparada; después de una cesárea o un parto con complicaciones conviene consultar antes de aumentar el esfuerzo. Volver a correr exige una decisión distinta de volver a caminar. La kinesiología postparto evalúa movilidad, abdomen, zona pélvica y funcionalidad para progresar con ejercicios adaptados. Si hay fiebre, herida con secreción, dolor intenso, sangrado abundante o síntomas que empeoran, consulta a tu equipo médico.",
  },
  {
    id: "diastasis",
    tema: "Diástasis abdominal",
    keywords: [
      "diastasis",
      "diastasis abdominal",
      "separacion abdominal",
      "rectos abdominales",
      "abdomen postparto",
      "guata postparto",
      "musculos abdominales",
    ],
    resumen:
      "La diástasis abdominal es el aumento de la separación entre los músculos rectos del abdomen. Puede aparecer durante el embarazo y disminuir durante la recuperación. No es solo una medida ni un tema estético: la evaluación considera cómo respiras, te mueves y respondes a las tareas diarias. Si persiste, genera molestias o dificulta actividades cotidianas, una evaluación kinésica puede orientar los siguientes pasos y un plan de ejercicio progresivo.",
  },
  {
    id: "rehabilitacion-fisica",
    tema: "Rehabilitación física y traumatológica",
    keywords: [
      "rehabilitacion fisica",
      "traumatologia",
      "lesion",
      "esguince",
      "lumbalgia",
      "dolor lumbar",
      "dolor de espalda",
      "dolor cervical",
      "hombro",
      "rodilla",
      "contractura",
      "cirugia",
      "postoperatorio",
      "movilidad",
    ],
    resumen:
      "La rehabilitación física y traumatológica aborda dificultades de movimiento y función relacionadas con lesiones o molestias musculoesqueléticas (por ejemplo, dolor lumbar, cervical, de hombro o rodilla). Parte de una evaluación individual y de objetivos realistas; puede incluir ejercicio terapéutico, orientación y seguimiento. En episodios de dolor lumbar sin señales de alarma suele recomendarse mantener actividad adaptada en lugar de reposo prolongado en cama. Puedes consultar directamente por una evaluación; si tienes exámenes o indicaciones médicas, tráelos. Si hay pérdida de fuerza, adormecimiento, fiebre o dolor muy intenso, consulta a un médico o urgencias.",
  },
  {
    id: "respiratoria",
    tema: "Kinesiología respiratoria",
    keywords: [
      "kinesiologia respiratoria",
      "respiratoria",
      "tos",
      "mocos",
      "flemas",
      "guagua con tos",
      "bebe con tos",
      "bronquiolitis",
      "asmatico",
      "resfrio",
      "congestion",
      "dificultad para respirar",
    ],
    resumen:
      "La kinesiología respiratoria participa en el manejo de determinadas condiciones respiratorias en niños y adultos, según evaluación e indicación clínica. Tener tos o mocos no basta para decidir por sí solo que una guagua necesita kinesiología respiratoria: depende de la evaluación médica y del diagnóstico. Si hay dificultad para respirar, respiración rápida, hundimiento de costillas o espacios entre costillas, labios azulados, silbidos o pausas respiratorias, la prioridad es atención de urgencia (131 SAMU o servicio de urgencia), no reservar una sesión. La kinesiología respiratoria no reemplaza la atención médica ni resuelve urgencias.",
  },
  {
    id: "adulto-mayor",
    tema: "Kinesiología para el adulto mayor y prevención de caídas",
    keywords: [
      "adulto mayor",
      "persona mayor",
      "personas mayores",
      "tercera edad",
      "caidas",
      "prevencion de caidas",
      "equilibrio",
      "marcha",
      "autonomia",
      "fuerza",
      "abuelo",
      "abuela",
    ],
    resumen:
      "La kinesiología para personas mayores trabaja fuerza, movilidad, equilibrio, marcha y actividades diarias, con metas definidas según lo que cada persona necesita y quiere seguir haciendo. La edad por sí sola no determina el tratamiento: importan las capacidades actuales, los antecedentes, el entorno y los objetivos, y la familia o cuidadores pueden participar si la persona lo desea. Para prevenir caídas conviene revisar el hogar (luz, cables, desniveles, apoyos del baño) y la movilidad; el entrenamiento adaptado de fuerza y equilibrio puede ser parte del apoyo. Si hubo una caída con golpe de cabeza, desorientación, dolor intenso o imposibilidad de caminar, consulta a urgencias.",
  },
  {
    id: "estimulacion-temprana",
    tema: "Estimulación temprana y desarrollo motor",
    keywords: [
      "estimulacion temprana",
      "desarrollo motor",
      "bebe",
      "guagua",
      "lactante",
      "hitos",
      "caminar",
      "gatear",
      "sostener la cabeza",
      "retraso motor",
      "kinesiologia infantil",
    ],
    resumen:
      "La estimulación temprana acompaña el desarrollo motor durante los primeros años de vida. Observa la etapa del niño o niña, su manera de explorar, las inquietudes de la familia y los antecedentes relevantes. No busca adelantar etapas ni comparar a todos los niños con un mismo calendario: respeta el ritmo de cada uno y considera el juego, el movimiento espontáneo y la participación de la familia. Se puede consultar desde la etapa de lactante si hay inquietudes o si un profesional recomendó evaluación. La familia participa activamente y recibe orientación para continuar en casa.",
  },
  {
    id: "dermatofuncional",
    tema: "Kinesiología dermatofuncional, cicatrices y drenaje linfático",
    keywords: [
      "dermatofuncional",
      "kinesiologia dermatofuncional",
      "cicatriz",
      "cicatrices",
      "drenaje linfatico",
      "linfedema",
      "piel",
      "tejidos",
      "postquirurgico",
      "cicatriz cesarea",
      "adherencias",
    ],
    resumen:
      "La kinesiología dermatofuncional evalúa y aborda alteraciones funcionales de la piel y los tejidos asociados, cuando corresponde, incluidos algunos procesos de recuperación posteriores a procedimientos o cirugías. Las características de una cicatriz, el momento de recuperación, los antecedentes y las indicaciones médicas determinan qué técnicas son adecuadas; no todas se aplican en cualquier etapa. Puede incluir evaluación de cicatrices y técnicas de drenaje linfático manual según cada caso. Si notas cambios de color, secreción, calor o dolor en una herida o cicatriz, consulta a tu médico.",
  },
  {
    id: "masoterapia",
    tema: "Masoterapia y bienestar",
    keywords: [
      "masoterapia",
      "masaje",
      "masaje terapéutico",
      "masaje relajacion",
      "tension muscular",
      "estres",
      "contracturas",
      "bienestar",
      "drenaje",
    ],
    resumen:
      "La masoterapia utiliza técnicas manuales con objetivos de bienestar corporal y de abordaje de ciertas tensiones musculares. No es lo mismo que un plan de rehabilitación kinésica ni reemplaza una evaluación clínica cuando hay síntomas persistentes o de causa desconocida. En la conversación inicial se definen la zona y el objetivo de la sesión, considerando antecedentes relevantes. Puede coordinarse en consulta en Providencia, a domicilio (según comuna y disponibilidad) u online solo cuando corresponde orientación y no la técnica manual.",
  },
  {
    id: "modalidades",
    tema: "Modalidades de atención: presencial, domicilio y online",
    keywords: [
      "modalidad",
      "modalidades",
      "domicilio",
      "a domicilio",
      "presencial",
      "online",
      "videollamada",
      "rehabilitacion online",
      "donde atienden",
      "comunas",
      "nunoa",
      "las condes",
      "lo barnechea",
      "macul",
      "penalolen",
      "santiago centro",
      "providencia",
      "valparaiso",
      "v region",
      "quinta region",
      "direccion",
      "ubicacion",
    ],
    resumen:
      "KineFem atiende en tres modalidades: (1) Presencial en consulta, en Av. Nueva Providencia 2250, Providencia, a pasos del metro Los Leones; (2) A domicilio, donde la kinesióloga va a tu casa, en Providencia, Ñuñoa, Las Condes, Lo Barnechea, Macul, Santiago, Peñalolén y otras comunas cercanas, además de la V Región (sujeto a confirmación de disponibilidad para tu comuna); (3) Online, rehabilitación por videollamada con ejercicios guiados y seguimiento. La modalidad domiciliaria es cómoda en embarazo, postparto, para personas mayores o cuando trasladarse es difícil. Al reservar puedes elegir la modalidad; si eliges domicilio, indícanos tu comuna.",
  },
  {
    id: "isapres",
    tema: "Isapres y reembolso",
    keywords: [
      "isapre",
      "isapres",
      "reembolso",
      "banmedica",
      "colmena",
      "consalud",
      "cruz blanca",
      "cruzblanca",
      "esencial",
      "nueva masvida",
      "masvida",
      "vida tres",
      "vidatres",
      "fonasa",
      "convenio",
      "reembolsar",
      "boleta",
    ],
    resumen:
      "KineFem Chile trabaja con todas las isapres: puedes solicitar el reembolso de tus atenciones según la cobertura de tu plan (Banmédica, Colmena, Consalud, Cruz Blanca, Esencial, Nueva Masvida y Vida Tres, entre otras). No hay valores publicados en el sitio: el valor de la atención y los detalles de la boleta se informan al coordinar tu hora por WhatsApp (+56 9 3370 9683) o al correo giannioviedoo@gmail.com. No inventes precios ni porcentajes de cobertura.",
  },
  {
    id: "agendamiento",
    tema: "Cómo agendar una hora",
    keywords: [
      "agendar",
      "agenda",
      "reservar",
      "reserva",
      "hora",
      "pedir hora",
      "solicitar hora",
      "turnos",
      "cita",
      "disponibilidad",
      "horario",
      "horarios",
      "cuando atienden",
      "precio",
      "valor",
      "cuanto cuesta",
      "cuanto sale",
      "tarifa",
    ],
    resumen:
      "Para reservar una hora puedes usar el formulario de agenda online del sitio (ruta /agendamiento): eliges día, horario, tratamiento y modalidad, completas tus datos y aceptas la política de privacidad. Las sesiones duran 60 minutos. Luego recibirás un correo con la solicitud y el equipo de KineFem te contactará por WhatsApp o correo para confirmar la hora. También puedes escribir por WhatsApp al +56 9 3370 9683. Horario de atención: lunes a viernes de 9:00 a 19:00 y sábado de 9:00 a 18:00; domingo cerrado. La agenda online es solo referencial en cuanto a valores: los precios no están publicados en el sitio, se informan al coordinar.",
  },
  {
    id: "equipo",
    tema: "Equipo y fundadora",
    keywords: [
      "quienes somos",
      "equipo",
      "catherine",
      "catherine mickman",
      "fundadora",
      "directora",
      "kinesiologa",
      "profesional",
      "experiencia",
      "kinefem",
      "historia",
    ],
    resumen:
      "KineFem Chile fue fundada y dirigida por Catherine Mickman, kinesióloga. El equipo acompaña la salud y el bienestar de mujeres y familias en embarazo, postparto, salud pélvica, rehabilitación y movimiento, con un enfoque de funcionalidad y acompañamiento respetuoso: escuchar primero, evaluar con cuidado y explicar cada paso. La atención se centra en la mujer y la familia, desde la infancia hasta la adultez mayor.",
  },
  {
    id: "primera-evaluacion",
    tema: "Primera evaluación y consentimiento",
    keywords: [
      "primera evaluacion",
      "primera consulta",
      "primera atencion",
      "que esperar",
      "que llevar",
      "consentimiento",
      "exploracion interna",
      "evaluacion piso pelvico",
      "como es la evaluacion",
      "duele",
    ],
    resumen:
      "La primera evaluación comienza con una conversación sobre tus síntomas, antecedentes y objetivos. Puede incluir evaluación física y, cuando corresponde, una exploración interna que debe explicarse previamente y contar con tu consentimiento. Puedes preguntar, pedir una pausa o rechazar esa exploración. Conviene llevar antecedentes médicos relevantes, exámenes o indicaciones si los tienes, y ropa cómoda. La evaluación se adapta a tu motivo de consulta (escapes de orina, dolor, sensación de peso, dificultad para evacuar, retorno al movimiento, etc.).",
  },
  {
    id: "urgencias",
    tema: "Señales de alarma y urgencias",
    keywords: [
      "urgencia",
      "emergencia",
      "dolor en el pecho",
      "dificultad para respirar",
      "no puede respirar",
      "sangrado abundante",
      "fiebre alta",
      "convulsion",
      "desmayo",
      "labios morados",
      "hundimiento de costillas",
      "pausas respiratorias",
      "pensamientos de hacerme dano",
      "me quiero morir",
      "sangre en la orina",
      "dolor de cabeza intenso",
    ],
    resumen:
      "KineFem no atiende urgencias. Ante dificultad para respirar, respiración muy rápida, hundimiento de costillas, labios azulados, pausas respiratorias, dolor intenso en el pecho, sangrado abundante, fiebre alta en un bebé, desmayo o convulsiones, acude al servicio de urgencia más cercano o llama al 131 (SAMU). Si estás en crisis o con pensamientos de hacerte daño, llama al 4141 (Línea de Prevención del Suicidio) o concurre a urgencias. La reserva de una hora no reemplaza la atención de urgencia.",
  },
  {
    id: "contacto",
    tema: "Contacto y redes",
    keywords: [
      "contacto",
      "telefono",
      "whatsapp",
      "correo",
      "email",
      "instagram",
      "facebook",
      "formulario",
      "escribir",
      "llamar",
      "mapa",
      "como llegar",
    ],
    resumen:
      "Puedes contactar a KineFem Chile por WhatsApp al +56 9 3370 9683, por correo a giannioviedoo@gmail.com o mediante el formulario de contacto del sitio (ruta /contacto). Consulta presencial: Av. Nueva Providencia 2250, Providencia, a pasos del metro Los Leones. Redes sociales: @kinefemchile en Instagram, KinefemChile en Facebook y kinefemchile en YouTube. Por el formulario público evita enviar diagnósticos, exámenes u otros antecedentes de salud sensibles; este canal no atiende urgencias.",
  },
  {
    id: "servicios",
    tema: "Tratamientos y servicios de KineFem",
    keywords: [
      "tratamientos",
      "servicios",
      "especialidades",
      "que hacen",
      "areas",
      "prestaciones",
      "kinesiologia",
    ],
    resumen:
      "KineFem Chile ofrece nueve tratamientos: rehabilitación de piso pélvico; kinesiología para embarazadas; recuperación postparto; rehabilitación física y traumatológica; kinesiología respiratoria; kinesiología para el adulto mayor; estimulación temprana; kinesiología dermatofuncional; y masoterapia y bienestar. Si no sabes qué tratamiento necesitas, puedes escribir contando tus síntomas y objetivos para orientarte, o elegir 'Evaluación kinesiológica integral (a definir)' al agendar.",
  },
];

/** Normaliza texto: minúsculas, sin tildes ni signos, espacios simples. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOPWORDS = new Set([
  "para", "como", "cuando", "donde", "porque", "sobre", "entre", "desde", "hasta", "tengo", "tiene", "puedo",
  "pueden", "hacen", "hacer", "saber", "quiero", "necesito", "hola", "buenas", "buenos", "dias", "tardes",
  "noches", "gracias", "usted", "ustedes", "nosotros", "ellos", "esta", "este", "esto", "estas", "estos",
  "pero", "mas", "muy", "sin", "con", "por", "que", "cual", "cuales", "quien", "quienes", "otra", "otro",
  "hora", "horas", "kinefem", "chile", "favor", "mejor", "algo", "todo", "también", "tambien", "solo", "solo",
]);

/** Busca las entradas más relevantes para una consulta. */
export function searchKnowledge(query: string, limit = 3): Array<KbEntry & { score: number }> {
  const norm = normalizeText(query);
  if (!norm) return [];
  const tokens = norm.split(" ").filter((t) => t.length >= 4 && !STOPWORDS.has(t));
  const scored = KB.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      const k = normalizeText(kw);
      if (k.length < 3) continue;
      if (norm.includes(k)) {
        // Frases largas pesan más que palabras sueltas.
        score += 4 + k.split(" ").length * 2;
      }
    }
    const haystack = normalizeText(`${entry.tema} ${entry.keywords.join(" ")} ${entry.resumen}`);
    for (const t of tokens) {
      if (haystack.includes(t)) score += 1.5;
    }
    return { ...entry, score };
  })
    .filter((e) => e.score >= 4)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

/** Frases de alarma que requieren derivación inmediata a urgencia (sin pasar por el LLM). */
const URGENCY_PATTERNS: RegExp[] = [
  /\bno (puede|puedo|podemos) respirar\b/,
  /\b(dificultad|dificultades) (para|al) respirar\b/,
  /\b(respiracion|respira) (muy )?(rapida|agitada|entrecortada)\b/,
  /\bhundimiento de (las )?costillas\b|\btiraje\b|\baleteo nasal\b/,
  /\b(labios|boca) (morad|azulad)/,
  /\bpausas? respiratorias?\b|\bapnea(s)? del (bebe|bebe|lactante|guagua)\b/,
  /\bdolor (intenso |fuerte )?(en el |de )?pecho\b|\bdolor toracico\b/,
  /\bsangrado (abundante|intenso|profuso)\b|\bhemorragia\b/,
  /\bfiebre (alta|muy alta)\b.*\b(bebe|bebe|guagua|lactante|recien nacido)\b|\b(bebe|bebe|guagua|lactante|recien nacido)\b.*\bfiebre\b/,
  /\bconvulsion(es)?\b|\bdesmay(o|e|o)\b|\binconsciencia\b/,
  /\bpensamientos? (de|suicidas?)\b|\bme quiero morir\b|\bhacerme dano\b|\bsuicidarme\b/,
  /\bsangre en la orina\b|\bno (puede|puedo) orinar\b/,
  /\bdolor de cabeza (muy )?(intenso|fuerte|el peor)\b/,
];

export function hasUrgencySignals(message: string): boolean {
  const norm = normalizeText(message);
  return URGENCY_PATTERNS.some((re) => re.test(norm));
}

export const URGENCY_REPLY =
  "Lo que describes puede requerir **atención médica inmediata**, y desde este chat no puedo evaluarlo ni reemplazar una urgencia. Por favor, acude al servicio de urgencia más cercano o llama al **131 (SAMU)**. Si hay dificultad para respirar, labios azulados, hundimiento de costillas, dolor intenso en el pecho, sangrado abundante, desmayo o convulsiones, no esperes: busca ayuda ahora. Si estás pasando por una crisis emocional, llama al **4141** (Línea de Prevención del Suicidio). Cuando estés estable, con gusto te orientamos para coordinar una evaluación kinésica en KineFem.";
