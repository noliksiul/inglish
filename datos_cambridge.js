const LEVELS = [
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
        vocab: [
          ["already","ol-ré-di","ya (afirmativo)"],
          ["yet","yet","aún / todavía (neg./preg.)"],
          ["since","sins","desde"],
          ["lately","léit-li","últimamente"],
          ["achieve","a-chív","lograr"],
          ["attend","a-ténd","asistir a"],
          ["deadline","déd-lain","fecha límite"],
          ["improve","im-prúv","mejorar"]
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
        vocab: [
          ["unless","an-lés","a menos que"],
          ["likely","láik-li","probable"],
          ["afford","a-fórd","permitirse (económico)"],
          ["risk","risk","riesgo / arriesgar"],
          ["option","óp-shon","opción"],
          ["rely","ri-lái","depender / confiar"],
          ["outcome","áut-kam","resultado"],
          ["manage","má-nich","lograr / gestionar"]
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
        vocab: [
          ["announce","a-náuns","anunciar"],
          ["deliver","di-lí-ver","entregar"],
          ["mention","mén-shon","mencionar"],
          ["inform","in-fórm","informar"],
          ["publish","pá-blish","publicar"],
          ["repair","ri-pér","reparar"],
          ["claim","kleim","afirmar / sostener"],
          ["notify","nóu-ti-fai","notificar"]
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
        vocab: [
          ["mandatory","mán-da-to-ri","obligatorio"],
          ["optional","óp-sho-nal","opcional"],
          ["prohibit","pro-jí-bit","prohibir"],
          ["permit","per-mít","permitir"],
          ["advice","ad-váis","consejo (incontable)"],
          ["compulsory","kom-pál-so-ri","compulsorio"],
          ["exempt","ig-zémpt","exento"],
          ["guideline","gáid-lain","directriz"]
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
        vocab: [
          ["regret","ri-grét","lamentar / arrepentirse"],
          ["hindsight","jáind-sait","retrospectiva"],
          ["overlook","ou-ver-lúk","pasar por alto"],
          ["consequence","kón-si-kuens","consecuencia"],
          ["otherwise","á-der-uais","de lo contrario"],
          ["prepare","pri-pér","preparar"],
          ["opportunity","o-por-tiú-ni-ti","oportunidad"],
          ["trigger","trí-guer","desencadenar"]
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
        vocab: [
          ["deduction","di-dák-shon","deducción"],
          ["misplace","mis-pléis","extraviar"],
          ["unlikely","an-láik-li","poco probable"],
          ["evidence","é-vi-dens","evidencia"],
          ["presumably","pri-zú-ma-bli","presumiblemente"],
          ["overhear","ou-ver-yír","oír por casualidad"],
          ["delay","di-léi","retraso"],
          ["clue","klu","pista"]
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
        vocab: [
          ["attempt","a-témpt","intentar / intento"],
          ["remind","ri-máind","recordar a alguien"],
          ["avoid","a-vóid","evitar"],
          ["postpone","poust-póun","posponer"],
          ["regret","ri-grét","lamentar"],
          ["worth","uerz","que vale la pena"],
          ["keen","kin","entusiasta / con ganas"],
          ["resent","ri-sént","resentirse por"]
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
        vocab: [
          ["whereas","uér-as","mientras que"],
          ["nevertheless","né-ver-de-les","sin embargo"],
          ["reliable","ri-lái-a-bol","confiable"],
          ["unprecedented","an-pri-sí-den-ted","sin precedentes"],
          ["shortage","shór-tich","escasez"],
          ["broaden","bró-den","ampliar"],
          ["misleading","mis-lí-ding","engañoso"],
          ["drawback","dró-bak","inconveniente"]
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
        vocab: [
          ["seldom","sél-dom","pocas veces"],
          ["hardly","járd-li","apenas / casi no"],
          ["assumption","a-sámp-shon","suposición"],
          ["scrutiny","skrú-ti-ni","escrutinio"],
          ["warrant","uó-rant","justificar"],
          ["underpin","an-der-pín","respaldar"],
          ["stark","stark","marcado / tajante"],
          ["devoid","di-vóid","carente de"]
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
        vocab: [
          ["consistency","kon-sís-ten-si","constancia"],
          ["briefing","brí-fing","sesión informativa"],
          ["pivotal","pí-vo-tal","fundamental / clave"],
          ["catalyst","ká-ta-list","catalizador"],
          ["overarching","ou-ver-ár-ching","general / abarcador"],
          ["highlight","jái-lait","destacar"],
          ["solely","sóu-li","únicamente"],
          ["impetus","ím-pe-tas","impulso"]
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
        vocab: [
          ["panel","pá-nel","panel / comité"],
          ["mandate","mán-deit","exigir / mandato"],
          ["stipulate","stí-piu-leit","estipular"],
          ["prioritise","prai-ó-ri-taiz","priorizar"],
          ["having","já-ving","habiendo"],
          ["compelling","kom-pé-ling","convincente"],
          ["unanimous","iu-ná-ni-mas","unánime"],
          ["amend","a-ménd","enmendar"]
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
        vocab: [
          ["put up with","put ap uiz","tolerar"],
          ["come up with","kam ap uiz","idear / proponer"],
          ["cut down on","kat daun on","reducir"],
          ["live up to","liv ap tu","estar a la altura de"],
          ["pose a threat","póus a zret","representar una amenaza"],
          ["draw a conclusion","dró a kon-klú-zhon","sacar una conclusión"],
          ["raise awareness","réis a-uér-nes","generar conciencia"],
          ["stringent","strín-yent","estricto / riguroso"]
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
  },
  {
    id: "A1",
    name: "A1 Base",
    core: false,
    units: [
      {
        id: "A1-U1",
        title: "U1: Presente Simple y Rutinas",
        scene: "scene-cafe",
        topics: "to be • rutinas • -s en 3ra persona",
        formula: "I/You/We/They + V | He/She/It + V-s",
        reading: "I drink coffee in the morning, and Mia works from home.",
        readingEs: "Ai drink kó-fi in de mór-ning, and Mí-a uérks from jóum.",
        readingTr: "Tomo café por la mañana y Mia trabaja desde casa.",
        tip: "Recuerda la '-s' en tercera persona singular del presente simple.",
        vocab: [
          ["routine","ru-tín","rutina"],
          ["usually","iú-shua-li","usualmente"],
          ["early","ér-li","temprano"],
          ["schedule","ské-diul","horario"],
          ["habit","já-bit","hábito"],
          ["commute","ko-miút","trasladarse"]
        ],
        sceneLines: [
          { sp:"oliver", en:"What time do you start work?", es:"Uat taim du iu start uérk?", tr:"¿A qué hora empiezas a trabajar?" },
          { sp:"mia", en:"I usually start at nine.", es:"Ai iú-shua-li start at náin.", tr:"Normalmente empiezo a las nueve." }
        ],
        writingPrompt: "Escribe 2 oraciones sobre tu rutina diaria.",
        speakingTarget: "I usually drink coffee at eight.",
        speakingEs: "Ai iú-shua-li drink kó-fi at éit.",
        exam: {
          mcq: [
            { q: "Completa: 'He ___ tea every day.'", opts: ["drink","drinks","drinking"], ans: 1, exp: "3ra persona singular lleva -s." }
          ],
          openCloze: [
            { text: "They ___ in Madrid.", ans: ["live"], exp: "Presente simple plural." }
          ],
          wordForm: [
            { prompt: "She has a strict ___.", root: "HABITUAL", ans: ["habit"], exp: "Sustantivo: habit." }
          ],
          kwt: [
            { orig: "Every morning I read the news.", key: "USUALLY", prefix: "I ", suffix: " the news.", ans: ["usually read"], exp: "Adverbio de frecuencia antes del verbo." }
          ]
        }
      }
    ]
  },
  {
    id: "A2",
    name: "A2 Base",
    core: false,
    units: [
      {
        id: "A2-U1",
        title: "U1: Pasado Simple y Planes",
        scene: "scene-travel",
        topics: "past simple • going to • conectores básicos",
        formula: "Past: V2 / didn't + V | Plan: am/is/are going to + V",
        reading: "Yesterday we visited the museum, and tomorrow we are going to travel.",
        readingEs: "Yes-ter-déi ui ví-si-ted de miu-zí-am, and tu-mó-rou ui ar góu-ing tu trá-vel.",
        readingTr: "Ayer visitamos el museo y mañana vamos a viajar.",
        tip: "Usa 'going to' para planes decididos.",
        vocab: [
          ["journey","yér-ni","viaje"],
          ["ticket","tí-ket","boleto"],
          ["arrive","a-ráiv","llegar"],
          ["pack","pak","empacar"],
          ["stay","stei","quedarse"],
          ["return","ri-térn","regresar"]
        ],
        sceneLines: [
          { sp:"mia", en:"Did you pack your bag?", es:"Did iu pak yor bag?", tr:"¿Empacaste tu maleta?" },
          { sp:"oliver", en:"Yes, we are going to leave at seven.", es:"Yes, ui ar góu-ing tu liv at sé-ven.", tr:"Sí, vamos a salir a las siete." }
        ],
        writingPrompt: "Escribe qué hiciste ayer y qué vas a hacer mañana.",
        speakingTarget: "We are going to arrive on time.",
        speakingEs: "Ui ar góu-ing tu a-ráiv on taim.",
        exam: {
          mcq: [
            { q: "Completa: 'We ___ to the park yesterday.'", opts: ["go","went","going"], ans: 1, exp: "Pasado de go es went." }
          ],
          openCloze: [
            { text: "She is ___ to call later.", ans: ["going"], exp: "Estructura going to." }
          ],
          wordForm: [
            { prompt: "Our ___ took two hours.", root: "JOURNEYS", ans: ["journey"], exp: "Sustantivo singular." }
          ],
          kwt: [
            { orig: "We plan to visit Rome.", key: "GOING", prefix: "We are ", suffix: " Rome.", ans: ["going to visit"], exp: "Plan futuro con going to." }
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
