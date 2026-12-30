// Archivo editable de vecinos y diálogos dinámicos.
// Cada línea tiene versión "spicy" (con modismos/groserías de barrio) y "clean" (sin groserías).
// Usa {prod} para el nombre del producto y {price} para el precio.

export const NEIGHBORS = [
  {
    id: 'chismosa',
    name: 'Doña Chole',
    personality: 'La doña chismosa de la cuadra',
    voiceStyle: 'dona',
    fiadoChance: 0.15,
    paybackChance: 0.85,
    fiadoReaction: 'gossip',
    routine: ['Día', 'Atardecer'],
    likes: ['pan_dulce', 'tortillas', 'chicles'],
    variant: { skin: '#d49d73', hair: '#5a524d', shirt: '#e83e8c', stripe: '#f5d9eb', hasMustache: false, hasApron: true, hasGlasses: true, bodyScale: 1.08 },
    dialogues: {
      normal: [
        {
          spicy: '¡Buenas, mijito! ¿Ya supiste el chisme de los de El Óxido 24? Dame {prod}.',
          clean: '¡Buenas tardes, joven! ¿Ya supiste lo de El Óxido 24? Dame {prod}, porfa.',
        },
        {
          spicy: '¡Ay, hijo, qué caro está todo! ¿A poco ya subió {prod}? Bueno, dámelo.',
          clean: 'Uy, ¿a poco ya subió {prod}? Bueno, ni modo, dámelo de favor.',
        },
        {
          spicy: '¡Ay, qué calorón hace hoy, mijito! Pásame {prod} antes de que me derrita.',
          clean: '¡Hace muchísimo calor hoy! Pásame {prod} rápido, por favor.',
        },
        {
          spicy: '¡Aguas con los rateros, mijo! Me contaron que andan bravos. Dame {prod}.',
          clean: '¡Ten cuidado en la calle, vecino! Dame {prod}, por favor.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Ay, mijito, qué chula te quedó la tiendita! Ya nadie va a La Ahorradora. Dame {prod}.',
          clean: 'Oye, qué bonito te quedó el negocio. Ya nadie va a La Ahorradora. Dame {prod}.',
        },
        {
          spicy: 'Aquí sí atiendes con gusto, mijo, no como en El Óxido 24. Pásame {prod}.',
          clean: 'Aquí sí atienden rápido, no como en El Óxido 24. Pásame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¡Ay, hijo! ¿Cómo que no tienes {prod}? Surte bien, mijo.',
          clean: '¿Cómo que se te acabó {prod}? ¡Surte pronto para no ir hasta allá!',
        },
        {
          spicy: 'Qué lástima, mijito, justo necesitaba {prod}. Ahí luego regreso.',
          clean: 'Qué pena, justo necesitaba {prod}. Bueno, regreso más tarde.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Oye, mijito, no seas malito, fíame {prod} y mañana te traigo el doble.',
          clean: 'Oye, fíame {prod}, por favor, mañana sin falta te traigo el doble.',
        },
      ],
      fiadoAccepted: [
        {
          spicy: '¡Dios te lo pague, mijo! Mañana temprano te traigo tu dinero.',
          clean: '¡Muchas gracias! Qué amable, mañana te lo pago.',
        },
      ],
      fiadoRejected: [
        {
          spicy: '¡Ay, qué codo saliste, mijito! Bueno, ahí nos vemos pues.',
          clean: 'Bueno, entiendo, será para la otra pues.',
        },
      ],
      fiadoPayback: [
        {
          spicy: '¡Mira, mijito! Aquí está el doble de lo que te debía. Y dame {prod}.',
          clean: '¡Aquí tienes lo que te debía del fiado! Y de paso dame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Gracias, mijo! Cuídate mucho y no le fíes a cualquiera.', clean: '¡Muchas gracias, joven! Cuídese mucho.' },
        { spicy: '¡Ándale, mijito! Ahí te traigo el chisme completo al rato.', clean: '¡Gracias! Más tarde paso a saludar.' },
        { spicy: '¡Qué buen servicio, hijo! Dios te bendiga la tiendita.', clean: '¡Qué amable es usted! Que tenga buen día.' },
      ],
    },
  },
  {
    id: 'fiador',
    name: 'Don Beto',
    personality: 'El don que siempre pide fiado',
    fiadoChance: 0.65,
    paybackChance: 0.55,
    fiadoReaction: 'angry',
    routine: ['Atardecer', 'Noche'],
    likes: ['refrescos', 'elotes', 'chicles'],
    variant: { skin: '#c98e63', hair: '#2a2421', shirt: '#2f5d8c', stripe: '#e0d6c2', hasMustache: true, hasHat: true, bodyScale: 1.06 },
    dialogues: {
      normal: [
        {
          spicy: '¿Qué onda, carnal? Pásame {prod} porfa, hoy sí traigo feria.',
          clean: '¿Qué tal, vecino? Pásame {prod} por favor, hoy sí traigo cambio.',
        },
        {
          spicy: 'No manches, qué buena noche. Échame {prod}, aquí está tu billete.',
          clean: 'Buenas noches, vecino. Échame {prod}, aquí tienes.',
        },
        {
          spicy: '¡Simón, mi compa! Hoy sí vengo al tiro con la lana. Dame {prod}.',
          clean: '¡Buenas! Hoy sí traigo efectivo para {prod}.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡A la madre, ya tienes de todo aquí! Hasta Los Parecidos te envidian. Dame {prod}.',
          clean: '¡Vaya, ya tienes muchísimo surtido aquí! Dame {prod}, por favor.',
        },
      ],
      missingProduct: [
        {
          spicy: 'Chale, ¿sin {prod}? Y yo que traía ganas de gastar aquí...',
          clean: 'Lástima que no tengas {prod}, regreso al rato.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Fíame {prod}, no seas gacho. En la quincena te caigo con el doble.',
          clean: '¿Me fías {prod}, vecino? En la quincena te pago el doble.',
        },
        {
          spicy: 'Ahorita no traigo ni un peso, güey. ¿Me fías {prod}?',
          clean: 'Ahorita olvidé la cartera, ¿me puedes fiar {prod}?',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Eres a toda madre, vecino! Gracias.', clean: '¡Qué buena gente eres, vecino! Gracias.' },
      ],
      fiadoRejected: [
        { spicy: 'Chale, ni pedo... ahí para la otra.', clean: 'Bueno, ni modo... para la próxima.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Mira nomás! Aquí te pago el doble de lo que te quedé a deber. Y dame {prod}.',
          clean: '¡Aquí te traigo el doble de lo que te debía! Y dame {prod}, porfa.',
        },
      ],
      thanks: [
        { spicy: '¡Sale, compa! Ahí nos vidrios en la esquina.', clean: '¡Gracias, que pases buena noche!' },
        { spicy: '¡A toda madre, carnal! Mañana me doy otra vuelta.', clean: '¡Muchas gracias, vecino! Mañana regreso.' },
        { spicy: '¡Échale ganas al changarro, valedor! Nos vemos.', clean: '¡Que le vaya muy bien! Hasta luego.' },
      ],
    },
  },
  {
    id: 'godin',
    name: 'Lic. Mauricio',
    personality: 'El godín con prisa',
    fiadoChance: 0.1,
    paybackChance: 0.9,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día'],
    likes: ['recargas', 'papitas', 'refrescos'],
    variant: { skin: '#d9a782', hair: '#1e1b18', shirt: '#e6ecf2', stripe: '#223355', hasMustache: false, hasTie: true, hasGlasses: true, bodyScale: 0.96 },
    dialogues: {
      normal: [
        {
          spicy: '¡Apúrale, güey, que voy tarde al jale! Dame {prod} rápido.',
          clean: '¡Por favor rápido, que voy con el tiempo encima! Dame {prod}.',
        },
        {
          spicy: 'En El Óxido 24 hay una pinche fila enorme. Pásame {prod} de volada.',
          clean: 'En El Óxido 24 hay muchísima fila. Pásame {prod} de volada, por favor.',
        },
        {
          spicy: '¡Ponte las pilas, carnal! El jefe anda bien intenso hoy. Échame {prod}.',
          clean: '¡Por favor apúrate, que tengo junta! Échame {prod}.',
        },
      ],
      shopGrown: [
        {
          spicy: 'Qué chido que ya creciste, aquí sí me despachan en corto. Dame {prod}.',
          clean: 'Qué bien que ya creciste el negocio, aquí sí atienden rápido. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¡No manches, no hay {prod}! Me voy a tener que formar en la Bodega...',
          clean: '¡Qué mala suerte, no hay {prod}! Tendré que buscar en otro lado.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'No pasa la tarjeta aquí, ¿verdad? Fíame {prod}, mañana paso temprano.',
          clean: 'No traigo efectivo ahorita, ¿me fías {prod} para mañana?',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Mil gracias, me salvaste el día!', clean: '¡Muchas gracias, me salvaste!' },
      ],
      fiadoRejected: [
        { spicy: 'Híjole, qué mal plan. Ahí vengo luego.', clean: 'Entiendo, regreso más tarde.' },
      ],
      fiadoPayback: [
        {
          spicy: 'Te traigo lo del fiado con propina incluida. Dame {prod} también.',
          clean: 'Te pago lo del fiado con un extra. Y dame {prod}, por favor.',
        },
      ],
      thanks: [
        { spicy: '¡Gracias! Me salvaste de llegar tarde a la junta.', clean: '¡Gracias, hasta luego!' },
        { spicy: '¡Órale, qué rapidez! Ahí nos vemos mañana.', clean: '¡Excelente servicio! Nos vemos mañana.' },
        { spicy: '¡Vámonos recio! Qué bueno que atiendes rápido.', clean: '¡Muchas gracias, que tenga buen día!' },
      ],
    },
  },
  {
    id: 'mecanico',
    name: 'El Chuy',
    personality: 'El mecánico del taller de la esquina',
    fiadoChance: 0.25,
    paybackChance: 0.75,
    fiadoReaction: 'understanding',
    routine: ['Día', 'Atardecer'],
    likes: ['refrescos', 'tortillas', 'micheladas'],
    variant: { skin: '#b87d56', hair: '#1c1816', shirt: '#34495e', stripe: '#e67e22', hasMustache: true, hasCap: true, bodyScale: 1.12 },
    dialogues: {
      normal: [
        {
          spicy: '¿Qué onda, maestro? Ando todo engrasado del taller. Pásame {prod}.',
          clean: '¿Qué tal, maestro? Vengo saliendo del taller. Pásame {prod}, porfa.',
        },
        {
          spicy: '¡Está bien cabrón el calor allá abajo del carro! Échame {prod}.',
          clean: '¡Está pesadísimo el calor en el taller! Échame {prod}.',
        },
        {
          spicy: '¡Qué tranza, jefe! Acabo de sacar una chamba perrona. Dame {prod}.',
          clean: '¡Qué tal, jefe! Acabo de terminar un trabajo. Dame {prod}, porfa.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Ya pareces centro comercial, cabrón! Qué bueno verte crecer. Dame {prod}.',
          clean: '¡Ya está bien surtida la tiendita! Qué gusto verte crecer. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¿Ya se acabó {prod}? Ni modo, me voy a quedar con las ganas.',
          clean: '¿Se acabó {prod}? Bueno, ni modo, al rato vuelvo.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Fíame {prod}, no seas gacho; ahorita que me paguen la afinación te doy el doble.',
          clean: '¿Me fías {prod}? Ahorita que me paguen un servicio te doy el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Eres la banda, carnal! Ahorita regreso.', clean: '¡Muchas gracias, amigo! Al rato paso.' },
      ],
      fiadoRejected: [
        { spicy: 'Está bueno, jefe, no hay bronca.', clean: 'Está bien, jefe, no hay problema.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Ya cayó la chamba! Toma tu feria doble y dame {prod}.',
          clean: '¡Ya me pagaron! Toma el doble de lo que te debía y dame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Sale, maestro! Si falla la nave me avisas.', clean: '¡Gracias, maestro! Nos vemos.' },
        { spicy: '¡Chido, jefe! Ahí seguimos dándole a la talacha.', clean: '¡Muchas gracias, jefe! Ahí seguimos trabajando.' },
        { spicy: '¡Eres la banda, carnal! Al rato caigo por otro.', clean: '¡Gracias, amigo! Más tarde regreso.' },
      ],
    },
  },
  {
    id: 'enfermera',
    name: 'Lupita',
    personality: 'La enfermera que sale de guardia',
    voiceStyle: 'dona',
    fiadoChance: 0.15,
    paybackChance: 0.95,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Noche'],
    likes: ['pan_dulce', 'jabon', 'veladoras'],
    variant: { skin: '#cfa07a', hair: '#241c18', shirt: '#1fb8b2', stripe: '#ffffff', hasMustache: false, hasGlasses: true, bodyScale: 0.95 },
    dialogues: {
      normal: [
        {
          spicy: 'Salí cansadísima del turno, vecino. Pásame {prod} porfa.',
          clean: 'Salí cansadísima de la guardia, vecino. Pásame {prod}, porfa.',
        },
        {
          spicy: 'No manches, qué alivio verte abierto a esta hora. Dame {prod}.',
          clean: 'Qué alivio encontrarte abierto a esta hora. Dame {prod}, por favor.',
        },
      ],
      shopGrown: [
        {
          spicy: 'Mil veces mejor venir contigo que a Farmacia Los Parecidos. Dame {prod}.',
          clean: 'Prefiero mil veces venir aquí que a Farmacia Los Parecidos. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: 'Ay no, ¿tampoco tienes {prod}? Qué mala onda.',
          clean: 'Ay, ¿se te terminó {prod}? Bueno, gracias de todos modos.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Se me quedó la cartera en el hospital, ¿me fías {prod}?',
          clean: 'Olvidé mi monedero en el trabajo, ¿me fías {prod}?',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Te pasas de buena onda! Gracias.', clean: '¡Qué amable eres! Muchas gracias.' },
      ],
      fiadoRejected: [
        { spicy: 'No te preocupes, luego paso con calma.', clean: 'No hay problema, paso después.' },
      ],
      fiadoPayback: [
        {
          spicy: 'Aquí te pago el doble de ayer, gracias por el paro. Y dame {prod}.',
          clean: 'Aquí te pago lo de ayer al doble, gracias por el favor. Y dame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Descansa, veci! Qué alivio encontrarte abierto.', clean: '¡Que descanses, vecino!' },
        { spicy: '¡Mil gracias! Ya con esto aguanto hasta mañana.', clean: '¡Muchas gracias! Me salvaste el turno.' },
        { spicy: '¡Cuídate mucho en la noche, vecino! Nos vemos.', clean: '¡Cuídese mucho! Buenas noches.' },
      ],
    },
  },
  {
    id: 'nini',
    name: 'El Kevin',
    personality: 'El chavo nocturno del barrio',
    fiadoChance: 0.45,
    paybackChance: 0.35,
    fiadoReaction: 'angry',
    routine: ['Atardecer', 'Noche'],
    likes: ['papitas', 'micheladas', 'chicles'],
    variant: { skin: '#c98e63', hair: '#121214', shirt: '#7d2929', stripe: '#1c1c1c', hasMustache: false, hasCap: true, bodyScale: 0.94 },
    dialogues: {
      normal: [
        {
          spicy: '¿Qué tranza, güey? Saca {prod} pa la noche.',
          clean: '¿Qué onda, vecino? Dame {prod} para la noche.',
        },
        {
          spicy: 'No manches, ¿a poco ya subió {prod}? Todo sube menos el sueldo.',
          clean: '¿En serio ya subió {prod}? Bueno, dámelo pues.',
        },
        {
          spicy: '¡Cámara, mi tiendero! Échame {prod} pa cotorrear un rato.',
          clean: '¡Hola, vecino! Échame {prod} para pasar el rato.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Al chile ya eres el rey de la colonia! Pásame {prod}.',
          clean: '¡Ya eres la mejor tienda de la colonia! Pásame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: 'Chale, ni {prod} tienes, bro. Qué bajón.',
          clean: 'Híjole, no tienes {prod}. Qué lástima.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Fíame {prod}, no seas gacho, al rato te caigo con el doble.',
          clean: '¿Me fías {prod}, porfa? Al rato te pago el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Eres la mera vena! Ahí te veo.', clean: '¡Gracias, qué buena onda! Nos vemos.' },
      ],
      fiadoRejected: [
        { spicy: 'Uhh, qué codo... cámara pues.', clean: 'Bueno, ni modo... nos vemos.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Sí cumplo, carnal! Toma el doble y dame {prod}.',
          clean: '¡Aquí está lo que te debía al doble! Y dame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Cámara, ahí nos vidrios en el cotorreo!', clean: '¡Gracias, nos vemos!' },
        { spicy: '¡Eso es todo, carnal! Qué chido te quedó esto.', clean: '¡Muchas gracias! Que estés bien.' },
        { spicy: '¡Ahí te ves, mi tiendero! Ponte trucha.', clean: '¡Hasta luego, vecino!' },
      ],
    },
  },
  {
    id: 'taxista',
    name: 'Don Ramiro',
    personality: 'El taxista que conoce toda la ciudad',
    fiadoChance: 0.2,
    paybackChance: 0.8,
    fiadoReaction: 'gossip',
    routine: ['Día', 'Noche'],
    likes: ['recargas', 'hielo', 'refrescos'],
    variant: { skin: '#b57b52', hair: '#4a4542', shirt: '#f5c542', stripe: '#222222', hasMustache: true, hasCap: true, bodyScale: 1.05 },
    dialogues: {
      normal: [
        {
          spicy: '¡Está bien cabrón el tráfico hoy, mano! Échame {prod}.',
          clean: '¡Estuvo pesadísimo el tráfico hoy! Échame {prod}, porfa.',
        },
        {
          spicy: 'Aquí haciendo base un ratito. Dame {prod}, por favor.',
          clean: 'Haciendo una pausa rápida. Dame {prod}, por favor.',
        },
      ],
      shopGrown: [
        {
          spicy: 'Todos mis pasajes hablan de tu tiendita, ya dejaste atrás al Óxido 24. Dame {prod}.',
          clean: 'Todos los vecinos prefieren tu tiendita antes que El Óxido 24. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¿No hay {prod}? Híjole, voy a tener que seguir ruleteando.',
          clean: '¿Se acabó {prod}? Bueno, sigo en mi ruta pues.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Puro billete grande traigo, ¿me fías {prod} y en la siguiente vuelta te pago?',
          clean: 'No traigo cambio ahorita, ¿me fías {prod} para la siguiente vuelta?',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Gracias, campeón! En corto regreso.', clean: '¡Muchas gracias! Enseguida regreso.' },
      ],
      fiadoRejected: [
        { spicy: 'Ni hablar, jefe, así es el negocio.', clean: 'Entiendo, jefe, así es esto.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Palabra de taxista! Toma el doble y pásame {prod}.',
          clean: '¡Lo prometido es deuda! Toma el doble y pásame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Ahí te encargo la calle! Sigo ruleteando.', clean: '¡Que tengas buena noche! Gracias.' },
        { spicy: '¡Arre pues, campeón! Si ocupas viaje me chiflas.', clean: '¡Muchas gracias! Sigo en mi ruta.' },
        { spicy: '¡Sale, jefe! Qué buena esquina tienes aquí.', clean: '¡Gracias, jefe! Hasta la próxima.' },
      ],
    },
  },
  {
    id: 'estudiante',
    name: 'Sofi',
    personality: 'La universitaria desvelada',
    voiceStyle: 'dona',
    fiadoChance: 0.25,
    paybackChance: 0.85,
    fiadoReaction: 'understanding',
    routine: ['Atardecer', 'Noche'],
    likes: ['papitas', 'pan_dulce', 'recargas'],
    variant: { skin: '#deb08a', hair: '#3b2417', shirt: '#5e4b8b', stripe: '#f0e6ff', hasMustache: false, hasGlasses: true, bodyScale: 0.92 },
    dialogues: {
      normal: [
        {
          spicy: 'Ando estudiando hasta tarde y me urge {prod}, porfa.',
          clean: 'Estoy estudiando hasta tarde y necesito {prod}, por favor.',
        },
        {
          spicy: 'No manches, qué salvación que sigas abierto. Dame {prod}.',
          clean: 'Qué bueno que sigues abierto a esta hora. Dame {prod}, porfa.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Qué padre está tu tiendita! Ya ni me paro en La Ahorradora. Dame {prod}.',
          clean: '¡Qué bonita está tu tiendita! Ya no voy a La Ahorradora. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¿En serio no hay {prod}? Chale, voy a reprobar sin eso.',
          clean: '¿De verdad se acabó {prod}? Qué lástima.',
        },
      ],
      fiadoAsk: [
        {
          spicy: '¿Me fías {prod}, porfis? Mañana que me depositen te pago el doble.',
          clean: '¿Me fías {prod}, por favor? Mañana te pago el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Te amo, veci! Mil gracias.', clean: '¡Muchas gracias, eres muy amable!' },
      ],
      fiadoRejected: [
        { spicy: 'Bueno, ni modo... gracias igual.', clean: 'Bueno, entiendo... gracias igual.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Ya me depositaron! Aquí está el doble y dame {prod}.',
          clean: '¡Ya traigo tu pago al doble! Y dame {prod}, por favor.',
        },
      ],
      thanks: [
        { spicy: '¡Gracias, suerte! Ya me voy a desvelar con la tarea.', clean: '¡Muchas gracias, buenas noches!' },
        { spicy: '¡Te rifaste, veci! Me salvaste el semestre.', clean: '¡Mil gracias! Me ayudaste muchísimo.' },
        { spicy: '¡Bye, veci! Ahí te veo mañana por más.', clean: '¡Hasta luego, vecino! Gracias.' },
      ],
    },
  },
  {
    id: 'panadero',
    name: 'Don Lucho',
    personality: 'El velador de la cuadra',
    voiceStyle: 'dona',
    fiadoChance: 0.2,
    paybackChance: 0.85,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Noche'],
    likes: ['veladoras', 'pan_dulce', 'chicles'],
    variant: { skin: '#c4895e', hair: '#736d68', shirt: '#4d6647', stripe: '#d9e3d5', hasMustache: true, hasHat: true, bodyScale: 1.04 },
    dialogues: {
      normal: [
        {
          spicy: 'La noche está tranquila, pero hace falta {prod} pa aguantar el rondín.',
          clean: 'La noche está tranquila, necesito {prod} para el rondín.',
        },
        {
          spicy: '¿Qué tal, muchacho? Dame {prod} antes de que me gane el sueño en el rondín.',
          clean: 'Buenas noches, vecino. Dame {prod} para mantenerme despierto.',
        },
      ],
      shopGrown: [
        {
          spicy: 'Cómo has levantado la esquina, compa. Dame {prod}.',
          clean: 'Qué bien has levantado la tiendita, vecino. Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: 'Se te durmió el gallo con {prod}, vecino.',
          clean: 'Se terminó {prod}, vecino. Ahí para la otra.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Fíame {prod} ahorita, compa, en la mañana te paso el doble.',
          clean: '¿Me fías {prod}, vecino? En la mañana te pago el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Chido, compa! Aquí te cuido la fachada.', clean: '¡Gracias, vecino! Aquí cuido la calle.' },
      ],
      fiadoRejected: [
        { spicy: 'Bueno, ahí nos vemos en el rondín.', clean: 'Está bien, nos vemos en el rondín.' },
      ],
      fiadoPayback: [
        {
          spicy: 'Aquí está tu lana doble, compa. Y pásame {prod}.',
          clean: 'Aquí tienes el doble de lo que te debía. Y pásame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Pendientes en la cuadra, muchacho! Que descanses.', clean: '¡Buenas noches, seguimos pendientes!' },
        { spicy: '¡Gracias, joven! Cualquier cosa aquí ando en el rondín.', clean: '¡Muchas gracias! Aquí sigo vigilando.' },
        { spicy: '¡Que Dios te bendiga el negocio, hijo!', clean: '¡Que tenga excelente noche!' },
      ],
    },
  },
  {
    id: 'bryan',
    name: 'El Bryan',
    personality: 'El chakalito de la esquina',
    fiadoChance: 0.4,
    paybackChance: 0.45,
    fiadoReaction: 'angry',
    routine: ['Atardecer', 'Noche'],
    likes: ['micheladas', 'papitas', 'recargas'],
    variant: { skin: '#b87d56', hair: '#121214', shirt: '#1c1f26', stripe: '#f5c542', hasMustache: false, hasCap: true, hasChain: true, bodyScale: 0.96 },
    dialogues: {
      normal: [
        {
          spicy: '¿Qué tranza, valedor? Saca {prod} en corto, ¿no?',
          clean: '¿Qué tal, vecino? Dame {prod} rápido, por favor.',
        },
        {
          spicy: '¡Qué pasa, mi carnal! Aquí nomás cotorreando. Échame {prod}.',
          clean: '¡Hola, vecino! Aquí dando la vuelta. Échame {prod}.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡A perro, ya traes puro nivel en la esquina! Dame {prod}.',
          clean: '¡Qué bien quedó tu tienda! Dame {prod}, porfa.',
        },
      ],
      missingProduct: [
        {
          spicy: 'Chale, ¿ni {prod} hay? Ponte trucha, valedor.',
          clean: 'Qué lástima que no hay {prod}. Luego paso.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Échame la mano, carnal, fíame {prod} y al rato te caigo con el doble.',
          clean: '¿Me fías {prod}, vecino? Al rato te pago el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡A huevo, eres la neta! Cámara.', clean: '¡Muchas gracias, vecino! Nos vemos.' },
      ],
      fiadoRejected: [
        { spicy: '¡Chale, qué gacho eres! Cámara pues.', clean: 'Bueno, ni modo... nos vemos.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Aquí está tu billete doble, valedor! Y dame {prod}.',
          clean: '¡Aquí está lo que te debía al doble! Y dame {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Cámara, ahí nos topamos al rato!', clean: '¡Gracias, nos vemos!' },
        { spicy: '¡Chido por el paro, valedor! Ya me voy.', clean: '¡Muchas gracias, vecino!' },
        { spicy: '¡Al cien, carnal! Ahí luego caigo por más.', clean: '¡Hasta luego, gracias!' },
      ],
    },
  },
  {
    id: 'meche',
    name: 'Doña Meche',
    personality: 'La abuelita consentidora del barrio',
    voiceStyle: 'dona',
    fiadoChance: 0.1,
    paybackChance: 0.98,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día'],
    likes: ['pan_dulce', 'huevo', 'veladoras'],
    variant: { skin: '#d49d73', hair: '#b8b8b8', shirt: '#7b3fe4', stripe: '#f5ebd1', hasMustache: false, hasRebozo: true, hasBun: true, hasGlasses: true, bodyScale: 0.94 },
    dialogues: {
      normal: [
        {
          spicy: '¡Buenos días, mijito! ¿Me das {prod} para la casa, por favor?',
          clean: '¡Buenos días, joven! ¿Me da {prod} para la casa, por favor?',
        },
        {
          spicy: '¡Ay, qué trabajador eres, hijo! Pásame {prod}, dios te bendiga.',
          clean: '¡Qué trabajador es usted! Páseme {prod}, por favor.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Qué bonita tienes tu tiendita, mijito! Ya parece de las de antes. Dame {prod}.',
          clean: '¡Qué bonita tiene su tiendita! Dame {prod}, por favor.',
        },
      ],
      missingProduct: [
        {
          spicy: '¡Ay, mijito! Se te acabó {prod}, no te apures, vengo mañana.',
          clean: 'Se terminó {prod}, no se preocupe, regreso mañana.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Mijito, olvidé mi monedero en la mesa, ¿me fías {prod} para al rato?',
          clean: 'Joven, olvidé mi monedero, ¿me fía {prod} para más tarde?',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Muchas gracias, mijo! Ahorita te mando a mi nieto con el pago.', clean: '¡Muchas gracias! Más tarde se lo pago.' },
      ],
      fiadoRejected: [
        { spicy: 'No te preocupes, mijito, ahorita voy por mi cambio.', clean: 'No se preocupe, ahorita regreso con dinero.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Aquí está lo de hace rato y un extra, mijito! Y dame {prod}.',
          clean: '¡Aquí tiene su pago doble! Y deme {prod}, por favor.',
        },
      ],
      thanks: [
        { spicy: '¡Que Dios te bendiga, mijito! Qué buen muchacho eres.', clean: '¡Muchas gracias, buen día!' },
        { spicy: '¡Gracias, mijo! Ahorita le digo a mi hija que venga a comprarte.', clean: '¡Gracias! Recomendaré su tiendita.' },
        { spicy: '¡Cuídate mucho, mijito! Ahí nos vemos mañana.', clean: '¡Cuídese mucho, hasta mañana!' },
      ],
    },
  },
  {
    id: 'albanil',
    name: 'El Güero',
    personality: 'El albañil de la obra de enfrente',
    fiadoChance: 0.25,
    paybackChance: 0.85,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día', 'Atardecer'],
    likes: ['refrescos', 'tortillas', 'elotes'],
    variant: { skin: '#dfb18a', hair: '#785a32', shirt: '#3b6ea5', stripe: '#f5c542', hasMustache: true, hasHelmet: true, hasVest: true, bodyScale: 1.1 },
    dialogues: {
      normal: [
        {
          spicy: '¡Qué onda, patrón! Venimos de colar la losa, pásame {prod} en corto.',
          clean: '¡Buenas, patrón! Salimos un momento de la obra, pásame {prod}.',
        },
        {
          spicy: '¡Está perro el sol allá arriba, maestro! Échame {prod}.',
          clean: '¡Hace muchísimo sol en la obra! Échame {prod}, porfa.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Órale, patrón, ya levantaste buen negocio! Dame {prod}.',
          clean: '¡Qué bien levantó su negocio, patrón! Dame {prod}.',
        },
      ],
      missingProduct: [
        {
          spicy: '¿Sin {prod}, patrón? Ni modo, ahí en la tarde pasamos.',
          clean: '¿Se acabó {prod}? Bueno, pasamos más tarde.',
        },
      ],
      fiadoAsk: [
        {
          spicy: 'Fíame {prod}, patrón, el sábado que nos rayen te doy el doble.',
          clean: '¿Me fía {prod}, patrón? El sábado que nos paguen le doy el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Eso es todo, patrón! Gracias.', clean: '¡Muchas gracias, patrón!' },
      ],
      fiadoRejected: [
        { spicy: 'Sin bronca, jefe, ahorita vemos.', clean: 'No hay problema, jefe.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Ya cayó la raya, patrón! Toma tu doble y dame {prod}.',
          clean: '¡Ya nos pagaron, patrón! Aquí está el doble y deme {prod}.',
        },
      ],
      thanks: [
        { spicy: '¡Gracias, patrón, ahí seguimos pegándole a la mezcla!', clean: '¡Muchas gracias, patrón!' },
        { spicy: '¡Arre, maestro! En la tarde venimos por los chescos.', clean: '¡Gracias! En la tarde regresamos.' },
        { spicy: '¡Eso es todo, jefe! Que no falte el jale.', clean: '¡Muy amable, jefe! Hasta luego.' },
      ],
    },
  },
  {
    id: 'yessy',
    name: 'La Yessy',
    personality: 'La chava del salón de uñas',
    voiceStyle: 'dona',
    fiadoChance: 0.2,
    paybackChance: 0.85,
    fiadoReaction: 'gossip',
    routine: ['Día', 'Atardecer', 'Noche'],
    likes: ['papitas', 'micheladas', 'chicles'],
    variant: { skin: '#d9a782', hair: '#241412', shirt: '#e83e8c', stripe: '#ffffff', hasMustache: false, hasSunglasses: true, hasBun: true, bodyScale: 0.94 },
    dialogues: {
      normal: [
        {
          spicy: '¡Holis, veci! Dame {prod} rápido que dejé a una clienta con las uñas a medias.',
          clean: '¡Hola, vecino! Dame {prod} rápido, por favor.',
        },
        {
          spicy: 'Ay, qué calorón, veci. Pásame {prod} porfis.',
          clean: 'Qué calor hace, vecino. Pásame {prod}, por favor.',
        },
      ],
      shopGrown: [
        {
          spicy: '¡Qué aesthetic te quedó tu tiendita, veci! Dame {prod}.',
          clean: '¡Qué bonita quedó tu tiendita! Dame {prod}, porfa.',
        },
      ],
      missingProduct: [
        {
          spicy: '¡Ay no, cómo que no tienes {prod}! Qué oso, ahí luego vuelvo.',
          clean: 'Ay, qué pena que no tengas {prod}. Luego vuelvo.',
        },
      ],
      fiadoAsk: [
        {
          spicy: '¿Me fías {prod}, veci? Ahorita que me paguen unas acrílicas te doy el doble.',
          clean: '¿Me fías {prod}, vecino? Más tarde te pago el doble.',
        },
      ],
      fiadoAccepted: [
        { spicy: '¡Mil gracias, veci! Eres un sol.', clean: '¡Muchas gracias, vecino!' },
      ],
      fiadoRejected: [
        { spicy: 'Ay, qué serio saliste... bueno, ahí nos vemos.', clean: 'Bueno, entiendo... hasta luego.' },
      ],
      fiadoPayback: [
        {
          spicy: '¡Ya me pagaron las uñas! Toma el doble y dame {prod}.',
          clean: '¡Aquí está tu pago doble! Y dame {prod}, porfa.',
        },
      ],
      thanks: [
        { spicy: '¡Byeee, veci! Te quedaron súper padres tus precios.', clean: '¡Gracias, hasta luego!' },
        { spicy: '¡Mil gracias, veci! Si ocupas gelish me avisas.', clean: '¡Muchas gracias, vecino!' },
        { spicy: '¡Súper cool tu tienda, veci! Ahí te veo.', clean: '¡Nos vemos luego, gracias!' },
      ],
    },
  },
  {
    id: 'taquero',
    name: 'El Chino',
    personality: 'El taquero de la esquina',
    fiadoChance: 0.15,
    paybackChance: 0.9,
    fiadoReaction: 'understanding',
    routine: ['Atardecer', 'Noche'],
    likes: ['refrescos', 'hielo', 'tortillas'],
    variant: { skin: '#b87d56', hair: '#1a1614', shirt: '#f2f2f2', stripe: '#d92b2b', hasMustache: true, hasApron: true, hasCap: true, bodyScale: 1.08 },
    dialogues: {
      normal: [
        { spicy: '¡Qué onda, güero! Me quedé sin {prod} en el puesto, pásame uno.', clean: '¡Buenas noches! Se me terminó {prod} en el puesto, dame uno.' },
        { spicy: '¡Está buena la venta hoy en los tacos! Échame {prod} rápido.', clean: '¡Hay buena venta hoy! Échame {prod} rápido, porfa.' },
        { spicy: '¿Cómo ves al barrio hoy, compa? Dame {prod} pa llevar.', clean: '¿Cómo va la noche, vecino? Dame {prod} para llevar.' },
        { spicy: '¡Huele a puro pastor la cuadra! Pásame {prod}, porfa.', clean: '¡Buenas! Pásame {prod} antes de que llegue más gente.' },
      ],
      shopGrown: [
        { spicy: '¡Ya hasta pareces súper, compa! Qué chido verte crecer. Dame {prod}.', clean: '¡Qué grande está la tienda! Dame {prod}, porfa.' },
      ],
      missingProduct: [
        { spicy: '¡Híjole, me dejaste sin {prod} pal puesto! Ahí luego paso.', clean: 'Qué pena que no haya {prod}, regreso luego.' },
      ],
      fiadoAsk: [
        { spicy: 'Ahorita que cierre la plancha te pago el doble, ¿me fías {prod}?', clean: 'Al rato que cierre el puesto te pago el doble, ¿me fías {prod}?' },
      ],
      fiadoAccepted: [{ spicy: '¡Gracias, compa! Ahorita te mando unos de suadero.', clean: '¡Muchas gracias, vecino!' }],
      fiadoRejected: [{ spicy: 'Sin bronca, compa, ahorita saco de la caja.', clean: 'No hay problema, ahorita regreso.' }],
      fiadoPayback: [{ spicy: '¡Toma tu lana doble y pásame {prod}!', clean: '¡Aquí tienes el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Sale, güero! Ahí te caen unos de pastor al rato.', clean: '¡Gracias, vecino! Buenas noches.' },
        { spicy: '¡Arre pues, compa! Seguimos en la esquina.', clean: '¡Muchas gracias! Seguimos pendientes.' },
        { spicy: '¡Chido por el paro! Ahí nos vidrios.', clean: '¡Hasta luego, gracias!' },
      ],
    },
  },
  {
    id: 'tamalera',
    name: 'Doña Concha',
    personality: 'La señora de los tamales y atole',
    voiceStyle: 'dona',
    fiadoChance: 0.1,
    paybackChance: 0.95,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Noche'],
    likes: ['pan_dulce', 'huevo', 'veladoras'],
    variant: { skin: '#c4895e', hair: '#3b2417', shirt: '#d96b43', stripe: '#f5c542', hasMustache: false, hasRebozo: true, hasApron: true, bodyScale: 1.05 },
    dialogues: {
      normal: [
        { spicy: '¡Buenos días, mijito! Ya traigo la olla calientita. Dame {prod}.', clean: '¡Hola, joven! Ya está listo el puesto. Dame {prod}, porfa.' },
        { spicy: '¡Ay, hijo, qué fresquecita está la mañana! Pásame {prod}.', clean: '¡Qué fresca está la mañana! Pásame {prod}, por favor.' },
        { spicy: 'Aquí nomás de pasadita antes de que se acaben los verdes. Dame {prod}.', clean: 'De pasadita antes de seguir vendiendo. Dame {prod}.' },
        { spicy: '¡Qué gusto saludarte, mijo! Échame {prod} para la casa.', clean: '¡Qué gusto saludarte! Échame {prod}, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Qué chula tiendita tienes, mijo! Dame {prod}.', clean: '¡Qué bonita está tu tienda! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Ay, mijo, se te acabó {prod}! Ni modo.', clean: 'Qué lástima que se acabó {prod}.' }],
      fiadoAsk: [{ spicy: 'Fíame {prod}, mijo, ahorita que venda la primera docena te pago.', clean: '¿Me fías {prod}? Enseguida te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Dios te bendiga, mijo! Ahorita vuelvo.', clean: '¡Muchas gracias! Enseguida regreso.' }],
      fiadoRejected: [{ spicy: 'No te apures, mijito, ahorita vengo.', clean: 'No se preocupe, ahorita vuelvo.' }],
      fiadoPayback: [{ spicy: '¡Aquí está el doble, mijo! Y dame {prod}.', clean: '¡Aquí tiene su pago doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, mijito! Ahí te aparto un tamalito de rajas.', clean: '¡Muchas gracias, joven!' },
        { spicy: '¡Que vendas mucho hoy, hijo!', clean: '¡Que tenga muy buenas ventas!' },
        { spicy: '¡Cuídate del sereno, mijo! Nos vemos.', clean: '¡Cuídese mucho! Hasta luego.' },
      ],
    },
  },
  {
    id: 'repartidor',
    name: 'El Javi',
    personality: 'El repartidor de moto con prisa',
    fiadoChance: 0.15,
    paybackChance: 0.85,
    fiadoReaction: 'understanding',
    routine: ['Día', 'Atardecer', 'Noche'],
    likes: ['refrescos', 'recargas', 'papitas'],
    variant: { skin: '#cfa07a', hair: '#1e1916', shirt: '#ff6b2b', stripe: '#1c1f26', hasMustache: false, hasHelmet: true, hasVest: true, bodyScale: 0.96 },
    dialogues: {
      normal: [
        { spicy: '¡En corto, carnal, que traigo un pedido caliente en la mochila! Dame {prod}.', clean: '¡Rápido, porfa, que llevo un pedido! Dame {prod}.' },
        { spicy: '¡Qué tráfico tan perro! Pásame {prod} para agarrar pila.', clean: '¡Mucho tráfico hoy! Pásame {prod}, por favor.' },
        { spicy: '¡Aguas con los topes de la calle! Échame {prod} de volada.', clean: '¡Qué altos están los topes! Échame {prod}, porfa.' },
        { spicy: 'Aquí haciendo parada técnica, bro. Dame {prod}.', clean: 'Haciendo una parada rápida. Dame {prod}.' },
      ],
      shopGrown: [{ spicy: '¡Ya eres parada obligada de todos los repartidores! Dame {prod}.', clean: '¡Ya todos pasamos aquí! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Chale, ni {prod} hay! Me sigo en la ruta.', clean: 'Qué mal que no haya {prod}, sigo en mi ruta.' }],
      fiadoAsk: [{ spicy: 'Se me fue el cambio en gasolina, ¿me fías {prod}?', clean: 'No traigo cambio ahorita, ¿me fías {prod}?' }],
      fiadoAccepted: [{ spicy: '¡Eso es todo, bro! Al rato caigo.', clean: '¡Gracias! Más tarde paso.' }],
      fiadoRejected: [{ spicy: 'Cámara, no pasa nada, sigo rodando.', clean: 'Está bien, sigo trabajando.' }],
      fiadoPayback: [{ spicy: '¡Ya cayeron las propinas! Toma el doble y dame {prod}.', clean: '¡Aquí está el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Fierro pues, ahí nos vemos en la ruta!', clean: '¡Gracias, hasta luego!' },
        { spicy: '¡Chido, carnal! A seguirle dando a la moto.', clean: '¡Muchas gracias! Buen día.' },
        { spicy: '¡Pendientes, bro! Gracias por despachar rápido.', clean: '¡Gracias por la rapidez!' },
      ],
    },
  },
  {
    id: 'maestra',
    name: 'La Paty',
    personality: 'La maestra de primaria de la colonia',
    voiceStyle: 'dona',
    fiadoChance: 0.1,
    paybackChance: 0.98,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día'],
    likes: ['pan_dulce', 'chicles', 'jabon'],
    variant: { skin: '#d9a782', hair: '#4a2e1b', shirt: '#3b82c4', stripe: '#f5ebd1', hasMustache: false, hasGlasses: true, hasBun: true, bodyScale: 0.95 },
    dialogues: {
      normal: [
        { spicy: '¡Buenas, vecino! Vengo saliendo de la escuela con dolor de cabeza. Dame {prod}.', clean: '¡Buenos días! Salí de clases con mucho trabajo. Dame {prod}.' },
        { spicy: '¡Qué tremendo anduvieron los niños hoy! Pásame {prod}, porfa.', clean: '¡Qué movidos estuvieron los alumnos hoy! Pásame {prod}.' },
        { spicy: 'De camino a calificar cuadernos, vecino. Échame {prod}.', clean: 'Voy a revisar tareas, vecino. Échame {prod}, por favor.' },
        { spicy: '¡Qué bonito día hace hoy! ¿Me das {prod}?', clean: '¡Qué bonito día! ¿Me das {prod}, por favor?' },
      ],
      shopGrown: [{ spicy: '¡Diez de calificación para tu tiendita! Dame {prod}.', clean: '¡Qué bien organizada está tu tiendita! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Uy, qué lástima que se acabó {prod}! Luego paso.', clean: 'Qué pena que no tengas {prod}. Luego regreso.' }],
      fiadoAsk: [{ spicy: 'Dejé mi bolsa en la dirección, ¿me fías {prod} para mañana?', clean: 'Olvidé mi bolsa en la escuela, ¿me fías {prod}?' }],
      fiadoAccepted: [{ spicy: '¡Mil gracias, vecino! Mañana sin falta.', clean: '¡Muchas gracias! Mañana paso.' }],
      fiadoRejected: [{ spicy: 'Entiendo perfectamente, no se preocupe.', clean: 'Comprendo, no hay problema.' }],
      fiadoPayback: [{ spicy: '¡Aquí está su pago doble, cumplido! Y dame {prod}.', clean: '¡Aquí tiene el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Muchas gracias, que tenga excelente día!', clean: '¡Muchas gracias, buen día!' },
        { spicy: '¡Hasta mañana, vecino! Échele ganas.', clean: '¡Hasta mañana! Que esté bien.' },
        { spicy: '¡Saludos por allá, gracias!', clean: '¡Saludos y muchas gracias!' },
      ],
    },
  },
  {
    id: 'jubilado',
    name: 'Don Poncho',
    personality: 'El don jubilado que lee el periódico',
    voiceStyle: 'dona',
    fiadoChance: 0.12,
    paybackChance: 0.95,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día', 'Atardecer'],
    likes: ['pan_dulce', 'huevo', 'elotes'],
    variant: { skin: '#c98e63', hair: '#d4d4d4', shirt: '#589c78', stripe: '#f5ebd1', hasMustache: true, hasHat: true, hasGlasses: true, bodyScale: 1.02 },
    dialogues: {
      normal: [
        { spicy: '¡Qué tal, muchacho! Aquí nomás caminando un rato. Dame {prod}.', clean: '¡Buenos días, joven! Saliendo a caminar. Dame {prod}.' },
        { spicy: 'En mis tiempos esto costaba centavos, hijo. Pásame {prod}.', clean: 'Cómo cambian los precios, joven. Pásame {prod}, por favor.' },
        { spicy: '¡Qué sabroso airecito corre hoy en la esquina! Échame {prod}.', clean: '¡Qué agradable clima hace hoy! Échame {prod}.' },
        { spicy: 'Vine por mi mandadito de la tarde, joven. Dame {prod}.', clean: 'Vine por mi encargo de la tarde. Dame {prod}, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Así se trabaja, muchacho! Qué buena tienda levantaste. Dame {prod}.', clean: '¡Qué excelente tienda tiene! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Vaya, se terminó {prod}! Será mañana pues.', clean: 'Se terminó {prod}, regreso mañana.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, muchacho? Mañana que cobre mi pensión te pago el doble.', clean: '¿Me fía {prod}? Mañana le pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Qué buen muchacho eres! Gracias.', clean: '¡Muchas gracias, joven!' }],
      fiadoRejected: [{ spicy: 'Haces bien, hijo, cuentas claras.', clean: 'Entiendo perfectamente, joven.' }],
      fiadoPayback: [{ spicy: '¡Palabra de señor! Toma el doble y dame {prod}.', clean: '¡Aquí tiene su pago doble! Y deme {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, muchacho! Sigue echándole ganas.', clean: '¡Muchas gracias, joven!' },
        { spicy: '¡Ahí te veo mañana en mi caminata, hijo!', clean: '¡Nos vemos mañana! Gracias.' },
        { spicy: '¡Que te vaya muy bien en la venta!', clean: '¡Que tenga muy buenas ventas!' },
      ],
    },
  },
  {
    id: 'barrendero',
    name: 'El Chemo',
    personality: 'El barrendero madrugador de la colonia',
    fiadoChance: 0.2,
    paybackChance: 0.9,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día'],
    likes: ['refrescos', 'pan_dulce', 'tortillas'],
    variant: { skin: '#b57b52', hair: '#2a2421', shirt: '#ff6b2b', stripe: '#d9ff47', hasMustache: true, hasCap: true, hasVest: true, bodyScale: 1.04 },
    dialogues: {
      normal: [
        { spicy: '¡Buenos días, mi tiendero! Ya dejamos limpia la cuadra. Dame {prod}.', clean: '¡Buenos días! Ya barrimos toda la calle. Dame {prod}, porfa.' },
        { spicy: '¡Qué madrugón nos dimos hoy, compa! Pásame {prod}.', clean: '¡Empezamos temprano hoy! Pásame {prod}, por favor.' },
        { spicy: 'Aquí haciendo pausa antes de seguirle con la escoba. Échame {prod}.', clean: 'Haciendo una pausa rápida. Échame {prod}, porfa.' },
        { spicy: '¡Cómo tiran basura los vecinos, caray! Dame {prod}.', clean: '¡Cuánto trabajo hay hoy en la calle! Dame {prod}.' },
      ],
      shopGrown: [{ spicy: '¡Ya hasta brilla tu banqueta, carnal! Dame {prod}.', clean: '¡Qué bonita se ve tu esquina! Dame {prod}.' }],
      missingProduct: [{ spicy: '¿Se acabó {prod}? Ni modo, al rato vuelvo.', clean: 'Se terminó {prod}, regreso luego.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod} pa aguantar el turno? En la tarde te pago el doble.', clean: '¿Me fías {prod} para el turno? En la tarde pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Gracias, compa! Ahorita regreso.', clean: '¡Muchas gracias!' }],
      fiadoRejected: [{ spicy: 'No hay bronca, jefe, ahí vemos.', clean: 'No hay problema, jefe.' }],
      fiadoPayback: [{ spicy: '¡Toma tu pago doble, cumplido! Y dame {prod}.', clean: '¡Aquí tiene su pago doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Sale, compa! Ahí le seguimos barriendo.', clean: '¡Gracias, buen día!' },
        { spicy: '¡Chido, carnal! Cualquier cosa aquí ando.', clean: '¡Muchas gracias, nos vemos!' },
        { spicy: '¡Que vendas mucho hoy, mi chavo!', clean: '¡Que tenga buenas ventas!' },
      ],
    },
  },
  {
    id: 'jugos',
    name: 'La Güera',
    personality: 'La señora de los jugos y licuados',
    voiceStyle: 'dona',
    fiadoChance: 0.12,
    paybackChance: 0.95,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día'],
    likes: ['hielo', 'elotes', 'huevo'],
    variant: { skin: '#e0b692', hair: '#d9a441', shirt: '#f5c542', stripe: '#38c994', hasMustache: false, hasApron: true, hasBun: true, bodyScale: 1.02 },
    dialogues: {
      normal: [
        { spicy: '¡Hola, corazón! Ya empecé a exprimir naranjas. Dame {prod}.', clean: '¡Hola, vecino! Ya abrí el puesto de jugos. Dame {prod}.' },
        { spicy: '¡Ay, qué rico sol hace hoy! Pásame {prod}, porfa.', clean: '¡Qué bonito sol! Pásame {prod}, por favor.' },
        { spicy: 'Me faltó {prod} para los clientes de la mañana, échame uno.', clean: 'Me faltó {prod} en el puesto, dame uno porfa.' },
        { spicy: '¡Ándale, güero, dame {prod} que ya se juntó la gente!', clean: '¡Rápido, porfa, dame {prod} que tengo clientes!' },
      ],
      shopGrown: [{ spicy: '¡Qué surtido tienes ya, corazón! Dame {prod}.', clean: '¡Qué buen surtido tienes! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Ay, se te acabó {prod}! Bueno, luego paso.', clean: 'Qué pena que no hay {prod}, luego paso.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, corazón? Ahorita te mando el doble.', clean: '¿Me fías {prod}? Enseguida te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Eres un amor! Ahorita te pago.', clean: '¡Muchas gracias, qué amable!' }],
      fiadoRejected: [{ spicy: 'No te preocupes, corazón, ahorita vengo.', clean: 'No hay problema, ahorita vuelvo.' }],
      fiadoPayback: [{ spicy: '¡Aquí está tu doble, cielo! Y dame {prod}.', clean: '¡Aquí tienes el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, corazón! Ahí te mando un vampiro de betabel.', clean: '¡Muchas gracias, buen día!' },
        { spicy: '¡Qué lindo eres! Nos vemos al rato.', clean: '¡Hasta luego, gracias!' },
        { spicy: '¡Que tengas un día bien chido!', clean: '¡Que tenga excelente día!' },
      ],
    },
  },
  {
    id: 'prepa',
    name: 'El Toño',
    personality: 'El chavo de la prepa con mochila',
    fiadoChance: 0.35,
    paybackChance: 0.65,
    fiadoReaction: 'angry',
    routine: ['Día', 'Atardecer'],
    likes: ['papitas', 'chicles', 'refrescos'],
    variant: { skin: '#cfa07a', hair: '#1c1816', shirt: '#3b6ea5', stripe: '#ffffff', hasMustache: false, hasCap: true, hasChain: true, bodyScale: 0.94 },
    dialogues: {
      normal: [
        { spicy: '¡Qué onda, jefe! Salimos temprano de la prepa, dame {prod}.', clean: '¡Hola! Salí temprano de clases, dame {prod}, porfa.' },
        { spicy: '¡No manches, el profe nos dejó un chorro de tarea! Échame {prod}.', clean: '¡Tenemos mucha tarea hoy! Échame {prod}, por favor.' },
        { spicy: 'Pásame {prod} en corto antes de que pase el camión.', clean: 'Pásame {prod} rápido antes de que pase mi camión.' },
        { spicy: '¡Qué onda, bro! ¿A cuánto {prod}? Dámelo.', clean: '¡Hola! ¿Cuánto cuesta {prod}? Dámelo, porfa.' },
      ],
      shopGrown: [{ spicy: '¡Tu tiendita es la onda de toda la prepa! Dame {prod}.', clean: '¡Todos mis amigos vienen aquí! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Chale, ni {prod} hay! Ni modo.', clean: 'Qué lástima que no haya {prod}.' }],
      fiadoAsk: [{ spicy: 'Me gasté todo en las copias, ¿me fías {prod}?', clean: 'No traigo cambio ahorita, ¿me fías {prod}?' }],
      fiadoAccepted: [{ spicy: '¡Gracias, jefe, eres la banda!', clean: '¡Muchas gracias!' }],
      fiadoRejected: [{ spicy: 'Uhh, ni modo... cámara pues.', clean: 'Bueno, ni modo... nos vemos.' }],
      fiadoPayback: [{ spicy: '¡Ya me dio mi jefe pa la semana! Toma el doble y dame {prod}.', clean: '¡Aquí está el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Cámara, jefe! Ahí nos vemos mañana.', clean: '¡Gracias, hasta mañana!' },
        { spicy: '¡Chido! Ya voy corriendo pal camión.', clean: '¡Muchas gracias! Nos vemos.' },
        { spicy: '¡Se agradece, carnal! Buenas tardes.', clean: '¡Gracias, buena tarde!' },
      ],
    },
  },
  {
    id: 'zapatero',
    name: 'Don Sebas',
    personality: 'El zapatero de la calle de atrás',
    voiceStyle: 'dona',
    fiadoChance: 0.15,
    paybackChance: 0.95,
    fiadoReaction: 'understanding',
    routine: ['Amanecer', 'Día', 'Atardecer'],
    likes: ['veladoras', 'pan_dulce', 'tortillas'],
    variant: { skin: '#b87d56', hair: '#8c8c8c', shirt: '#6e472b', stripe: '#e0d6c2', hasMustache: true, hasHat: true, hasGlasses: true, hasApron: true, bodyScale: 1.0 },
    dialogues: {
      normal: [
        { spicy: '¡Buenas, muchacho! Aquí descansando la vista un poco. Dame {prod}.', clean: '¡Buenos días, joven! Saliendo del taller. Dame {prod}.' },
        { spicy: 'Hoy me trajeron puro tenis roto, hijo. Pásame {prod}.', clean: 'Mucho trabajo hoy en la zapatería. Pásame {prod}.' },
        { spicy: '¡Qué buena esquina tienes, joven! Échame {prod}.', clean: '¡Muy buena tienda, joven! Échame {prod}, por favor.' },
        { spicy: 'Vine por mi {prod} de todos los días, hijo.', clean: 'Vine por mi {prod} de costumbre, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Cómo ha crecido este local, muchacho! Dame {prod}.', clean: '¡Qué bien ha crecido su tienda! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Caramba, se acabó {prod}! Vuelvo mañana.', clean: 'Qué pena que se acabó {prod}, vuelvo mañana.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, hijo? Ahorita que entreguen unas botas te pago el doble.', clean: '¿Me fía {prod}? Más tarde le pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Muy amable, muchacho! Gracias.', clean: '¡Muchas gracias, joven!' }],
      fiadoRejected: [{ spicy: 'Está bien, hijo, así deben ser los negocios.', clean: 'Está muy bien, joven, entiendo.' }],
      fiadoPayback: [{ spicy: '¡Aquí está lo prometido al doble, hijo! Y dame {prod}.', clean: '¡Aquí tiene su pago doble! Y deme {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, hijo! Si ocupas coser zapatos ahí estoy.', clean: '¡Muchas gracias, joven!' },
        { spicy: '¡Que Dios te bendiga, muchacho!', clean: '¡Que tenga muy buen día!' },
        { spicy: '¡Ahí nos seguimos viendo, vecino!', clean: '¡Hasta luego, vecino!' },
      ],
    },
  },
  {
    id: 'mama',
    name: 'La Vero',
    personality: 'La mamá apurada con la lista del mandado',
    voiceStyle: 'dona',
    fiadoChance: 0.2,
    paybackChance: 0.9,
    fiadoReaction: 'gossip',
    routine: ['Día', 'Atardecer'],
    likes: ['huevo', 'tortillas', 'jabon'],
    variant: { skin: '#d49d73', hair: '#241412', shirt: '#1fb8b2', stripe: '#e83e8c', hasMustache: false, hasBun: true, bodyScale: 1.0 },
    dialogues: {
      normal: [
        { spicy: '¡Ay, vecino, vengo corriendo antes de hacer la comida! Dame {prod}.', clean: '¡Hola, vecino! Vengo con prisa para la comida. Dame {prod}.' },
        { spicy: 'Se me olvidó pedir {prod} en el mercado, pásame uno rápido.', clean: 'Olvidé comprar {prod}, pásame uno por favor.' },
        { spicy: '¡Los chamacos ya tienen hambre! Échame {prod}, porfa.', clean: '¡Ya es hora de comer en casa! Échame {prod}.' },
        { spicy: '¡Qué bueno que aquí siempre hay de todo! Dame {prod}.', clean: '¡Qué alivio encontrar abierto! Dame {prod}, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Ya ni voy al súper, aquí encuentro todo! Dame {prod}.', clean: '¡Ya prefiero comprar todo aquí! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Ay no, me va a tocar caminar hasta el mercado sin {prod}!', clean: 'Ay, qué pena que no haya {prod}.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, vecino? Ahorita que llegue mi marido te pago el doble.', clean: '¿Me fías {prod}? En la tarde te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Mil gracias, me salvaste la comida!', clean: '¡Muchas gracias, me ayudaste mucho!' }],
      fiadoRejected: [{ spicy: 'Uy, pues qué serio... ahí voy al mercado.', clean: 'Bueno, ni modo... gracias.' }],
      fiadoPayback: [{ spicy: '¡Aquí está el doble de hace rato! Y dame {prod}.', clean: '¡Aquí tienes tu pago doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, vecino! Ahí te encargo si llega pan.', clean: '¡Muchas gracias, vecino!' },
        { spicy: '¡Vámonos volando a la cocina! Gracias.', clean: '¡Gracias, hasta luego!' },
        { spicy: '¡Que tengas bonita tarde, veci!', clean: '¡Que tenga buena tarde!' },
      ],
    },
  },
  {
    id: 'musico',
    name: 'El Flaco',
    personality: 'El músico bohemio del barrio',
    fiadoChance: 0.3,
    paybackChance: 0.75,
    fiadoReaction: 'understanding',
    routine: ['Atardecer', 'Noche'],
    likes: ['micheladas', 'elotes', 'chicles'],
    variant: { skin: '#c98e63', hair: '#121214', shirt: '#1a1a1a', stripe: '#ffd859', hasMustache: true, hasHat: true, hasChain: true, bodyScale: 0.92 },
    dialogues: {
      normal: [
        { spicy: '¡Qué onda, compa! Vamos saliendo de la serenata, dame {prod}.', clean: '¡Buenas noches! Saliendo de tocar, dame {prod}, porfa.' },
        { spicy: '¡Qué noche tan bohemia en la colonia! Échame {prod}.', clean: '¡Qué tranquila está la noche! Échame {prod}, por favor.' },
        { spicy: 'Para afinar la garganta, mi buen. Pásame {prod}.', clean: 'Para seguir la noche, vecino. Pásame {prod}.' },
        { spicy: '¡Órale, mi tiendero! Saca {prod} pa la banda.', clean: '¡Hola, vecino! Dame {prod}, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Esta esquina ya tiene puro ritmo y sabor! Dame {prod}.', clean: '¡Qué alegre está tu tiendita! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Chale, se acabó {prod}! Ni modo, a seguir tocando.', clean: 'Qué lástima que se acabó {prod}.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, compa? Ahorita que nos paguen la tocada te doy el doble.', clean: '¿Me fías {prod}? Enseguida te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Eres grande, compa! Te dedico una rola.', clean: '¡Muchas gracias, amigo!' }],
      fiadoRejected: [{ spicy: 'No pasa nada, mi buen, la música sigue.', clean: 'No hay problema, amigo.' }],
      fiadoPayback: [{ spicy: '¡Ya cayó el billete de la serenata! Toma el doble y dame {prod}.', clean: '¡Aquí está el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Ahí nos vemos, maestro! Puro cumbión.', clean: '¡Gracias, buenas noches!' },
        { spicy: '¡Gracias, compa! Que siga la fiesta en la cuadra.', clean: '¡Muchas gracias, nos vemos!' },
        { spicy: '¡Cámara pues, ahí te echo una mañanita luego!', clean: '¡Hasta luego, gracias!' },
      ],
    },
  },
  {
    id: 'estetica',
    name: 'Doña Tere',
    personality: 'La dueña de la estética de enfrente',
    voiceStyle: 'dona',
    fiadoChance: 0.15,
    paybackChance: 0.9,
    fiadoReaction: 'gossip',
    routine: ['Día', 'Atardecer'],
    likes: ['jabon', 'refrescos', 'pan_dulce'],
    variant: { skin: '#d9a782', hair: '#9c2b2b', shirt: '#7b3fe4', stripe: '#f5d9eb', hasMustache: false, hasGlasses: true, hasBun: true, bodyScale: 1.04 },
    dialogues: {
      normal: [
        { spicy: '¡Hola, mijito! Dejé un tinte reposando, dame {prod} rápido.', clean: '¡Hola, vecino! Tengo una clienta esperando, dame {prod}.' },
        { spicy: '¡Si vieras todo lo que me cuentan en la estética! Pásame {prod}.', clean: '¡Qué día tan ocupado en el salón! Pásame {prod}.' },
        { spicy: 'Un descansito entre corte y corte, hijo. Échame {prod}.', clean: 'Un descansito rápido, vecino. Échame {prod}, porfa.' },
        { spicy: '¡Ay, qué calor con la secadora! Dame {prod}, porfa.', clean: '¡Hace calor en el local! Dame {prod}, por favor.' },
      ],
      shopGrown: [{ spicy: '¡Qué elegante te quedó tu local, mijo! Dame {prod}.', clean: '¡Qué bonito quedó tu local! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Ay, mijo, cómo que no tienes {prod}! Luego regreso.', clean: 'Qué lástima que no tengas {prod}.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, mijo? Ahorita que termine el peinado te pago el doble.', clean: '¿Me fías {prod}? Enseguida te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Gracias, mijo! Cuando quieras te corto el pelo.', clean: '¡Muchas gracias, vecino!' }],
      fiadoRejected: [{ spicy: '¡Ay, qué apretado! Bueno, ahorita vengo.', clean: 'Bueno, entiendo, ahorita regreso.' }],
      fiadoPayback: [{ spicy: '¡Aquí está tu doble, mijo! Y dame {prod}.', clean: '¡Aquí tienes el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡Gracias, mijito! Ahí te mando clientas.', clean: '¡Muchas gracias, buen día!' },
        { spicy: '¡Nos vemos al rato, hijo! Cuídate.', clean: '¡Hasta luego, cuídese!' },
        { spicy: '¡Qué amable, mijo! Ya corro pa la estética.', clean: '¡Gracias, regreso al trabajo!' },
      ],
    },
  },
  {
    id: 'ciber',
    name: 'El Pollo',
    personality: 'El chavo del ciber de la esquina',
    fiadoChance: 0.25,
    paybackChance: 0.75,
    fiadoReaction: 'understanding',
    routine: ['Atardecer', 'Noche'],
    likes: ['papitas', 'refrescos', 'recargas'],
    variant: { skin: '#dfb18a', hair: '#2a2421', shirt: '#2b303a', stripe: '#4be374', hasMustache: false, hasGlasses: true, hasCap: true, bodyScale: 0.92 },
    dialogues: {
      normal: [
        { spicy: '¡Qué onda, bro! Se fue el internet en el ciber y vine por {prod}.', clean: '¡Hola! Hice una pausa en el trabajo, dame {prod}.' },
        { spicy: '¡Andan bien viciados los morros en las compus! Échame {prod}.', clean: '¡Hay mucha gente hoy! Échame {prod}, por favor.' },
        { spicy: 'Pásame {prod} para aguantar la noche, carnal.', clean: 'Pásame {prod} para la noche, por favor.' },
        { spicy: '¿Qué tranza? Me urge {prod} antes de cerrar el ciber.', clean: '¿Qué tal? Necesito {prod} antes de cerrar.' },
      ],
      shopGrown: [{ spicy: '¡Tienes más nivel que un juego retro, bro! Dame {prod}.', clean: '¡Qué bien está tu tienda! Dame {prod}.' }],
      missingProduct: [{ spicy: '¡Chale, error 404 con {prod}! Luego caigo.', clean: 'Qué mal que no haya {prod}, luego vuelvo.' }],
      fiadoAsk: [{ spicy: '¿Me fías {prod}, bro? Mañana que paguen las impresiones te doy el doble.', clean: '¿Me fías {prod}? Mañana te pago el doble.' }],
      fiadoAccepted: [{ spicy: '¡Chido, bro! Eres el mejor.', clean: '¡Muchas gracias!' }],
      fiadoRejected: [{ spicy: 'Cámara, no hay tos, ahorita traigo.', clean: 'No hay problema, ahorita vuelvo.' }],
      fiadoPayback: [{ spicy: '¡Toma el doble, bro! Y dame {prod}.', clean: '¡Aquí está el doble! Y dame {prod}.' }],
      thanks: [
        { spicy: '¡GG, carnal! Ahí nos vemos al rato.', clean: '¡Gracias, hasta luego!' },
        { spicy: '¡Sobres, bro! Ya me regreso a las compus.', clean: '¡Muchas gracias! Nos vemos.' },
        { spicy: '¡Al cien, mi tiendero! Buenas noches.', clean: '¡Buenas noches, gracias!' },
      ],
    },
  },
];

export const MOOD_DIALOGUES = {
  impatient_dona: [
    {
      spicy: '¡Ay, mijito, apúrate con {prod} que ya me cansé de estar parada!',
      clean: 'Disculpa, ¿todavía tarda mi {prod}? Ya llevo un rato esperando.',
    },
    {
      spicy: 'Ándale, joven, no te duermas y pásame {prod} de favor.',
      clean: 'Por favor, vecino, ¿me pasas {prod}? Tengo algo de prisa.',
    },
  ],
  angry_dona: [
    {
      spicy: '¡Ay, qué desesperación contigo, muchacho! ¡Dame {prod} o me voy!',
      clean: '¡Qué lentitud! Por favor dame {prod} ya o me voy a otro lado.',
    },
    {
      spicy: '¡Qué barbariedad, qué lento atiendes! ¡Pásame {prod} ya!',
      clean: '¡Qué mal servicio, qué desesperación! ¡Apúrate con {prod}!',
    },
  ],
  wrongProduct_dona: [
    {
      spicy: '¡Ay, mijo, ese no es! Yo te pedí {prod}, fíjate bien.',
      clean: '¡Ese no es! Yo te pedí {prod}, por favor pon atención.',
    },
  ],
  angryLeave_dona: [
    {
      spicy: '¡Qué bárbaro, qué mal servicio, joven! Mejor me voy.',
      clean: '¡Ya me cansé de esperar, qué mal servicio! Me voy.',
    },
  ],
  impatient: [
    {
      spicy: 'Órale, güey, ¿todavía tarda mi {prod}? Ya me estoy emputando.',
      clean: 'Disculpa, ¿todavía tarda mi {prod}? Ya llevo un rato esperando.',
    },
    {
      spicy: '¡Muévete, cabrón, que no tengo todo el pinche día para {prod}!',
      clean: 'Por favor, vecino, ¿me pasas {prod}? Tengo algo de prisa.',
    },
    {
      spicy: 'No mames, ¿qué estás haciendo? Pásame {prod} de una vez.',
      clean: 'Oye, ¿sí me vas a atender? Necesito {prod}, por favor.',
    },
  ],
  angry: [
    {
      spicy: '¡No mames, qué pinche lentitud! ¡Dame mi {prod} ya o a la chingada!',
      clean: '¡Qué lentitud! Por favor dame {prod} ya o me voy a otro lado.',
    },
    {
      spicy: '¡Me lleva la chingada contigo! ¡Me hubiera ido al Óxido 24, pásame {prod}!',
      clean: '¡De verdad que me hubiera ido al Óxido 24! ¡Pásame {prod}!',
    },
    {
      spicy: '¡Pinche tiendita lenta, no vales madre! ¡Apúrate con {prod}!',
      clean: '¡Qué mal servicio, qué desesperación! ¡Apúrate con {prod}!',
    },
  ],
  wrongProduct: [
    {
      spicy: '¡Ese no es, pendejo! Yo te pedí {prod}, ¡abre los pinches ojos!',
      clean: '¡Ese no es! Yo te pedí {prod}, por favor pon atención.',
    },
    {
      spicy: '¿Estás ciego o qué chingados? Eso no es {prod}. ¡Fíjate bien!',
      clean: 'Oye, eso no es {prod}. ¡Fíjate bien, por favor!',
    },
  ],
  angryLeave: [
    {
      spicy: '¡Vete mucho a la chingada con tu pinche servicio! ¡Ni vuelvo!',
      clean: '¡Ya me cansé de esperar, qué mal servicio! Me voy.',
    },
    {
      spicy: '¡Qué pérdida de tiempo, cabrón! Ahí te quedas con tu changarro.',
      clean: 'Qué pérdida de tiempo. Ahí nos vemos.',
    },
  ],
  rememberRefused: [
    {
      spicy: 'Todavía me acuerdo que no me fiaste la otra vez... hoy traigo feria. Dame {prod}.',
      clean: 'Todavía recuerdo que no me fiaste la vez pasada... hoy sí traigo. Dame {prod}.',
    },
  ],
  rememberGood: [
    {
      spicy: '¡Qué gusto verte! Aquí siempre atienden muy bien. Pásame {prod}.',
      clean: '¡Hola! Siempre me atiendes muy bien aquí. Pásame {prod}, por favor.',
    },
  ],
  favoriteProduct: [
    {
      spicy: '¡Uff, {prod} es mi favorito! Qué buen gusto tienes.',
      clean: '¡Qué rico, {prod} es mi favorito! Muchas gracias.',
    },
    {
      spicy: '¡No manches, justo se me antojaba {prod}! Eres la neta.',
      clean: '¡Justo se me antojaba {prod}! Qué bien que tienes.',
    },
    {
      spicy: '¡A huevo, {prod} nunca falla! Ahí nos vemos.',
      clean: '¡{prod} siempre cae de maravilla! Gracias.',
    },
    {
      spicy: '¡Qué chido que siempre tengas {prod}! Cuídate.',
      clean: '¡Qué bueno que siempre tienes {prod}! Hasta luego.',
    },
  ],
};

const FEMALE_NPCS = new Set(['chismosa', 'enfermera', 'estudiante', 'meche', 'yessy', 'tamalera', 'maestra', 'jugos', 'mama', 'estetica']);

export function pickDialogueWithKey(neighbor, category, context, groseriasEnabled, lastUsedText) {
  const effectiveCat = neighbor.voiceStyle === 'dona' && MOOD_DIALOGUES[`${category}_dona`]
    ? `${category}_dona`
    : category;
  const fromChar = Boolean(neighbor.dialogues[category]);
  const pool = neighbor.dialogues[category] || MOOD_DIALOGUES[effectiveCat] || MOOD_DIALOGUES[category] || neighbor.dialogues.normal;
  const formatted = pool.map((entry, idx) => {
    const raw = groseriasEnabled ? entry.spicy : entry.clean;
    const text = raw
      .replaceAll('{prod}', context.productName || '')
      .replaceAll('{price}', `$${context.price ?? ''}`);
    const prefix = fromChar ? neighbor.id : (FEMALE_NPCS.has(neighbor.id) ? 'female' : 'male');
    const usedCat = fromChar ? category : (MOOD_DIALOGUES[category] ? category : 'normal');
    return { text, voiceKey: `${prefix}_${usedCat}_${idx}` };
  });

  if (formatted.length <= 1) return formatted[0] || { text: '', voiceKey: null };
  const candidates = formatted.filter((item) => item.text !== lastUsedText);
  return candidates[Math.floor(Math.random() * candidates.length)] || formatted[0];
}

export function pickDialogue(neighbor, category, context, groseriasEnabled, lastUsedText) {
  return pickDialogueWithKey(neighbor, category, context, groseriasEnabled, lastUsedText).text;
}
