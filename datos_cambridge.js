const LEVELS = [
  {
    id: "A1",
    name: "A1 Starter",
    core: true,
    units: [
      {
        id: "A1-U1",
        title: "U1: Presente Simple y Rutinas",
        scene: "scene-cafe",
        topics: "to be • rutinas • -s en 3ra persona • adverbios de frecuencia",
        formula: "I/You/We/They + V | He/She/It + V-s | Pregunta: Do/Does + sujeto + V",
        reading: "I usually wake up at seven, drink coffee in the morning, and start work at nine. Mia works from home on Mondays.",
        readingEs: "Ai iú-shua-li ueik ap at sé-ven, drink kó-fi in de mór-ning, and start uérk at náin. Mí-a uérks from jóum on Mán-deis.",
        readingTr: "Normalmente me despierto a las siete, tomo café por la mañana y empiezo a trabajar a las nueve. Mia trabaja desde casa los lunes.",
        tip: "En tercera persona singular (he/she/it) siempre agrega '-s' o '-es' al verbo en afirmativo.",
        vocab: [,
          ["routine","ru-tín","rutina"],
          ["schedule","ské-diul","horario"],
          ["weekday","uík-dei","día entre semana"],
          ["morning","mór-ning","mañana"],
          ["afternoon","af-ter-nún","tarde"],
          ["evening","ív-ning","noche"],
          ["coffee","kó-fi","café"],
          ["breakfast","brék-fast","desayuno"],
          ["commute","ko-miút","traslado"],
          ["always","ól-ueis","siempre"]
        ],
          ["afternoon","af-ter-nún","tarde"],
          ["evening","ív-ning","noche"]
        ],
        sceneLines: [
          { sp:"oliver", en:"What time do you usually wake up on weekdays?", es:"Uat taim du iu iú-shua-li ueik ap on uík-deis?", tr:"¿A qué hora te despiertas normalmente entre semana?" },
          { sp:"mia", en:"I always wake up at seven and make coffee.", es:"Ai ól-ueis ueik ap at sé-ven and meik kó-fi.", tr:"Siempre me despierto a las siete y preparo café." },
          { sp:"oliver", en:"Do you commute to the office every day?", es:"Du iu ko-miút tu di ó-fis év-ri dei?", tr:"¿Te trasladas a la oficina todos los días?" },
          { sp:"mia", en:"No, I work from home on Mondays and Fridays.", es:"Nou, ai uérk from jóum on Mán-deis and Frái-deis.", tr:"No, trabajo desde casa los lunes y viernes." },
          { sp:"oliver", en:"That sounds like a very balanced schedule.", es:"Dat sáunds laik a vé-ri bá-lanst ské-diul.", tr:"Eso suena como un horario muy equilibrado." }
        ],
        writingPrompt: "Escribe 3 oraciones sobre tu rutina diaria usando 'always', 'usually' y un verbo en 3ra persona (he/she).",
        speakingTarget: "I usually wake up at seven, and Mia works from home.",
        speakingEs: "Ai iú-shua-li ueik ap at sé-ven, and Mí-a uérks from jóum.",
        exam: {
          mcq: [
            { q: "Completa: 'He ___ tea every morning.'", opts: ["drink","drinks","drinking"], ans: 1, exp: "En presente simple, 3ra persona singular lleva '-s'." },
            { q: "Pregunta correcta en presente simple:", opts: ["Do she live here?","Does she live here?","Does she lives here?"], ans: 1, exp: "Con 'he/she/it' se usa 'Does' y el verbo va en forma base." },
            { q: "Posición correcta de 'usually':", opts: ["I drink usually coffee.","I usually drink coffee.","Usually I coffee drink."], ans: 1, exp: "El adverbio de frecuencia va antes del verbo principal." }
          ],
          openCloze: [
            { text: "They ___ in Mexico City with their family.", ans: ["live"], exp: "Presente simple plural sin '-s'." },
            { text: "___ you work on Saturdays?", ans: ["Do"], exp: "Auxiliar para preguntas con 'you'." }
          ],
          wordForm: [
            { prompt: "She follows a healthy morning ___.", root: "HABITUAL", ans: ["habit"], exp: "Sustantivo singular: habit." },
            { prompt: "My ___ starts at eight o'clock.", root: "ROUTINES", ans: ["routine"], exp: "Sustantivo singular: routine." }
          ],
          kwt: [
            { orig: "Every morning I read the news.", key: "USUALLY", prefix: "I ", suffix: " the news.", ans: ["usually read"], exp: "Adverbio de frecuencia antes del verbo → 'usually read'." },
            { orig: "My brother is always on time for work.", key: "NEVER", prefix: "My brother is ", suffix: " for work.", ans: ["never late"], exp: "'always on time' equivale a 'never late'." }
          ]
        }
      },
      {
        id: "A1-U2",
        title: "U2: Presente Continuo (Ahora Mismo)",
        scene: "scene-office",
        topics: "am/is/are + V-ing • acciones en progreso • contraste con rutinas",
        formula: "Afirm.: sujeto + am/is/are + V-ing | Neg.: am not / isn't / aren't + V-ing",
        reading: "Right now, I am reading an English article and Oliver is preparing the presentation. We are not watching TV at the moment.",
        readingEs: "Rait náu, ai am rí-ding an Ín-glish ár-ti-kol and Ó-li-ver is pri-pé-ring de pre-sen-téi-shon. Ui ar not uó-ching ti-ví at de móu-ment.",
        readingTr: "Ahora mismo estoy leyendo un artículo en inglés y Oliver está preparando la presentación. No estamos viendo televisión en este momento.",
        tip: "Usa Presente Continuo para lo que ocurre AHORA ('now', 'at the moment', 'look!'), no para hábitos permanentes.",
        vocab: [,
          ["moment","móu-ment","momento"],
          ["screen","skrin","pantalla"],
          ["draft","draft","borrador"],
          ["meeting","mí-ting","reunión"],
          ["notes","nóuts","notas"],
          ["slides","sláids","diapositivas"],
          ["calling","kó-ling","llamando"],
          ["quiet","kuái-et","tranquilo / silencioso"],
          ["busy","bí-zi","ocupado"],
          ["today","tu-déi","hoy"]
        ],
          ["screen","skrin","pantalla"],
          ["draft","draft","borrador"]
        ],
        sceneLines: [
          { sp:"mia", en:"Hi Oliver, are you busy right now?", es:"Jai Ó-li-ver, ar iu bí-zi rait náu?", tr:"Hola Oliver, ¿estás ocupado ahora mismo?" },
          { sp:"oliver", en:"Yes, I am finishing the slides for our meeting.", es:"Yes, ai am fí-ni-shing de sláids for áu-er mí-ting.", tr:"Sí, estoy terminando las diapositivas para nuestra reunión." },
          { sp:"mia", en:"Okay, I am taking notes in the shared document.", es:"Ou-kéi, ai am téi-king nóuts in de sherd dó-kiu-ment.", tr:"De acuerdo, estoy tomando notas en el documento compartido." },
          { sp:"oliver", en:"Listen! Someone is calling from reception.", es:"Lí-sen! Sám-uan is kó-ling from ri-sép-shon.", tr:"¡Escucha! Alguien está llamando desde recepción." },
          { sp:"mia", en:"I am going to check it right away.", es:"Ai am góu-ing tu chek it rait a-uéi.", tr:"Voy a revisarlo de inmediato." }
        ],
        writingPrompt: "Describe 3 cosas que tú y otra persona están haciendo en este preciso momento.",
        speakingTarget: "Right now I am studying English and listening carefully.",
        speakingEs: "Rait náu ai am stá-di-ing Ín-glish and lí-se-ning kér-fu-li.",
        exam: {
          mcq: [
            { q: "Acción en este instante: 'Look! It ___ outside.'", opts: ["rains","is raining","rain"], ans: 1, exp: "Con 'Look!' usamos Presente Continuo → 'is raining'." },
            { q: "Negativa correcta:", opts: ["They isn't studying.","They aren't studying.","They don't studying."], ans: 1, exp: "Con 'they' el verbo 'to be' negativo es 'aren't'." },
            { q: "Pregunta en progreso:", opts: ["Are you working now?","Do you working now?","You are working now?"], ans: 0, exp: "Inversión de 'to be': Are + sujeto + V-ing." }
          ],
          openCloze: [
            { text: "She ___ typing an email at the moment.", ans: ["is"], exp: "Tercera persona singular con 'to be'." },
            { text: "We are ___ watching TV right now.", ans: ["not"], exp: "Negación del presente continuo." }
          ],
          wordForm: [
            { prompt: "There is a short ___ at ten o'clock.", root: "MEET", ans: ["meeting"], exp: "MEET → MEETING (reunión)." },
            { prompt: "The room is very ___ during the test.", root: "QUIETLY", ans: ["quiet"], exp: "Adjetivo después de 'is': quiet." }
          ],
          kwt: [
            { orig: "At the moment, Luis reads a book.", key: "IS", prefix: "At the moment, Luis ", suffix: " a book.", ans: ["is reading"], exp: "Acción en progreso → 'is reading'." },
            { orig: "They are not talking right now.", key: "QUIET", prefix: "They are ", suffix: " right now.", ans: ["staying quiet","being quiet","keeping quiet"], exp: "Equivalente a no estar hablando." }
          ]
        }
      },
      {
        id: "A1-U3",
        title: "U3: Sustantivos Contables, Incontables y There is/are",
        scene: "scene-cafe",
        topics: "some / any • much / many • a lot of • there is / there are",
        formula: "There is + singular/incontable | There are + plural | any (neg./preg.) • some (afirm.)",
        reading: "There is some milk in the fridge, and there are three apples on the table. We do not have any sugar left.",
        readingEs: "Der is sam milk in de frich, and der ar zri á-pols on de téi-bol. Ui du not jav é-ni shú-gar left.",
        readingTr: "Hay algo de leche en el refrigerador y hay tres manzanas sobre la mesa. No nos queda nada de azúcar.",
        tip: "Sustantivos como 'water', 'information', 'money' y 'advice' son incontables en inglés (siempre en singular).",
        vocab: [,
          ["fridge","frich","refrigerador"],
          ["cup","kap","taza"],
          ["plate","pleit","plato"],
          ["apple","á-pol","manzana"],
          ["sugar","shú-gar","azúcar"],
          ["bread","bred","pan"],
          ["water","uó-ter","agua"],
          ["bottle","bó-tol","botella"],
          ["chair","cher","silla"],
          ["table","téi-bol","mesa"]
        ],
          ["cup","kap","taza"],
          ["plate","pleit","plato"]
        ],
        sceneLines: [
          { sp:"oliver", en:"Is there any coffee left in the kitchen?", es:"Is der é-ni kó-fi left in de kí-chen?", tr:"¿Queda algo de café en la cocina?" },
          { sp:"mia", en:"Yes, there is a little, and there are some biscuits too.", es:"Yes, der is a lí-tol, and der ar sam bís-kits tu.", tr:"Sí, hay un poco y también hay unas galletas." },
          { sp:"oliver", en:"How many chairs do we need for the guests?", es:"Jáu mé-ni chers du ui nid for de guests?", tr:"¿Cuántas sillas necesitamos para los invitados?" },
          { sp:"mia", en:"We need six, and we don't have much time left.", es:"Ui nid siks, and ui dont jav mach taim left.", tr:"Necesitamos seis y no nos queda mucho tiempo." },
          { sp:"oliver", en:"Let's set the table right now.", es:"Lets set de téi-bol rait náu.", tr:"Pongamos la mesa ahora mismo." }
        ],
        writingPrompt: "Describe qué hay en tu cocina usando 'there is', 'there are', 'some' y 'any'.",
        speakingTarget: "There is some water, and there are two bottles on the table.",
        speakingEs: "Der is sam uó-ter, and der ar tu bó-tols on de téi-bol.",
        exam: {
          mcq: [
            { q: "Incontable en negativa: 'We don't have ___ bread.'", opts: ["a","any","many"], ans: 1, exp: "En negativas incontables usamos 'any'." },
            { q: "Pregunta de cantidad plural: '___ apples are there?'", opts: ["How much","How many","How some"], ans: 1, exp: "Contables plurales → 'How many'." },
            { q: "Afirmativa singular: '___ a cup on the desk.'", opts: ["There are","There is","They are"], ans: 1, exp: "Singular → 'There is'." }
          ],
          openCloze: [
            { text: "There ___ five chairs around the table.", ans: ["are"], exp: "Plural contable → 'are'." },
            { text: "How ___ water do you drink a day?", ans: ["much"], exp: "'water' es incontable → 'much'." }
          ],
          wordForm: [
            { prompt: "The bottle is completely ___.", root: "EMPTINESS", ans: ["empty"], exp: "Adjetivo: empty." },
            { prompt: "Cut two ___ of bread, please.", root: "SLICE", ans: ["slices"], exp: "Plural contable: slices." }
          ],
          kwt: [
            { orig: "We have no milk in the fridge.", key: "ANY", prefix: "We don't have ", suffix: " in the fridge.", ans: ["any milk"], exp: "'have no' = 'don't have any'." },
            { orig: "There are a lot of books on the shelf.", key: "MANY", prefix: "There are ", suffix: " on the shelf.", ans: ["many books"], exp: "'a lot of' + plural contable = 'many'." }
          ]
        }
      },
      {
        id: "A1-U4",
        title: "U4: Can / Can't y Comparativos Básicos",
        scene: "scene-travel",
        topics: "habilidad (can) • adjetivo + -er / more + adjetivo • than",
        formula: "can/can't + verbo base | Comparativo: tall → taller than | modern → more modern than",
        reading: "I can speak Spanish and a little English. The metro is faster than the bus, and this hotel is more comfortable than the old one.",
        readingEs: "Ai kan spik Spá-nish and a lí-tol Ín-glish. De mé-trou is fás-ter dan de bas, and dis jou-tél is mor kóm-for-ta-bol dan di óuld uan.",
        readingTr: "Puedo hablar español y un poco de inglés. El metro es más rápido que el autobús y este hotel es más cómodo que el anterior.",
        tip: "Nunca uses 'more' junto con '-er' (es 'faster', NO 'more faster').",
        vocab: [,
          ["faster","fás-ter","más rápido"],
          ["station","stéi-shon","estación"],
          ["seat","sit","asiento"],
          ["ticket","tí-ket","boleto"],
          ["metro","mé-trou","metro"],
          ["cheaper","chí-per","más barato"],
          ["noisy","nói-si","ruidoso"],
          ["friendly","frénd-li","amable"],
          ["travel","trá-vel","viajar"],
          ["arrive","a-ráiv","llegar"]
        ],
          ["station","stéi-shon","estación"],
          ["seat","sit","asiento"]
        ],
        sceneLines: [
          { sp:"mia", en:"Can we take the metro to the centre?", es:"Kan ui teik de mé-trou tu de sén-ter?", tr:"¿Podemos tomar el metro al centro?" },
          { sp:"oliver", en:"Yes, it is much faster than taking a taxi.", es:"Yes, it is mach fás-ter dan téi-king a ták-si.", tr:"Sí, es mucho más rápido que tomar un taxi." },
          { sp:"mia", en:"Is it cheaper too?", es:"Is it chí-per tu?", tr:"¿Es más barato también?" },
          { sp:"oliver", en:"Yes, and the new station is more comfortable than the old one.", es:"Yes, and de niu stéi-shon is mor kóm-for-ta-bol dan di óuld uan.", tr:"Sí, y la estación nueva es más cómoda que la antigua." },
          { sp:"mia", en:"Great, I can buy our tickets right now.", es:"Greit, ai kan bai áu-er tí-kets rait náu.", tr:"Genial, puedo comprar nuestros boletos ahora mismo." }
        ],
        writingPrompt: "Escribe 2 oraciones con 'can/can't' y 2 comparando el metro con el autobús.",
        speakingTarget: "The metro is faster and cheaper than the bus.",
        speakingEs: "De mé-trou is fás-ter and chí-per dan de bas.",
        exam: {
          mcq: [
            { q: "Habilidad correcta: 'She ___ swim very well.'", opts: ["can","cans","to can"], ans: 0, exp: "'can' es invariable y va seguido de verbo base." },
            { q: "Comparativo corto: 'Today is ___ than yesterday.'", opts: ["more cold","colder","coldest"], ans: 1, exp: "Adjetivo de 1 sílaba: '-er than'." },
            { q: "Comparativo largo: 'This chair is ___ than that one.'", opts: ["comfortabler","more comfortable","most comfortable"], ans: 1, exp: "Adjetivos largos usan 'more + adjetivo'." }
          ],
          openCloze: [
            { text: "My bag is heavier ___ yours.", ans: ["than"], exp: "Palabra clave de comparación: 'than'." },
            { text: "He ___ drive yet; he is only fifteen.", ans: ["can't","cannot"], exp: "Incapacidad en presente." }
          ],
          wordForm: [
            { prompt: "The staff here are very ___.", root: "FRIEND", ans: ["friendly"], exp: "FRIEND → FRIENDLY (amable)." },
            { prompt: "The street is too ___ at night.", root: "NOISE", ans: ["noisy"], exp: "NOISE → NOISY (ruidoso)." }
          ],
          kwt: [
            { orig: "The bus is slower than the train.", key: "FASTER", prefix: "The train is ", suffix: " the bus.", ans: ["faster than"], exp: "Inversión de comparativo → 'faster than'." },
            { orig: "I know how to play the guitar.", key: "CAN", prefix: "I ", suffix: " the guitar.", ans: ["can play"], exp: "Habilidad → 'can play'." }
          ]
        }
      }
    ]
  },
  {
    id: "A2",
    name: "A2 Elementary",
    core: true,
    units: [
      {
        id: "A2-U1",
        title: "U1: Pasado Simple y Planes (Going to)",
        scene: "scene-travel",
        topics: "past simple (reg./irreg.) • didn't + V • be going to",
        formula: "Past: V2 / didn't + V | Plan: am/is/are going to + V",
        reading: "Yesterday we visited the museum and took great photos. Tomorrow we are going to travel to Puebla by bus.",
        readingEs: "Yes-ter-déi ui ví-si-ted de miu-zí-am and tuk greit fóu-tous. Tu-mó-rou ui ar góu-ing tu trá-vel tu Pué-bla bai bas.",
        readingTr: "Ayer visitamos el museo y tomamos excelentes fotos. Mañana vamos a viajar a Puebla en autobús.",
        tip: "Después de 'didn't' o 'Did', el verbo regresa siempre a su forma base ('didn't go', NO 'didn't went').",
        vocab: [,
          ["journey","yér-ni","viaje"],
          ["hotel","jou-tél","hotel"],
          ["luggage","lá-guich","equipaje"],
          ["suitcase","sút-keis","maleta"],
          ["museum","miu-zí-am","museo"],
          ["weekend","uík-end","fin de semana"],
          ["return","ri-térn","regreso / ida y vuelta"],
          ["traffic","trá-fik","tráfico"],
          ["photo","fóu-tou","foto"],
          ["pack","pak","empacar"]
        ],
          ["hotel","jou-tél","hotel"],
          ["luggage","lá-guich","equipaje"]
        ],
        sceneLines: [
          { sp:"mia", en:"Did you pack your suitcase last night?", es:"Did iu pak yor sút-keis last nait?", tr:"¿Empacaste tu maleta anoche?" },
          { sp:"oliver", en:"Yes, and I bought the return tickets online.", es:"Yes, and ai bot de ri-térn tí-kets on-láin.", tr:"Sí, y compré los boletos de regreso en línea." },
          { sp:"mia", en:"We are going to leave at seven tomorrow morning.", es:"Ui ar góu-ing tu liv at sé-ven tu-mó-rou mór-ning.", tr:"Vamos a salir a las siete mañana por la mañana." },
          { sp:"oliver", en:"If the traffic is light, we will arrive before ten.", es:"If de trá-fik is lait, ui uil a-ráiv bi-fór ten.", tr:"Si el tráfico está ligero, llegaremos antes de las diez." },
          { sp:"mia", en:"I am excited to do some sightseeing.", es:"Ai am ik-sái-ted tu du sam sáit-si-ing.", tr:"Me emociona hacer un poco de turismo." }
        ],
        writingPrompt: "Escribe qué hiciste ayer (2 verbos en pasado) y qué vas a hacer el fin de semana con 'going to'.",
        speakingTarget: "Yesterday we visited the museum, and tomorrow we are going to travel.",
        speakingEs: "Yes-ter-déi ui ví-si-ted de miu-zí-am, and tu-mó-rou ui ar góu-ing tu trá-vel.",
        exam: {
          mcq: [
            { q: "Pasado irregular: 'We ___ to the park yesterday.'", opts: ["go","went","going"], ans: 1, exp: "El pasado de 'go' es 'went'." },
            { q: "Negativa en pasado:", opts: ["He didn't went.","He didn't go.","He don't went."], ans: 1, exp: "Tras 'didn't' va el verbo base ('go')." },
            { q: "Plan decidido: 'She ___ visit her aunt next week.'", opts: ["is going to","going to","will going"], ans: 0, exp: "Estructura: be + going to + verbo base." }
          ],
          openCloze: [
            { text: "She is ___ to call you tonight.", ans: ["going"], exp: "Plan futuro con 'going to'." },
            { text: "___ you enjoy the trip last weekend?", ans: ["Did"], exp: "Auxiliar para preguntas en pasado simple." }
          ],
          wordForm: [
            { prompt: "Our ___ took two hours by bus.", root: "JOURNEYS", ans: ["journey"], exp: "Sustantivo singular: journey." },
            { prompt: "We booked a ___ ticket for Sunday.", root: "RETURNING", ans: ["return"], exp: "Colocación: 'return ticket'." }
          ],
          kwt: [
            { orig: "We plan to visit Puebla tomorrow.", key: "GOING", prefix: "We are ", suffix: " Puebla tomorrow.", ans: ["going to visit"], exp: "Plan futuro → 'going to visit'." },
            { orig: "I did not see Ana at the station.", key: "DIDN'T", prefix: "I ", suffix: " Ana at the station.", ans: ["didn't see"], exp: "Contracción negativa en pasado → 'didn't see'." }
          ]
        }
      },
      {
        id: "A2-U2",
        title: "U2: Pasado Continuo vs. Pasado Simple",
        scene: "scene-office",
        topics: "was/were + V-ing • when / while • acción interrumpida",
        formula: "While + was/were V-ing (acción larga), Past Simple (acción corta que interrumpe)",
        reading: "I was walking home when it started to rain. While Oliver was cooking dinner, Mia called with great news.",
        readingEs: "Ai uós uó-king jóum uen it stár-ted tu rein. Uáil Ó-li-ver uós kú-king dí-ner, Mí-a kold uiz greit nius.",
        readingTr: "Estaba caminando a casa cuando empezó a llover. Mientras Oliver preparaba la cena, Mia llamó con buenas noticias.",
        tip: "Usa 'while' antes de la acción larga (was/were + -ing) y 'when' antes del evento corto en pasado simple.",
        vocab: [,
          ["suddenly","sá-den-li","de repente"],
          ["storm","storm","tormenta"],
          ["signal","síg-nal","señal"],
          ["rain","rein","lluvia"],
          ["power","páu-er","energía / luz"],
          ["file","fáil","archivo"],
          ["relief","ri-líf","alivio"],
          ["dinner","dí-ner","cena"],
          ["walk","uok","caminar"],
          ["save","seiv","guardar / ahorrar"]
        ],
          ["storm","storm","tormenta"],
          ["signal","síg-nal","señal"]
        ],
        sceneLines: [
          { sp:"oliver", en:"What were you doing when the power went out?", es:"Uat uer iu dú-ing uen de páu-er uent áut?", tr:"¿Qué estabas haciendo cuando se fue la luz?" },
          { sp:"mia", en:"I was saving my file when the screen suddenly turned black.", es:"Ai uós séi-ving mai fáil uen de skrin sá-den-li térnd blak.", tr:"Estaba guardando mi archivo cuando la pantalla se puso negra de repente." },
          { sp:"oliver", en:"Did you lose your work?", es:"Did iu lus yor uérk?", tr:"¿Perdiste tu trabajo?" },
          { sp:"mia", en:"Thankfully no—while it was restarting, the autosave kept it.", es:"Zánk-fu-li nou—uáil it uós ri-stár-ting, di ó-to-seiv kept it.", tr:"Por suerte no; mientras se reiniciaba, el autoguardado lo conservó." },
          { sp:"oliver", en:"What a relief!", es:"Uat a ri-líf!", tr:"¡Qué alivio!" }
        ],
        writingPrompt: "Escribe 2 oraciones contando una situación en pasado usando 'while' y 'when'.",
        speakingTarget: "I was walking home when it suddenly started to rain.",
        speakingEs: "Ai uós uó-king jóum uen it sá-den-li stár-ted tu rein.",
        exam: {
          mcq: [
            { q: "Acción interrumpida: 'I ___ TV when the phone rang.'", opts: ["watched","was watching","am watching"], ans: 1, exp: "La acción larga en progreso va en pasado continuo." },
            { q: "Conector de acción larga:", opts: ["While","When","Suddenly"], ans: 0, exp: "'While' introduce típicamente el pasado continuo." },
            { q: "Concordancia plural: 'They ___ waiting outside.'", opts: ["was","were","are"], ans: 1, exp: "Plural en pasado continuo → 'were'." }
          ],
          openCloze: [
            { text: "She was cooking ___ the guests arrived.", ans: ["when"], exp: "Introduce el evento corto en pasado simple." },
            { text: "___ I was driving, I saw a rainbow.", ans: ["While"], exp: "Introduce la acción larga en progreso." }
          ],
          wordForm: [
            { prompt: "The music stopped ___.", root: "SUDDEN", ans: ["suddenly"], exp: "SUDDEN → SUDDENLY (adverbio)." },
            { prompt: "Sorry for the ___ during your call.", root: "INTERRUPT", ans: ["interruption"], exp: "Sustantivo: interruption." }
          ],
          kwt: [
            { orig: "During my walk home, I met Carlos.", key: "WHILE", prefix: "I met Carlos ", suffix: " home.", ans: ["while I was walking"], exp: "'During my walk' → 'while I was walking'." },
            { orig: "He started reading, and then the lights went out.", key: "WHEN", prefix: "He was reading ", suffix: " went out.", ans: ["when the lights"], exp: "Interrupción → 'when the lights'." }
          ]
        }
      },
      {
        id: "A2-U3",
        title: "U3: Superlativos y Comparaciones (as... as)",
        scene: "scene-cafe",
        topics: "the -est / the most • irregulars (best/worst) • as + adj + as",
        formula: "Superlativo: the + adj-est / the most + adj | Igualdad: as + adjetivo + as",
        reading: "This is the best cafe in the neighbourhood. It is not as expensive as the downtown hotel, and the service is the most friendly.",
        readingEs: "Dis is de best ká-fei in de néi-bor-jud. It is not as iks-pén-siv as de dáun-taun jou-tél, and de sér-vis is de moust frénd-li.",
        readingTr: "Esta es la mejor cafetería del vecindario. No es tan cara como el hotel del centro y el servicio es el más amable.",
        tip: "No olvides usar siempre 'the' antes de un superlativo ('the best', 'the biggest', 'the most useful').",
        vocab: [,
          ["neighbourhood","néi-bor-jud","vecindario"],
          ["menu","mé-niu","menú"],
          ["table","téi-bol","mesa"],
          ["crowded","kráu-ded","lleno de gente"],
          ["popular","pó-piu-lar","popular"],
          ["expensive","iks-pén-siv","caro"],
          ["service","sér-vis","servicio"],
          ["dish","dísh","platillo"],
          ["order","ór-der","pedir / orden"],
          ["best","best","el mejor"]
        ],
          ["menu","mé-niu","menú"],
          ["table","téi-bol","mesa"]
        ],
        sceneLines: [
          { sp:"mia", en:"This is definitely the best coffee shop nearby.", es:"Dis is dé-fi-nit-li de best kó-fi shop nír-bai.", tr:"Esta es definitivamente la mejor cafetería cercana." },
          { sp:"oliver", en:"And it is not as crowded as the place on the main street.", es:"And it is not as kráu-ded as de pleis on de mein strit.", tr:"Y no está tan llena como el lugar de la calle principal." },
          { sp:"mia", en:"What is the most popular dish here?", es:"Uat is de moust pó-piu-lar dish jir?", tr:"¿Cuál es el platillo más popular aquí?" },
          { sp:"oliver", en:"The avocado toast—and it is also the cheapest option.", es:"Di a-vo-ká-dou toust—and it is ól-sou de chí-pest óp-shon.", tr:"El pan con aguacate, y también es la opción más barata." },
          { sp:"mia", en:"Then let's order two!", es:"Den lets ór-der tu!", tr:"¡Entonces pidamos dos!" }
        ],
        writingPrompt: "Compara dos lugares de tu ciudad usando 'the best', 'the most...' y 'not as ... as'.",
        speakingTarget: "This cafe is the best, and it is not as expensive as the hotel.",
        speakingEs: "Dis ká-fei is de best, and it is not as iks-pén-siv as de jou-tél.",
        exam: {
          mcq: [
            { q: "Superlativo irregular de 'good':", opts: ["the goodest","the best","the better"], ans: 1, exp: "good → better → the best." },
            { q: "Igualdad negativa: 'It is not ___ big ___ my house.'", opts: ["as / as","more / than","the / of"], ans: 0, exp: "Estructura fija: 'not as + adjetivo + as'." },
            { q: "Superlativo largo: 'That is ___ movie of the year.'", opts: ["the interestingest","the most interesting","most interesting than"], ans: 1, exp: "Adjetivos largos: 'the most + adjetivo'." }
          ],
          openCloze: [
            { text: "Monday is the ___ day of my week.", ans: ["busiest","worst","best"], exp: "Superlativo después de 'the'." },
            { text: "This phone is as fast ___ the new model.", ans: ["as"], exp: "Segundo 'as' de la comparación de igualdad." }
          ],
          wordForm: [
            { prompt: "The metro is very ___ at six o'clock.", root: "CROWD", ans: ["crowded"], exp: "CROWD → CROWDED (lleno de gente)." },
            { prompt: "It is a ___ choice among students.", root: "POPULARITY", ans: ["popular"], exp: "Adjetivo: popular." }
          ],
          kwt: [
            { orig: "No other hotel in town is cheaper than this one.", key: "CHEAPEST", prefix: "This is ", suffix: " hotel in town.", ans: ["the cheapest"], exp: "Superlativo → 'the cheapest'." },
            { orig: "My old laptop is slower than my new laptop.", key: "FAST", prefix: "My old laptop is not ", suffix: " my new laptop.", ans: ["as fast as"], exp: "Igualdad negativa → 'as fast as'." }
          ]
        }
      },
      {
        id: "A2-U4",
        title: "U4: Modales Básicos (Have to, Should, Might)",
        scene: "scene-office",
        topics: "have to / don't have to • should • might / will (predicción)",
        formula: "have to (obligación) | should (consejo) | might (posibilidad)",
        reading: "You should bring a jacket because it might rain later. Tomorrow we have to finish the form, but we don't have to send it until Monday.",
        readingEs: "Iu shud bring a yá-ket bi-kós it mait rein léi-ter. Tu-mó-rou ui jav tu fí-nish de form, bat ui dont jav tu send it an-tíl Mán-dei.",
        readingTr: "Deberías traer chamarra porque podría llover más tarde. Mañana tenemos que terminar el formulario, pero no tenemos que enviarlo hasta el lunes.",
        tip: "Después de 'should', 'might' y 'will', el verbo va siempre en forma base sin 'to' ni '-s'.",
        vocab: [,
          ["jacket","yá-ket","chamarra"],
          ["alarm","a-lárm","alarma"],
          ["forecast","fór-kast","pronóstico"],
          ["weather","ué-der","clima"],
          ["rest","rest","descanso"],
          ["form","form","formulario"],
          ["tired","táierd","cansado"],
          ["check","chek","revisar"],
          ["send","send","enviar"],
          ["maybe","méi-bi","quizá"]
        ],
          ["alarm","a-lárm","alarma"],
          ["forecast","fór-kast","pronóstico"]
        ],
        sceneLines: [
          { sp:"oliver", en:"You look tired; you should get some rest tonight.", es:"Iu luk táierd; iu shud guet sam rest tu-náit.", tr:"Te ves cansado; deberías descansar un poco esta noche." },
          { sp:"mia", en:"I know, but I have to check the final form first.", es:"Ai nóu, bat ai jav tu chek de fái-nal form ferst.", tr:"Lo sé, pero primero tengo que revisar el formulario final." },
          { sp:"oliver", en:"It might take only ten minutes if we do it together.", es:"It mait teik óun-li ten mí-nits if ui du it tu-gué-der.", tr:"Podría tomar solo diez minutos si lo hacemos juntos." },
          { sp:"mia", en:"Really? Then we won't have to stay late.", es:"Rí-li? Den ui uónt jav tu stei leit.", tr:"¿En serio? Entonces no tendremos que quedarnos tarde." },
          { sp:"oliver", en:"Exactly—bring your jacket because it might rain.", es:"Ig-zákt-li—bring yor yá-ket bi-kós it mait rein.", tr:"Exacto; trae tu chamarra porque podría llover." }
        ],
        writingPrompt: "Dale 3 consejos a un amigo usando 'should', 'have to' y 'might'.",
        speakingTarget: "You should take a jacket because it might rain later.",
        speakingEs: "Iu shud teik a yá-ket bi-kós it mait rein léi-ter.",
        exam: {
          mcq: [
            { q: "Consejo: 'You ___ drink more water.'", opts: ["should","should to","musts"], ans: 0, exp: "'should' + verbo base sin 'to'." },
            { q: "Posibilidad futura: 'It ___ snow tonight.'", opts: ["might","has","shoulds"], ans: 0, exp: "'might' expresa posibilidad." },
            { q: "Obligación negativa (no necesario): 'You ___ pay today.'", opts: ["don't have to","not have to","haven't to"], ans: 0, exp: "Presente simple negativo de 'have to'." }
          ],
          openCloze: [
            { text: "He ___ to wear a uniform at school.", ans: ["has"], exp: "3ra persona singular de 'have to' → 'has to'." },
            { text: "You should ___ your email before sending it.", ans: ["check"], exp: "Verbo base tras 'should'." }
          ],
          wordForm: [
            { prompt: "The ___ forecast looks sunny.", root: "WEATHERS", ans: ["weather"], exp: "Colocación: 'weather forecast'." },
            { prompt: "Take a short ___ after studying.", root: "RESTING", ans: ["rest"], exp: "Sustantivo: rest." }
          ],
          kwt: [
            { orig: "Perhaps she will arrive early.", key: "MIGHT", prefix: "She ", suffix: " early.", ans: ["might arrive"], exp: "'Perhaps ... will' → 'might' + verbo base." },
            { orig: "It is a good idea to sleep eight hours.", key: "SHOULD", prefix: "You ", suffix: " eight hours.", ans: ["should sleep"], exp: "Consejo → 'should sleep'." }
          ]
        }
      }
    ]
  },
  {
    id: "B1",
    name: "B1 Preliminary",
    core: true,
    units: [
      {
        id: "B1-U1",
        title: "U1: Present Perfect vs. Past Simple",
        scene: "scene-office",
        topics: "for / since • already / yet / just • experiencias vs. tiempo cerrado",
        formula: "Present Perfect: have/has + V3 (sin fecha cerrada) | Past Simple: V2 (fecha/momento cerrado)",
        reading: "I have lived in Mexico City for years, and I visited Puebla last May. Have you finished the report yet?",
        readingEs: "Ai jav livd in Mé-ji-kou Sí-ti for yirs, and ai ví-si-ted Pué-bla last Mei. Jav iu fí-nisht de ri-pórt yet?",
        readingTr: "He vivido en Ciudad de México por años y visité Puebla el mayo pasado. ¿Ya terminaste el reporte?",
        tip: "Usa 'for' con duración (three years) y 'since' con punto de inicio (2024, Monday).",
        vocab: [,
          ["already","ol-ré-di","ya"],
          ["feedback","fíd-bak","retroalimentación"],
          ["milestone","máil-stoun","hito"],
          ["deadline","déd-lain","fecha límite"],
          ["report","ri-pórt","reporte"],
          ["experience","iks-pí-ri-ans","experiencia"],
          ["improve","im-prúv","mejorar"],
          ["since","sins","desde"],
          ["yet","yet","todavía / ya"],
          ["twice","tuáis","dos veces"]
        ],
          ["feedback","fíd-bak","retroalimentación"],
          ["milestone","máil-stoun","hito"]
        ],
        sceneLines: [
          { sp:"oliver", en:"Have you submitted the draft yet?", es:"Jav iu sab-mí-ted de draft yet?", tr:"¿Ya enviaste el borrador?" },
          { sp:"mia", en:"Yes, I sent it ten minutes ago.", es:"Yes, ai sent it ten mí-nits a-góu.", tr:"Sí, lo envié hace diez minutos." },
          { sp:"oliver", en:"Great. We have worked on this project since March.", es:"Greit. Ui jav uérkt on dis pró-yect sins March.", tr:"Genial. Hemos trabajado en este proyecto desde marzo." },
          { sp:"mia", en:"My fluency has improved a lot lately.", es:"Mai flú-en-si jas im-prúvd a lot léit-li.", tr:"Mi fluidez ha mejorado mucho últimamente." },
          { sp:"oliver", en:"Keep going—the review is tomorrow.", es:"Kip góu-ing—de ri-viú is tu-mó-rou.", tr:"Sigue así; la revisión es mañana." }
        ],
        writingPrompt: "Escribe 2 oraciones en Present Perfect (con for/since/yet) y 1 en Past Simple con fecha cerrada.",
        speakingTarget: "I have studied English since last year, and I finished the test yesterday.",
        speakingEs: "Ai jav stá-did Ín-glish sins last yir, and ai fí-nisht de test yes-ter-déi.",
        exam: {
          mcq: [
            { q: "Elige la opción correcta: 'She ___ to London twice this year.'", opts: ["has been","went","is going"], ans: 0, exp: "'this year' sigue abierto → Present Perfect 'has been'." },
            { q: "Completa: 'We ___ the contract last Tuesday.'", opts: ["have signed","signed","were sign"], ans: 1, exp: "'last Tuesday' es tiempo cerrado → Past Simple." },
            { q: "Conector para pregunta pendiente:", opts: ["already","yet","since"], ans: 1, exp: "'yet' va al final de preguntas y negativas." }
          ],
          openCloze: [
            { text: "They have known each other ___ 2021.", ans: ["since"], exp: "Punto de inicio en el tiempo → since." },
            { text: "Have you ___ tried Thai food?", ans: ["ever"], exp: "Pregunta de experiencia vital → ever." }
          ],
          wordForm: [
            { prompt: "Her steady ___ surprised everyone.", root: "IMPROVE", ans: ["improvement"], exp: "IMPROVE → IMPROVEMENT." },
            { prompt: "Meeting the ___ took extra effort.", root: "DEAD", ans: ["deadline"], exp: "Sustantivo compuesto: deadline." }
          ],
          kwt: [
            { orig: "We started living here five years ago.", key: "FOR", prefix: "We have ", suffix: " five years.", ans: ["lived here for","been living here for"], exp: "Duración con Present Perfect → 'lived here for' (3 palabras)." },
            { orig: "This is my first time eating sushi.", key: "NEVER", prefix: "I have ", suffix: " before.", ans: ["never eaten sushi"], exp: "Experiencia negativa → 'never eaten sushi' (3 palabras)." }
          ]
        }
      },
      {
        id: "B1-U2",
        title: "U2: 1er y 2do Condicional",
        scene: "scene-cafe",
        topics: "If + present, will + V | If + past, would + V • hipótesis real vs. irreal",
        formula: "1st: If + Present, will + base | 2nd: If + Past Simple, would + base",
        reading: "If it rains, we will take the metro. If I had more free time, I would travel more often.",
        readingEs: "If it reins, ui uil teik de mé-trou. If ai jad mor fri taim, ai uud trá-vel mor ó-fen.",
        readingTr: "Si llueve, tomaremos el metro. Si tuviera más tiempo libre, viajaría más seguido.",
        tip: "En el 2do condicional usa 'If I were...' en contextos formales o de examen Cambridge.",
        vocab: [,
          ["unless","an-lés","a menos que"],
          ["trade-off","tréid-of","compensación"],
          ["backup","bá-kap","respaldo"],
          ["budget","bá-yet","presupuesto"],
          ["delay","di-léi","retraso"],
          ["flight","flait","vuelo"],
          ["fare","fer","tarifa"],
          ["likely","láik-li","probable"],
          ["outcome","áut-kam","resultado"],
          ["catch","kach","alcanzar"]
        ],
          ["trade-off","tréid-of","compensación"],
          ["backup","bá-kap","respaldo"]
        ],
        sceneLines: [
          { sp:"mia", en:"If we leave now, we will catch the six o'clock train.", es:"If ui liv náu, ui uil kach de siks o-klók trein.", tr:"Si salimos ahora, alcanzaremos el tren de las seis." },
          { sp:"oliver", en:"Unless there is a delay, we should be on time.", es:"An-lés der is a di-léi, ui shud bi on taim.", tr:"A menos que haya un retraso, deberíamos llegar a tiempo." },
          { sp:"mia", en:"If I had a bigger budget, I would book the direct flight.", es:"If ai jad a bí-guer bá-yet, ai uud buk de dai-rékt flait.", tr:"Si tuviera un presupuesto mayor, reservaría el vuelo directo." },
          { sp:"oliver", en:"That would save two hours easily.", es:"Dat uud seiv tu áu-ers í-si-li.", tr:"Eso ahorraría dos horas fácilmente." },
          { sp:"mia", en:"Let's check the fare anyway.", es:"Lets chek de fer é-ni-uei.", tr:"Revisemos la tarifa de todos modos." }
        ],
        writingPrompt: "Escribe 1 oración en 1er condicional (con 'unless') y 1 en 2do condicional.",
        speakingTarget: "If I had more time, I would practice speaking every day.",
        speakingEs: "If ai jad mor taim, ai uud prák-tis spí-king év-ri dei.",
        exam: {
          mcq: [
            { q: "1er condicional: 'We won't go ___ it stops snowing.'", opts: ["if","unless","would"], ans: 1, exp: "'unless' = if not." },
            { q: "2do condicional: 'If I ___ you, I would accept the offer.'", opts: ["am","were","will be"], ans: 1, exp: "Hipótesis presente/futura → 'were'." },
            { q: "Completa: 'If she studies hard, she ___ the exam.'", opts: ["would pass","passes","will pass"], ans: 2, exp: "Cláusula principal del 1er condicional → 'will pass'." }
          ],
          openCloze: [
            { text: "If I ___ a car, I would drive to work.", ans: ["had"], exp: "2do condicional: If + Past Simple." },
            { text: "___ you hurry, you will miss the bus.", ans: ["Unless"], exp: "Condicional negativo inicial." }
          ],
          wordForm: [
            { prompt: "It is ___ to rain this afternoon.", root: "LIKE", ans: ["likely"], exp: "LIKE → LIKELY (probable)." },
            { prompt: "The final ___ remains uncertain.", root: "COME", ans: ["outcome"], exp: "Sustantivo: outcome." }
          ],
          kwt: [
            { orig: "We will cancel if it doesn't stop raining.", key: "UNLESS", prefix: "We will cancel ", suffix: " raining.", ans: ["unless it stops"], exp: "'if ... doesn't stop' = 'unless it stops' (3 palabras)." },
            { orig: "I can't buy it because I don't have enough money.", key: "WOULD", prefix: "If I had enough money, I ", suffix: " it.", ans: ["would buy"], exp: "2do condicional → 'would buy' (2 palabras)." }
          ]
        }
      },
      {
        id: "B1-U3",
        title: "U3: Voz Pasiva y Reported Speech Básico",
        scene: "scene-office",
        topics: "be + V3 • said/told + backshift • cambios de tiempo",
        formula: "Pasiva: sujeto receptor + be + V3 | Reported: 'said' (sin objeto) / 'told + persona'",
        reading: "The tickets were booked online. Clara said she would arrive early, and she told us the news.",
        readingEs: "De tí-kets uer bukt on-láin. Klá-ra sed shi uud a-ráiv ér-li, and shi tould as de nius.",
        readingTr: "Los boletos se reservaron en línea. Clara dijo que llegaría temprano y nos contó la noticia.",
        tip: "En Reported Speech, 'say' no lleva objeto directo; 'tell' sí requiere a quién se habla (told me).",
        vocab: [,
          ["announce","a-náuns","anunciar"],
          ["update","ap-déit","actualización"],
          ["notice","nóu-tis","aviso"],
          ["contract","kón-trakt","contrato"],
          ["delivery","di-lí-ve-ri","entrega"],
          ["publish","pá-blish","publicar"],
          ["attend","a-ténd","asistir"],
          ["bridge","brich","puente"],
          ["build","bild","construir"],
          ["repair","ri-pér","reparar"]
        ],
          ["update","ap-déit","actualización"],
          ["notice","nóu-tis","aviso"]
        ],
        sceneLines: [
          { sp:"oliver", en:"The results were published this morning.", es:"De ri-zálts uer pá-blisht dis mór-ning.", tr:"Los resultados se publicaron esta mañana." },
          { sp:"mia", en:"Did Leo say if he was joining?", es:"Did Lí-ou sei if ji uós yói-ning?", tr:"¿Leo dijo si se iba a unir?" },
          { sp:"oliver", en:"He told me he had already finished his part.", es:"Ji tould mi ji jad ol-ré-di fí-nisht jis part.", tr:"Me dijo que ya había terminado su parte." },
          { sp:"mia", en:"Perfect, the slides are ready to be delivered.", es:"Pér-fekt, de sláids ar ré-di tu bi di-lí-verd.", tr:"Perfecto, las diapositivas están listas para entregarse." },
          { sp:"oliver", en:"Let's send them before noon.", es:"Lets send dem bi-fór nun.", tr:"Enviémoslas antes del mediodía." }
        ],
        writingPrompt: "Escribe 1 oración en voz pasiva y 1 en estilo indirecto usando 'told me'.",
        speakingTarget: "The package was delivered yesterday, and she told me it was intact.",
        speakingEs: "De pá-kich uós di-lí-verd yes-ter-déi, and shi tould mi it uós in-tákt.",
        exam: {
          mcq: [
            { q: "Completa: 'She ___ us that the flight was delayed.'", opts: ["said","told","spoke"], ans: 1, exp: "Con objeto indirecto ('us') se usa 'told'." },
            { q: "Voz pasiva presente: 'Emails ___ every day.'", opts: ["are sent","is send","sending"], ans: 0, exp: "Plural + pasiva → 'are sent'." },
            { q: "Backshift correcto de 'I am tired':", opts: ["He said he is tired.","He said he was tired.","He told he was tired."], ans: 1, exp: "am → was en estilo indirecto." }
          ],
          openCloze: [
            { text: "The bridge was ___ in 1998.", ans: ["built"], exp: "Participio de build en pasiva." },
            { text: "Mark ___ me he couldn't attend.", ans: ["told"], exp: "Verbo introductorio con objeto 'me'." }
          ],
          wordForm: [
            { prompt: "The ___ surprised the whole team.", root: "ANNOUNCE", ans: ["announcement"], exp: "ANNOUNCE → ANNOUNCEMENT." },
            { prompt: "Fast ___ is included.", root: "DELIVER", ans: ["delivery"], exp: "DELIVER → DELIVERY." }
          ],
          kwt: [
            { orig: "Someone repaired my laptop yesterday.", key: "WAS", prefix: "My laptop ", suffix: " yesterday.", ans: ["was repaired"], exp: "Pasiva en Past Simple → 'was repaired' (2 palabras)." },
            { orig: "'I will call you later,' said Sam.", key: "WOULD", prefix: "Sam said that he ", suffix: " later.", ans: ["would call me","would call us","would call them"], exp: "will → would en estilo indirecto." }
          ]
        }
      },
      {
        id: "B1-U4",
        title: "U4: Modales de Obligación, Permiso y Consejos",
        scene: "scene-travel",
        topics: "have to / don't have to / mustn't • should / ought to • be allowed to",
        formula: "don't have to (no es necesario) vs. mustn't (prohibido) | should / ought to (consejo)",
        reading: "You mustn't share your password, but you don't have to print the ticket. You ought to arrive early.",
        readingEs: "Iu más-nt sher yor pás-uord, bat iu dont jav tu print de tí-ket. Iu ó-tu a-ráiv ér-li.",
        readingTr: "No debes compartir tu contraseña, pero no tienes que imprimir el boleto. Deberías llegar temprano.",
        tip: "La trampa clásica de B1 es confundir 'don't have to' (opcional) con 'mustn't' (prohibición).",
        vocab: [,
          ["mandatory","mán-da-to-ri","obligatorio"],
          ["policy","pó-li-si","política"],
          ["compliance","kom-plái-ans","cumplimiento"],
          ["optional","óp-sho-nal","opcional"],
          ["badge","bach","credencial / gafete"],
          ["guideline","gáid-lain","directriz"],
          ["password","pás-uord","contraseña"],
          ["permit","per-mít","permitir"],
          ["advice","ad-váis","consejo"],
          ["staff","staf","personal"]
        ],
          ["policy","pó-li-si","política"],
          ["compliance","kom-plái-ans","cumplimiento"]
        ],
        sceneLines: [
          { sp:"mia", en:"Do we have to bring our own laptops?", es:"Du ui jav tu bring áu-er óun láp-tops?", tr:"¿Tenemos que traer nuestras propias laptops?" },
          { sp:"oliver", en:"No, you don't have to—they are provided.", es:"Nou, iu dont jav tu—dei ar pro-vái-ded.", tr:"No, no tienes que hacerlo; las proporcionan." },
          { sp:"mia", en:"You mustn't record the confidential slides.", es:"Iu más-nt ri-kórd de kon-fi-dén-shal sláids.", tr:"No debes grabar las diapositivas confidenciales." },
          { sp:"oliver", en:"And you ought to take notes on the guidelines.", es:"And iu ó-tu teik nóuts on de gáid-lains.", tr:"Y deberías tomar notas sobre las directrices." },
          { sp:"mia", en:"Got it, thanks for the advice.", es:"Got it, zanks for di ad-váis.", tr:"Entendido, gracias por el consejo." }
        ],
        writingPrompt: "Escribe 3 reglas usando don't have to, mustn't y ought to / should.",
        speakingTarget: "You mustn't park here, but you don't have to pay on Sundays.",
        speakingEs: "Iu más-nt park jir, bat iu dont jav tu pei on Sán-deis.",
        exam: {
          mcq: [
            { q: "No es obligatorio: 'You ___ wear a tie.'", opts: ["mustn't","don't have to","can't"], ans: 1, exp: "'don't have to' = ausencia de obligación." },
            { q: "Prohibición: 'Passengers ___ smoke inside.'", opts: ["don't have to","mustn't","needn't"], ans: 1, exp: "'mustn't' expresa prohibición." },
            { q: "Consejo formal: 'You ___ back up your files.'", opts: ["ought to","mustn't","haven't"], ans: 0, exp: "'ought to' equivale a 'should'." }
          ],
          openCloze: [
            { text: "Visitors are not ___ to enter without a badge.", ans: ["allowed","permitted"], exp: "Pasiva con 'be allowed/permitted to'." },
            { text: "You ought ___ check the schedule again.", ans: ["to"], exp: "Estructura fija: ought + to + infinitivo." }
          ],
          wordForm: [
            { prompt: "Attendance is ___ for all staff.", root: "OPTION", ans: ["optional"], exp: "OPTION → OPTIONAL." },
            { prompt: "Safety rules are ___ here.", root: "MANDATE", ans: ["mandatory"], exp: "MANDATE → MANDATORY." }
          ],
          kwt: [
            { orig: "It isn't necessary for you to pay now.", key: "HAVE", prefix: "You ", suffix: " now.", ans: ["don't have to pay"], exp: "Ausencia de obligación → 'don't have to pay' (4 palabras)." },
            { orig: "I advise you to see a doctor.", key: "SHOULD", prefix: "I think you ", suffix: " doctor.", ans: ["should see a"], exp: "Consejo → 'should see a' (3 palabras)." }
          ]
        }
      }
    ]
  },
  {
    id: "B2",
    name: "B2 First",
    core: true,
    units: [
      {
        id: "B2-U1",
        title: "U1: 3er Condicional y Condicionales Mixtos",
        scene: "scene-academic",
        topics: "If + had V3, would have V3 • mixed past→present / present→past",
        formula: "3rd: If + had V3, would have V3 | Mixed: If + had V3, would + base (resultado hoy)",
        reading: "If I had revised earlier, I would have felt calmer. Had I taken that course, I would be fluent today.",
        readingEs: "If ai jad ri-váizd ér-li-er, ai uud jav felt kál-mer. Jad ai téi-ken dat kors, ai uud bi flú-ent tu-déi.",
        readingTr: "Si hubiera repasado antes, me habría sentido más tranquilo. De haber tomado ese curso, hoy sería fluido.",
        tip: "En condicionales mixtos de pasado a presente, la condición es 'had + V3' y el resultado actual es 'would + infinitivo'.",
        vocab: [,
          ["regret","ri-grét","lamentar"],
          ["retrospect","ré-trou-spekt","retrospectiva"],
          ["fallout","fól-aut","repercusión"],
          ["workshop","uérk-shop","taller"],
          ["consequence","kón-si-kuens","consecuencia"],
          ["preparedness","pri-pé-red-nes","preparación"],
          ["warning","uór-ning","advertencia"],
          ["effort","é-fort","esfuerzo"],
          ["term","term","periodo / término"],
          ["heed","jid","hacer caso a"]
        ],
          ["retrospect","ré-trou-spekt","retrospectiva"],
          ["fallout","fól-aut","repercusión"]
        ],
        sceneLines: [
          { sp:"oliver", en:"If we had booked sooner, we would have saved thirty percent.", es:"If ui jad bukt sú-ner, ui uud jav seivd sér-ti per-sént.", tr:"Si hubiéramos reservado antes, habríamos ahorrado un treinta por ciento." },
          { sp:"mia", en:"Had I known about the workshop, I would have attended.", es:"Jad ai nóun a-báut de uérk-shop, ai uud jav a-tén-ded.", tr:"De haber sabido del taller, habría asistido." },
          { sp:"oliver", en:"And if you had accepted that role, you would be managing it now.", es:"And if iu jad ak-sép-ted dat roul, iu uud bi má-na-ying it náu.", tr:"Y si hubieras aceptado ese puesto, hoy lo estarías gestionando." },
          { sp:"mia", en:"True, mixed conditionals make regrets very sharp.", es:"Tru, mikst kon-dí-sho-nals meik ri-gréts vé-ri sharp.", tr:"Cierto, los condicionales mixtos hacen los arrepentimientos muy claros." },
          { sp:"oliver", en:"Still, we can learn from it for next term.", es:"Stil, ui kan lern from it for nekst term.", tr:"Aun así, podemos aprender de ello para el próximo periodo." }
        ],
        writingPrompt: "Escribe 1 oración en 3er condicional y 1 condicional mixto (pasado → presente).",
        speakingTarget: "If I had practiced more last year, I would be speaking effortlessly now.",
        speakingEs: "If ai jad prák-tist mor last yir, ai uud bi spí-king é-fort-les-li náu.",
        exam: {
          mcq: [
            { q: "3er condicional: 'If she ___ the warning, she wouldn't have missed it.'", opts: ["heeded","had heeded","would heed"], ans: 1, exp: "3er condicional exige 'had + V3' tras 'if'." },
            { q: "Condicional mixto: 'If I had slept earlier, I ___ so tired right now.'", opts: ["wouldn't have been","wouldn't be","won't be"], ans: 1, exp: "Resultado presente ('right now') → 'wouldn't be'." },
            { q: "Inversión condicional formal:", opts: ["Had I known, I would have come.","Were I known, I would have come.","Did I known, I would come."], ans: 0, exp: "'Had + sujeto + V3' equivale a 'If + sujeto + had + V3'." }
          ],
          openCloze: [
            { text: "If they had checked the map, they would not ___ gotten lost.", ans: ["have"], exp: "Estructura 'would not have + V3'." },
            { text: "___ I taken the train, I would be there by now.", ans: ["Had"], exp: "Inversión de 3er condicional sin 'if'." }
          ],
          wordForm: [
            { prompt: "Ignoring the data had severe ___.", root: "CONSEQUENT", ans: ["consequences"], exp: "Sustantivo plural: consequences." },
            { prompt: "She showed remarkable ___ under pressure.", root: "PREPARE", ans: ["preparedness"], exp: "Sustantivo abstracto derivado de prepare." }
          ],
          kwt: [
            { orig: "I didn't save enough, so I didn't buy the laptop.", key: "WOULD", prefix: "If I had saved enough, I ", suffix: " the laptop.", ans: ["would have bought"], exp: "3er condicional → 'would have bought' (3 palabras)." },
            { orig: "He didn't take the medicine, so he isn't well now.", key: "BE", prefix: "If he had taken the medicine, he ", suffix: " well now.", ans: ["would be"], exp: "Condicional mixto → 'would be' (2 palabras)." }
          ]
        }
      },
      {
        id: "B2-U2",
        title: "U2: Modales de Deducción en Pasado",
        scene: "scene-office",
        topics: "must have / might have / may have / could have / can't have + V3",
        formula: "Certeza positiva: must have V3 | Posibilidad: might/may/could have V3 | Imposibilidad: can't have V3",
        reading: "The lights are out; everyone must have left. He can't have forgotten the keys—he used them ten minutes ago.",
        readingEs: "De laits ar áut; év-ri-uan mast jav left. Ji kant jav for-gó-ten de kis—ji iúst dem ten mí-nits a-góu.",
        readingTr: "Las luces están apagadas; todos deben haberse ido. No puede haber olvidado las llaves: las usó hace diez minutos.",
        tip: "Para deducción negativa segura en el pasado usa 'can't have + V3' (nunca 'mustn't have + V3').",
        vocab: [,
          ["deduction","di-dák-shon","deducción"],
          ["alibi","á-li-bai","coartada"],
          ["discrepancy","dis-kré-pan-si","discrepancia"],
          ["evidence","é-vi-dens","evidencia"],
          ["conclusive","kon-klú-siv","concluyente"],
          ["failure","féi-liur","fallo"],
          ["platform","plát-form","andén / plataforma"],
          ["doubt","dáut","duda"],
          ["tamper","tám-per","alterar"],
          ["misunderstand","mis-an-der-stánd","malinterpretar"]
        ],
          ["alibi","á-li-bai","coartada"],
          ["discrepancy","dis-kré-pan-si","discrepancia"]
        ],
        sceneLines: [
          { sp:"mia", en:"The train is twenty minutes late; it must have broken down.", es:"De trein is tuén-ti mí-nits leit; it mast jav bróu-ken dáun.", tr:"El tren lleva veinte minutos de retraso; debe haberse averiado." },
          { sp:"oliver", en:"It might have been held up by signal works.", es:"It mait jav bin jeld ap bai síg-nal uérks.", tr:"Podría haber sido detenido por obras en la señalización." },
          { sp:"mia", en:"She can't have missed the platform—she was right behind us.", es:"Shi kant jav mist de plát-form—shi uós rait bi-jáind as.", tr:"No puede haber perdido el andén; estaba justo detrás de nosotros." },
          { sp:"oliver", en:"Could she have stopped for coffee?", es:"Kuud shi jav stopt for kó-fi?", tr:"¿Podría haberse detenido por café?" },
          { sp:"mia", en:"Yes, that could explain it.", es:"Yes, dat kuud iks-pléin it.", tr:"Sí, eso podría explicarlo." }
        ],
        writingPrompt: "Escribe 3 deducciones sobre un evento pasado usando must have, might/could have y can't have.",
        speakingTarget: "They must have taken the earlier bus, because they can't have walked.",
        speakingEs: "Dei mast jav téi-ken di ér-li-er bas, bi-kós dei kant jav uókt.",
        exam: {
          mcq: [
            { q: "Imposibilidad lógica en pasado:", opts: ["mustn't have gone","can't have gone","shouldn't go"], ans: 1, exp: "La deducción negativa segura en pasado es 'can't have + V3'." },
            { q: "Posibilidad abierta en pasado:", opts: ["might have arrived","must to arrive","had arrived might"], ans: 0, exp: "'might have + V3' expresa posibilidad." },
            { q: "Certeza afirmativa en pasado:", opts: ["must have known","can have known","should have know"], ans: 0, exp: "'must have + V3'." }
          ],
          openCloze: [
            { text: "You must ___ misunderstood the instructions.", ans: ["have"], exp: "Modal perfecto: must + have + participio." },
            { text: "He ___ have heard the alarm; he sleeps deeply.", ans: ["can't","couldn't"], exp: "Deducción negativa → 'can't' o 'couldn't'." }
          ],
          wordForm: [
            { prompt: "There is no ___ evidence of tampering.", root: "CONCLUDE", ans: ["conclusive"], exp: "CONCLUDE → CONCLUSIVE (concluyente)." },
            { prompt: "His ___ to answer raised doubts.", root: "FAIL", ans: ["failure"], exp: "FAIL → FAILURE." }
          ],
          kwt: [
            { orig: "I'm sure Laura didn't steal the file.", key: "HAVE", prefix: "Laura ", suffix: " the file.", ans: ["can't have stolen","cannot have stolen"], exp: "Deducción negativa → 'can't have stolen' (3 palabras)." },
            { orig: "Perhaps they forgot the meeting time.", key: "MIGHT", prefix: "They ", suffix: " the meeting time.", ans: ["might have forgotten","may have forgotten"], exp: "Posibilidad pasada → 'might have forgotten' (3 palabras)." }
          ]
        }
      },
      {
        id: "B2-U3",
        title: "U3: Gerunds vs. Infinitives (Cambio de Significado)",
        scene: "scene-cafe",
        topics: "stop/remember/forget/try/regret + -ing vs. to + V",
        formula: "stop doing (dejar de) vs. stop to do (parar para) | remember doing (recuerdo pasado) vs. remember to do (tarea)",
        reading: "I stopped drinking soda last year, and I stopped to buy water. Remember to lock the door, just as you remember locking it.",
        readingEs: "Ai stopt drín-king sóu-da last yir, and ai stopt tu bai uó-ter. Ri-mém-ber tu lok de dor, yast as iu ri-mém-ber ló-king it.",
        readingTr: "Dejé de tomar refresco el año pasado y me detuve a comprar agua. Recuerda cerrar la puerta, tal como recuerdas haberla cerrado.",
        tip: "Con 'try + -ing' experimentas un método; con 'try + to + infinitive' haces un esfuerzo difícil.",
        vocab: [,
          ["attempt","a-témpt","intento"],
          ["hesitate","jé-si-teit","dudar"],
          ["persist","per-síst","persistir"],
          ["rubric","rú-brik","rúbrica"],
          ["determination","di-ter-mi-néi-shon","determinación"],
          ["assumption","a-sámp-shon","suposición"],
          ["lag","lag","retrasarse"],
          ["restart","ri-stárt","reiniciar"],
          ["double-check","dá-bol-chek","verificar dos veces"],
          ["attach","a-tách","adjuntar"]
        ],
          ["hesitate","jé-si-teit","dudar"],
          ["persist","per-síst","persistir"]
        ],
        sceneLines: [
          { sp:"oliver", en:"Did you remember to attach the rubric?", es:"Did iu ri-mém-ber tu a-tách de rú-brik?", tr:"¿Recordaste adjuntar la rúbrica?" },
          { sp:"mia", en:"Yes! I also remember double-checking the word count.", es:"Yes! Ai ól-sou ri-mém-ber dá-bol-ché-king de uérd káunt.", tr:"¡Sí! También recuerdo haber revisado dos veces el conteo de palabras." },
          { sp:"oliver", en:"Try restarting the browser if the audio lags.", es:"Trai ri-stár-ting de bráu-ser if di ó-dio lags.", tr:"Intenta reiniciar el navegador si el audio se retrasa." },
          { sp:"mia", en:"Good tip; I'll stop editing and test it now.", es:"Gud tip; ail stop é-di-ting and test it náu.", tr:"Buen consejo; dejaré de editar y lo probaré ahora." },
          { sp:"oliver", en:"It's well worth the effort.", es:"Its uel uerz di é-fort.", tr:"Vale totalmente la pena el esfuerzo." }
        ],
        writingPrompt: "Escribe 2 pares de oraciones mostrando el cambio de significado entre -ing y to + infinitivo.",
        speakingTarget: "I tried restarting the app, and I remembered to save my notes.",
        speakingEs: "Ai tráid ri-stár-ting di ap, and ai ri-mém-berd tu seiv mai nóuts.",
        exam: {
          mcq: [
            { q: "'He stopped ___ because he was exhausted.'", opts: ["to run","running","run"], ans: 1, exp: "Dejar una actividad → 'stop + -ing'." },
            { q: "'I forgot ___ my mother's birthday; I felt awful.'", opts: ["calling","to call","call"], ans: 1, exp: "Olvidar una tarea pendiente → 'forget to + V'." },
            { q: "'Try ___ garlic if the soup still tastes bland.'", opts: ["adding","to add","add"], ans: 0, exp: "Probar un método/experimento → 'try + -ing'." }
          ],
          openCloze: [
            { text: "I regret ___ you that the seminar is cancelled.", ans: ["to inform","to tell"], exp: "'regret to inform' = lamentar comunicar una mala noticia." },
            { text: "She can't help ___ at that joke.", ans: ["laughing"], exp: "Expresión fija B2: 'can't help + -ing'." }
          ],
          wordForm: [
            { prompt: "Her ___ to finish on time paid off.", root: "DETERMINE", ans: ["determination"], exp: "DETERMINE → DETERMINATION." },
            { prompt: "Avoid ___ assumptions without proof.", root: "MAKE", ans: ["making"], exp: "Gerundio tras 'avoid'." }
          ],
          kwt: [
            { orig: "He paused his work so he could answer the phone.", key: "STOPPED", prefix: "He ", suffix: " the phone.", ans: ["stopped to answer"], exp: "Detenerse para hacer algo → 'stopped to answer' (3 palabras)." },
            { orig: "I wish I hadn't spoken so sharply.", key: "REGRET", prefix: "I ", suffix: " so sharply.", ans: ["regret speaking","regret having spoken"], exp: "Arrepentirse de algo hecho → 'regret speaking' (2 palabras)." }
          ]
        }
      },
      {
        id: "B2-U4",
        title: "U4: Conectores Avanzados y Word Formation",
        scene: "scene-academic",
        topics: "despite, whereas, nevertheless • prefijos/sufijos Cambridge B2",
        formula: "despite/in spite of + NP/-ing | whereas (contraste directo) | nevertheless (concesión entre oraciones)",
        reading: "Whereas remote work saves commuting time, office days boost collaboration. Nevertheless, hybrid models remain popular.",
        readingEs: "Uér-as ri-móut uérk seivs ko-miú-ting taim, ó-fis deis bust ko-la-bo-réi-shon. Né-ver-de-les, jái-brid mó-dels ri-méin pó-piu-lar.",
        readingTr: "Mientras que el trabajo remoto ahorra tiempo de traslado, los días de oficina impulsan la colaboración. Sin embargo, los modelos híbridos siguen siendo populares.",
        tip: "En Word Formation B2, identifica primero la categoría gramatical del hueco (adjetivo, adverbio, sustantivo negativo).",
        vocab: [,
          ["whereas","uér-as","mientras que"],
          ["caveat","ká-vi-at","advertencia"],
          ["nuance","niú-ans","matiz"],
          ["nevertheless","né-ver-de-les","sin embargo"],
          ["despite","dis-páit","a pesar de"],
          ["reliable","ri-lái-a-bol","confiable"],
          ["misleading","mis-lí-ding","engañoso"],
          ["shortage","shór-tich","escasez"],
          ["contrast","kón-trast","contraste"],
          ["accuracy","á-kiu-ra-si","precisión"]
        ],
          ["caveat","ká-vi-at","advertencia"],
          ["nuance","niú-ans","matiz"]
        ],
        sceneLines: [
          { sp:"mia", en:"Whereas the first draft was clear, the conclusion lacked evidence.", es:"Uér-as de ferst draft uós klir, de kon-klú-zhon lakt é-vi-dens.", tr:"Mientras que el primer borrador era claro, la conclusión carecía de evidencia." },
          { sp:"oliver", en:"Nevertheless, the overall argument is persuasive.", es:"Né-ver-de-les, di óu-ver-ol ár-giu-ment is per-suéi-siv.", tr:"Sin embargo, el argumento general es persuasivo." },
          { sp:"mia", en:"Despite facing tight deadlines, we delivered on schedule.", es:"Dis-páit féi-sing tait déd-lains, ui di-lí-verd on ské-diul.", tr:"A pesar de enfrentar plazos ajustados, entregamos a tiempo." },
          { sp:"oliver", en:"Double-check negative prefixes in Part 3.", es:"Dá-bol-chek né-ga-tiv prí-fik-ses in Part zri.", tr:"Revisa dos veces los prefijos negativos en la Parte 3." },
          { sp:"mia", en:"Especially 'un-' and 'mis-'.", es:"Is-pé-sha-li an and mis.", tr:"Especialmente 'un-' y 'mis-'." }
        ],
        writingPrompt: "Redacta un párrafo breve de contraste usando 'whereas', 'despite' y 'nevertheless'.",
        speakingTarget: "Despite the obstacles, our team achieved reliable results.",
        speakingEs: "Dis-páit di ób-sta-kols, áu-er tim a-chívd ri-lái-a-bol ri-zálts.",
        exam: {
          mcq: [
            { q: "Conector correcto: '___ the rain, the match went ahead.'", opts: ["Although","Despite","Whereas"], ans: 1, exp: "Ante sustantivo ('the rain') va 'Despite' (no 'Although')." },
            { q: "Contraste directo entre dos cláusulas:", opts: ["whereas","due to","in order to"], ans: 0, exp: "'whereas' contrasta dos hechos paralelos." },
            { q: "Derivado correcto de RELY:", opts: ["relyable","reliable","relial"], ans: 1, exp: "RELY → RELIABLE." }
          ],
          openCloze: [
            { text: "In ___ of the delay, everyone stayed patient.", ans: ["spite"], exp: "Locución fija: 'in spite of'." },
            { text: "The figures were accurate; ___, more context is needed.", ans: ["however","nevertheless"], exp: "Conector concesivo entre oraciones." }
          ],
          wordForm: [
            { prompt: "The headline was completely ___.", root: "LEAD", ans: ["misleading"], exp: "LEAD → MISLEADING (engañoso)." },
            { prompt: "A housing ___ hit the capital.", root: "SHORT", ans: ["shortage"], exp: "SHORT → SHORTAGE (escasez)." }
          ],
          kwt: [
            { orig: "Although the exam was hard, I passed.", key: "SPITE", prefix: "In ", suffix: ", I passed.", ans: ["spite of the hard exam","spite of the exam being hard","spite of how hard the exam was"], exp: "Frase preposicional con 'in spite of'." },
            { orig: "Paul prefers tea, whereas Sam prefers coffee.", key: "CONTRAST", prefix: "In ", suffix: " Sam, Paul prefers tea.", ans: ["contrast to","contrast with"], exp: "Contraste formal con 'in contrast to/with'." }
          ]
        }
      }
    ]
  },
  {
    id: "C1",
    name: "C1 Advanced",
    core: true,
    units: [
      {
        id: "C1-U1",
        title: "U1: Inversión Negativa (Not only, Rarely, Hardly)",
        scene: "scene-academic",
        topics: "auxiliar + sujeto + verbo tras adverbios restrictivos/negativos",
        formula: "Not only / Rarely / Hardly / Seldom + auxiliar + sujeto + verbo base/V3",
        reading: "Not only did the study clarify the trend, but it also challenged assumptions. Hardly had we begun when the alarm rang.",
        readingEs: "Not óun-li did de stá-di klá-ri-fai de trend, bat it ól-sou chá-lenjd a-sámp-shons. Járd-li jad ui bi-gán uen di a-lárm rang.",
        readingTr: "No solo el estudio aclaró la tendencia, sino que también cuestionó suposiciones. Apenas habíamos comenzado cuando sonó la alarma.",
        tip: "En Present/Past Simple sin auxiliar explícito, al invertir debes insertar 'do/does/did' (Rarely do we see...).",
        vocab: [,
          ["seldom","sél-dom","pocas veces"],
          ["premise","pré-mis","premisa"],
          ["refute","ri-fiút","refutar"],
          ["scrutiny","skrú-ti-ni","escrutinio"],
          ["devoid","di-vóid","carente de"],
          ["thorough","zé-rou","minucioso"],
          ["trend","trend","tendencia"],
          ["committee","ko-mí-ti","comité"],
          ["barely","bér-li","apenas"],
          ["verify","vé-ri-fai","verificar"]
        ],
          ["premise","pré-mis","premisa"],
          ["refute","ri-fiút","refutar"]
        ],
        sceneLines: [
          { sp:"oliver", en:"Rarely have I encountered such a thorough analysis.", es:"Rér-li jav ai en-káun-terd sach a zé-rou a-ná-li-sis.", tr:"Raramente me he topado con un análisis tan minucioso." },
          { sp:"mia", en:"Not only did they verify the data, but they also published the code.", es:"Not óun-li did dei vé-ri-fai de déi-ta, bat dei ól-sou pá-blisht de kóud.", tr:"No solo verificaron los datos, sino que también publicaron el código." },
          { sp:"oliver", en:"Hardly had the talk started when the lights flickered.", es:"Járd-li jad de tok stár-ted uen de laits flí-kerd.", tr:"Apenas había comenzado la charla cuando parpadearon las luces." },
          { sp:"mia", en:"No sooner had it settled than everyone resumed.", es:"Nou sú-ner jad it sé-told dan év-ri-uan ri-ziúmd.", tr:"No bien se estabilizó cuando todos retomaron." },
          { sp:"oliver", en:"Textbook C1 inversion.", es:"Téks-buk si-uan in-vér-shon.", tr:"Inversión C1 de manual." }
        ],
        writingPrompt: "Escribe 2 oraciones formales con inversión negativa (Not only / Rarely / Hardly).",
        speakingTarget: "Not only did it improve accuracy, but it also raised confidence.",
        speakingEs: "Not óun-li did it im-prúv á-kiu-ra-si, bat it ól-sou reisd kón-fi-dens.",
        exam: {
          mcq: [
            { q: "Inversión correcta:", opts: ["Not only she passed, she topped.","Not only did she pass, but she topped.","Not only passed she, she topped."], ans: 1, exp: "Con 'Not only' al inicio se invierte 'did + sujeto + verbo base'." },
            { q: "Completa: 'Hardly ___ the door when it rained.'", opts: ["I opened","had I opened","did I opened"], ans: 1, exp: "'Hardly + had + sujeto + V3' indica sucesión inmediata." },
            { q: "Completa: 'Seldom ___ such precision.'", opts: ["we see","do we see","are we see"], ans: 1, exp: "Requiere auxiliar 'do' antes del sujeto." }
          ],
          openCloze: [
            { text: "At no time ___ the committee approve the cut.", ans: ["did"], exp: "Locución negativa inicial → inversión con 'did'." },
            { text: "Little ___ they realize what awaited them.", ans: ["did"], exp: "'Little did they realize...' (no se daban cuenta)." }
          ],
          wordForm: [
            { prompt: "The proposal faced intense public ___.", root: "SCRUTINISE", ans: ["scrutiny"], exp: "SCRUTINISE → SCRUTINY." },
            { prompt: "His claim is wholly ___ of evidence.", root: "VOID", ans: ["devoid"], exp: "Colocación formal: 'devoid of'." }
          ],
          kwt: [
            { orig: "We only noticed the error later.", key: "DID", prefix: "Only later ", suffix: " the error.", ans: ["did we notice"], exp: "Inversión tras 'Only later' → 'did we notice' (3 palabras)." },
            { orig: "She had barely sat down when the phone rang.", key: "HAD", prefix: "Barely ", suffix: " when the phone rang.", ans: ["had she sat down"], exp: "Inversión con 'Barely' → 'had she sat down' (4 palabras)." }
          ]
        }
      },
      {
        id: "C1-U2",
        title: "U2: Cleft Sentences (What I need is / It was... who)",
        scene: "scene-office",
        topics: "it-clefts • wh-clefts • énfasis discursivo avanzado",
        formula: "It-cleft: It is/was + foco + that/who + resto | Wh-cleft: What + cláusula + is/was + foco",
        reading: "What matters most is consistency. It was Daniel who proposed the revised timeline during the briefing.",
        readingEs: "Uat má-ters moust is kon-sís-ten-si. It uós Dá-niel ju pro-póuzd de ri-váizd táim-lain diú-ring de brí-fing.",
        readingTr: "Lo que más importa es la constancia. Fue Daniel quien propuso el cronograma revisado durante la sesión informativa.",
        tip: "Usa 'cleft sentences' para enfocar un argumento en Writing Part 1/2 o Speaking Part 3 sin repetir adjetivos.",
        vocab: [,
          ["consistency","kon-sís-ten-si","constancia"],
          ["emphasis","ém-fa-sis","énfasis"],
          ["takeaway","téi-k-a-uei","conclusión clave"],
          ["pivotal","pí-vo-tal","clave / fundamental"],
          ["solely","sóul-li","únicamente"],
          ["briefing","brí-fing","sesión informativa"],
          ["adoption","a-dóp-shon","adopción"],
          ["clarity","klá-ri-ti","claridad"],
          ["funding","fán-ding","financiamiento"],
          ["coherence","kou-jí-rens","coherencia"]
        ],
          ["emphasis","ém-fa-sis","énfasis"],
          ["takeaway","téi-k-a-uei","conclusión clave"]
        ],
        sceneLines: [
          { sp:"mia", en:"What surprised me most was the speed of adoption.", es:"Uat ser-práizd mi moust uós de spid of a-dóp-shon.", tr:"Lo que más me sorprendió fue la rapidez de adopción." },
          { sp:"oliver", en:"It was the clarity of the examples that won people over.", es:"It uós de klá-ri-ti of di ig-zám-pols dat uon pí-pol óu-ver.", tr:"Fue la claridad de los ejemplos lo que convenció a la gente." },
          { sp:"mia", en:"All I am asking for is a concise summary.", es:"Ol ai am ás-king for is a kon-sáis sá-ma-ri.", tr:"Todo lo que pido es un resumen conciso." },
          { sp:"oliver", en:"The reason why we delayed was budget approval.", es:"De rí-son uái ui di-léid uós bá-yet a-prú-val.", tr:"La razón por la que nos retrasamos fue la aprobación presupuestaria." },
          { sp:"mia", en:"Crystal clear.", es:"Krís-tal klir.", tr:"Clarísimo." }
        ],
        writingPrompt: "Reescribe una idea clave usando una 'it-cleft' y otra con 'What ... is/was ...'.",
        speakingTarget: "What really matters is steady practice every single day.",
        speakingEs: "Uat rí-li má-ters is sté-di prák-tis év-ri sín-gol dei.",
        exam: {
          mcq: [
            { q: "Wh-cleft correcta:", opts: ["What I need are more time.","What I need is more time.","What need I is more time."], ans: 1, exp: "Cláusula nominal con 'What' lleva verbo singular 'is'." },
            { q: "It-cleft enfocando persona:", opts: ["It was Ana who led it.","It was Ana which led it.","Who was Ana led it."], ans: 0, exp: "Persona → 'who' (o 'that')." },
            { q: "Énfasis con 'All':", opts: ["All I want is peace.","All I want are peace.","All want I is peace."], ans: 0, exp: "'All + sujeto + verbo + is + singular'." }
          ],
          openCloze: [
            { text: "___ matters most is coherence, not length.", ans: ["What"], exp: "Wh-cleft inicial." },
            { text: "It was last month ___ the policy changed.", ans: ["that","when"], exp: "It-cleft con foco temporal." }
          ],
          wordForm: [
            { prompt: "She played a ___ role in the reform.", root: "PIVOT", ans: ["pivotal"], exp: "PIVOT → PIVOTAL (clave)." },
            { prompt: "The decision was driven ___ by cost.", root: "SOLE", ans: ["solely"], exp: "SOLE → SOLELY (únicamente)." }
          ],
          kwt: [
            { orig: "The lack of funding caused the delay.", key: "WAS", prefix: "It ", suffix: " caused the delay.", ans: ["was the lack of funding that"], exp: "It-cleft → 'was the lack of funding that'." },
            { orig: "I only care about accuracy.", key: "WHAT", prefix: "", suffix: " is accuracy.", ans: ["What I care about","What I really care about"], exp: "Wh-cleft → 'What I care about' (4 palabras)." }
          ]
        }
      },
      {
        id: "C1-U3",
        title: "U3: Subjuntivo Formal y Cláusulas de Participio",
        scene: "scene-academic",
        topics: "insist/recommend that + subj • Having V3 • Participle clauses",
        formula: "Subjuntivo: that + sujeto + verbo base (be) | Participio: Having + V3 / V-ing + oración",
        reading: "Having reviewed the evidence, the panel recommended that the draft be revised. Facing tight deadlines, they prioritized core tasks.",
        readingEs: "Já-ving ri-viúd di é-vi-dens, de pá-nel re-ko-mén-ded dat de draft bi ri-váizd. Féi-sing tait déd-lains, dei pri-ó-ri-taizd kor tasks.",
        readingTr: "Habiendo revisado la evidencia, el panel recomendó que el borrador fuera revisado. Enfrentando plazos ajustados, priorizaron las tareas centrales.",
        tip: "En cláusulas de participio, el sujeto implícito DEBE coincidir con el sujeto de la oración principal para evitar 'dangling participles'.",
        vocab: [,
          ["panel","pá-nel","panel / comité"],
          ["consensus","kon-sén-sas","consenso"],
          ["ratify","rá-ti-fai","ratificar"],
          ["unanimous","iu-ná-ni-mas","unánime"],
          ["compelling","kom-pé-ling","convincente"],
          ["amend","a-ménd","enmendar"],
          ["audit","ó-dit","auditar"],
          ["imperative","im-pé-ra-tiv","imperativo"],
          ["applicant","á-pli-kant","solicitante"],
          ["urgency","ér-yen-si","urgencia"]
        ],
          ["consensus","kon-sén-sas","consenso"],
          ["ratify","rá-ti-fai","ratificar"]
        ],
        sceneLines: [
          { sp:"oliver", en:"Having audited the accounts, the board insisted that the report be amended.", es:"Já-ving ó-di-ted di a-káunts, de bord in-sís-ted dat de ri-pórt bi a-mén-ded.", tr:"Habiendo auditado las cuentas, la junta insistió en que el informe fuera enmendado." },
          { sp:"mia", en:"It is imperative that every applicant submit proof on time.", es:"It is im-pé-ra-tiv dat év-ri á-pli-kant sab-mít pruf on taim.", tr:"Es imperativo que cada solicitante entregue prueba a tiempo." },
          { sp:"oliver", en:"Given the urgency, a unanimous vote followed.", es:"Guí-ven di ér-yen-si, a iu-ná-ni-mas vóut fó-loud.", tr:"Dada la urgencia, siguió una votación unánime." },
          { sp:"mia", en:"Notice how 'be' stays bare in formal subjunctive.", es:"Nóu-tis jáu bi steis ber in fór-mal sab-yánk-tiv.", tr:"Nota cómo 'be' queda sin conjugar en el subjuntivo formal." },
          { sp:"oliver", en:"Classic C1 accuracy.", es:"Klá-sik si-uan á-kiu-ra-si.", tr:"Precisión clásica de C1." }
        ],
        writingPrompt: "Escribe una recomendación formal usando subjuntivo ('that ... be/submit') y una cláusula de participio.",
        speakingTarget: "Having completed the review, we recommend that the policy be updated.",
        speakingEs: "Já-ving kom-plí-ted de ri-viú, ui re-ko-ménd dat de pó-li-si bi ap-déi-ted.",
        exam: {
          mcq: [
            { q: "Subjuntivo formal:", opts: ["They demanded that he is present.","They demanded that he be present.","They demanded that he was present."], ans: 1, exp: "Subjuntivo formal C1 → verbo base 'be'." },
            { q: "Participio perfecto:", opts: ["Having finish the task, she left.","Having finished the task, she left.","Finished having the task, she left."], ans: 1, exp: "'Having + V3' indica acción previa completada." },
            { q: "Evitar participio colgante:", opts: ["Walking home, the rain started.","Walking home, I got caught in the rain.","Walked home, the rain began."], ans: 1, exp: "El sujeto 'I' es quien camina y se moja." }
          ],
          openCloze: [
            { text: "___ analysed the results, the team published the paper.", ans: ["Having"], exp: "Cláusula de participio perfecto." },
            { text: "It is essential that she ___ informed immediately.", ans: ["be"], exp: "Subjuntivo pasivo formal." }
          ],
          wordForm: [
            { prompt: "The decision was ___.", root: "UNANIMITY", ans: ["unanimous"], exp: "UNANIMITY → UNANIMOUS." },
            { prompt: "They presented a ___ case.", root: "COMPEL", ans: ["compelling"], exp: "COMPEL → COMPELLING (convincente)." }
          ],
          kwt: [
            { orig: "After she had read the contract, she signed it.", key: "HAVING", prefix: "", suffix: ", she signed it.", ans: ["Having read the contract"], exp: "Participio perfecto → 'Having read the contract' (4 palabras)." },
            { orig: "The manager said everyone must attend.", key: "THAT", prefix: "The manager insisted ", suffix: " attend.", ans: ["that everyone"], exp: "Subjuntivo formal → 'that everyone' (2 palabras)." }
          ]
        }
      },
      {
        id: "C1-U4",
        title: "U4: Phrasal Verbs de 3 Palabras y Collocations Académicas",
        scene: "scene-travel",
        topics: "put up with, come up with, cut down on, live up to • collocations C1",
        formula: "3-part phrasal verbs (inseparables) + colocaciones naturales (draw a conclusion, pose a threat)",
        reading: "We cannot put up with recurring outages, so we must come up with a resilient plan that lives up to expectations.",
        readingEs: "Ui ka-nót put ap uiz ri-ké-ring áu-ta-yes, so ui mast kam ap uiz a ri-zí-lient plan dat livs ap tu eks-pek-téi-shons.",
        readingTr: "No podemos tolerar interrupciones recurrentes, así que debemos idear un plan resiliente que esté a la altura de las expectativas.",
        tip: "En C1, combinar verbos precisos con colocaciones habituales ('draw a conclusion', 'raise awareness') sube mucho tu puntuación.",
        vocab: [,
          ["put up with","put ap uiz","tolerar"],
          ["bottleneck","bó-tol-nek","cuello de botella"],
          ["benchmark","bénch-mark","referente"],
          ["stringent","strín-yent","estricto / riguroso"],
          ["resilient","ri-zí-lient","resiliente"],
          ["outage","áu-tich","interrupción"],
          ["protocol","próu-to-kol","protocolo"],
          ["workaround","uérk-a-raund","solución alternativa"],
          ["awareness","a-uér-nes","conciencia"],
          ["conclusion","kon-klú-zhon","conclusión"]
        ],
          ["bottleneck","bó-tol-nek","cuello de botella"],
          ["benchmark","bénch-mark","referente"]
        ],
        sceneLines: [
          { sp:"mia", en:"The new protocol poses a real challenge, yet we can come up with a fix.", es:"De niu próu-to-kol póu-ses a rial chá-lench, yet ui kan kam ap uiz a fiks.", tr:"El nuevo protocolo representa un reto real, pero podemos idear una solución." },
          { sp:"oliver", en:"Agreed. We also need to cut down on unnecessary revisions.", es:"A-gríd. Ui ól-sou nid tu kat daun on an-né-se-sa-ri ri-ví-zhons.", tr:"De acuerdo. También debemos reducir revisiones innecesarias." },
          { sp:"mia", en:"Does the draft live up to the brief?", es:"Das de draft liv ap tu de brif?", tr:"¿El borrador está a la altura del brief?" },
          { sp:"oliver", en:"It does; we can draw a firm conclusion from it.", es:"It das; ui kan dró a ferm kon-klú-zhon from it.", tr:"Sí; podemos sacar una conclusión firme a partir de él." },
          { sp:"mia", en:"B1 to C1 journey complete!", es:"Bi-uan tu si-uan yér-ni kom-plít!", tr:"¡Recorrido de B1 a C1 completado!" }
        ],
        writingPrompt: "Redacta una conclusión formal usando 1 phrasal verb de 3 palabras y 1 collocation académica.",
        speakingTarget: "We must come up with solutions that live up to high standards.",
        speakingEs: "Ui mast kam ap uiz so-lú-shons dat liv ap tu jai stán-dards.",
        exam: {
          mcq: [
            { q: "Colocación correcta:", opts: ["make a threat","pose a threat","do a threat"], ans: 1, exp: "Colocación C1: 'pose a threat'." },
            { q: "Significado de 'live up to expectations':", opts: ["Superar o cumplir lo esperado","Ignorar expectativas","Cancelar un plan"], ans: 0, exp: "'live up to' = estar a la altura de." },
            { q: "Completa: 'The campaign aimed to ___ awareness.'", opts: ["raise","lift","grow"], ans: 0, exp: "Colocación estándar: 'raise awareness'." }
          ],
          openCloze: [
            { text: "We should cut ___ on single-use plastics.", ans: ["down"], exp: "Phrasal verb 'cut down on'." },
            { text: "It is premature to ___ a final conclusion.", ans: ["draw"], exp: "Colocación 'draw a conclusion'." }
          ],
          wordForm: [
            { prompt: "Regulations became more ___.", root: "STRINGENCY", ans: ["stringent"], exp: "Adjetivo C1: stringent." },
            { prompt: "Infrastructure must remain ___.", root: "RESILIENCE", ans: ["resilient"], exp: "Adjetivo C1: resilient." }
          ],
          kwt: [
            { orig: "They invented an ingenious workaround.", key: "CAME", prefix: "They ", suffix: " ingenious workaround.", ans: ["came up with an"], exp: "Phrasal verb → 'came up with an' (4 palabras)." },
            { orig: "I refuse to tolerate rude behaviour any longer.", key: "PUT", prefix: "I refuse to ", suffix: " rude behaviour.", ans: ["put up with"], exp: "Phrasal verb de 3 palabras → 'put up with' (3 palabras)." }
          ]
        }
      }
    ]
  }
];

const VERBS = [
  ["be","was/were","been","Irreg","bi / uós-uér / bin","Cambia en presente (am/is/are)"],
  ["have","had","had","Irreg","jav / jad / jad","Grupo -d"],
  ["do","did","done","Irreg","du / did / dan","Auxiliar base"],
  ["say","said","said","Irreg","sei / sed / sed","Vocal corta en pasado"],
  ["go","went","gone","Irreg","gou / uént / gon","Cambio total"],
  ["get","got","got/gotten","Irreg","guet / got / gó-ten","Grupo o-o"],
  ["make","made","made","Irreg","meik / meid / meid","k → d"],
  ["know","knew","known","Irreg","nou / niú / noun","Grupo -ew / -own"],
  ["think","thought","thought","Irreg","zink / zot / zot","Grupo -ought"],
  ["take","took","taken","Irreg","teik / tuk / téi-ken","Grupo -ook / -aken"],
  ["see","saw","seen","Irreg","si / so / sin","Participio -en"],
  ["come","came","come","Irreg","kam / keim / kam","A-B-A"],
  ["find","found","found","Irreg","faind / fáund / fáund","-ind → -ound"],
  ["give","gave","given","Irreg","guiv / gueiv / guí-ven","Participio -en"],
  ["tell","told","told","Irreg","tel / tould / tould","-ell → -old"],
  ["leave","left","left","Irreg","liv / left / left","Vocal corta + t"],
  ["feel","felt","felt","Irreg","fil / felt / felt","Vocal corta + t"],
  ["bring","brought","brought","Irreg","bring / brot / brot","Grupo -ought"],
  ["begin","began","begun","Irreg","bi-guín / bi-gán / bi-gán","Patrón i-a-u"],
  ["keep","kept","kept","Irreg","kip / kept / kept","Vocal corta + t"],
  ["write","wrote","written","Irreg","rait / rout / rí-ten","Grupo -ote / -itten"],
  ["stand","stood","stood","Irreg","stand / stud / stud","-and → -ood"],
  ["hear","heard","heard","Irreg","jir / jerd / jerd","Solo añade -d, cambia sonido"],
  ["meet","met","met","Irreg","mit / met / met","ee → e"],
  ["run","ran","run","Irreg","ran / ran / ran","A-B-A"],
  ["pay","paid","paid","Irreg","pei / peid / peid","-ay → -aid"],
  ["speak","spoke","spoken","Irreg","spik / spouk / spóu-ken","-eak → -oke/-oken"],
  ["buy","bought","bought","Irreg","bai / bot / bot","Grupo -ought"],
  ["understand","understood","understood","Irreg","an-der-stánd / -stúd","Igual que stand"],
  ["teach","taught","taught","Irreg","tich / tot / tot","Grupo -aught"],
  ["catch","caught","caught","Irreg","kach / kot / kot","Grupo -aught"],
  ["choose","chose","chosen","Irreg","chus / chous / chóu-zen","-oose → -ose/-osen"],
  ["break","broke","broken","Irreg","breik / brouk / bróu-ken","-eak → -oke/-oken"],
  ["forget","forgot","forgotten","Irreg","for-guét / -got / -gó-ten","Igual que get"],
  ["build","built","built","Irreg","bild / bilt / bilt","-d → -t"],
  ["send","sent","sent","Irreg","send / sent / sent","-d → -t"],
  ["spend","spent","spent","Irreg","spend / spent / spent","-d → -t"],
  ["lose","lost","lost","Irreg","lus / lost / lost","Pierde e, gana t"],
  ["read","read","read","Irreg","rid / red / red","Misma grafía, sonido cambia"],
  ["eat","ate","eaten","Irreg","it / eit / í-ten","Participio -en"],
  ["work","worked","worked","Reg","uérk / uérkt","Terminación -ed = /t/"],
  ["ask","asked","asked","Reg","ask / askt","Terminación -ed = /t/"],
  ["watch","watched","watched","Reg","uoch / uócht","Terminación -ed = /t/"],
  ["finish","finished","finished","Reg","fí-nish / fí-nisht","Terminación -ed = /t/"],
  ["live","lived","lived","Reg","liv / livd","Terminación -ed = /d/"],
  ["play","played","played","Reg","plei / pleid","Terminación -ed = /d/"],
  ["call","called","called","Reg","kol / kold","Terminación -ed = /d/"],
  ["improve","improved","improved","Reg","im-prúv / im-prúvd","Terminación -ed = /d/"],
  ["need","needed","needed","Reg","nid / ní-ded","Terminación -ed = /id/ (tras d)"],
  ["start","started","started","Reg","start / stár-ted","Terminación -ed = /id/ (tras t)"]
];

const BADGES_DEF = [
  { id: "first_step", icon: "🌱", name: "Primer Paso", desc: "Completa tu primera unidad B1–C1.", check: s => s.completedUnits.some(id => /^(B1|B2|C1)-/.test(id)) },
  { id: "eagle_ear", icon: "🦅", name: "Oído de Águila", desc: "Saca 100% en un dictado.", check: s => s.perfectDictations >= 1 },
  { id: "streak_3", icon: "🔥", name: "Racha de 3 días", desc: "Estudia 3 días seguidos.", check: s => s.streak >= 3 },
  { id: "scene_polyglot", icon: "🎬", name: "Políglota en Escena", desc: "Reproduce 3 videodiálogos.", check: s => s.scenesPlayed >= 3 },
  { id: "b1_ready", icon: "📘", name: "Base B1 Sólida", desc: "Completa las 4 unidades de B1.", check: s => ["B1-U1","B1-U2","B1-U3","B1-U4"].every(id => s.completedUnits.includes(id)) },
  { id: "b2_master", icon: "👑", name: "Maestro B2 First", desc: "Completa las 4 unidades de B2.", check: s => ["B2-U1","B2-U2","B2-U3","B2-U4"].every(id => s.completedUnits.includes(id)) },
  { id: "c1_legend", icon: "🏆", name: "Leyenda C1 Advanced", desc: "Completa las 4 unidades de C1.", check: s => ["C1-U1","C1-U2","C1-U3","C1-U4"].every(id => s.completedUnits.includes(id)) }
];
