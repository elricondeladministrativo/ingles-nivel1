// Temario de Nivel 1 (A1+). Explicaciones y ejercicios escritos para esta app
// a partir de la lista de temas del curso (no son copia de los libros).
// Cada pregunta: q (enunciado), o (opciones), k (índice correcto), e (explicación opcional).
window.TEMAS = [
{
  id: "be", titulo: "Verb be", bloque: "Gramática", ref: "Booklet U1–2 · SB 1A, 1B, 2A",
  regla: [
    "I **am** ('m) · you/we/they **are** ('re) · he/she/it **is** ('s).",
    "Negativo: I'm not · you aren't · he isn't.",
    "Pregunta: **Are** you from Spain? — Yes, I am. / No, I'm not.",
    "En las respuestas cortas afirmativas no se contrae: *Yes, she is* (no *Yes, she's*)."
  ],
  q: [
    { q: "My sister ____ a teacher.", o: ["am", "is", "are"], k: 1 },
    { q: "We ____ from Argentina.", o: ["is", "am", "are"], k: 2 },
    { q: "____ they on holiday?", o: ["Is", "Are", "Am"], k: 1 },
    { q: "Is he Italian? — No, he ____.", o: ["isn't", "aren't", "not"], k: 0 },
    { q: "Are you a student? — Yes, ____.", o: ["I'm", "I am", "I is"], k: 1, e: "En la respuesta corta afirmativa no se contrae." },
    { q: "I ____ not tired.", o: ["are", "is", "am"], k: 2 },
    { q: "Where ____ your parents from?", o: ["is", "are", "am"], k: 1 },
    { q: "It ____ cold today.", o: ["'s", "'re", "'m"], k: 0 }
  ]
},
{
  id: "wh", titulo: "Wh- questions", bloque: "Gramática", ref: "Booklet U2–3 · SB 2B",
  regla: [
    "**What** = qué/cuál · **Where** = dónde · **Who** = quién · **When** = cuándo · **Why** = por qué · **Whose** = de quién.",
    "**How** old? (edad) · How much? (precio) · How many? (cantidad) · How often? (frecuencia) · How long? (duración) · How do you spell…? (deletrear).",
    "**What time** = a qué hora."
  ],
  q: [
    { q: "____ old are you? — I'm 25.", o: ["What", "How", "Who"], k: 1 },
    { q: "____ is your best friend? — Laura.", o: ["Who", "What", "Where"], k: 0 },
    { q: "____ do you go to the gym? — Twice a week.", o: ["How much", "How often", "How long"], k: 1 },
    { q: "____ is the coffee? — £2.50.", o: ["How many", "How much", "What time"], k: 1 },
    { q: "____ does the class start? — At 6 o'clock.", o: ["What time", "Where", "Whose"], k: 0 },
    { q: "____ bag is this? — It's Tom's.", o: ["Who", "Whose", "What"], k: 1 },
    { q: "____ do you spell your surname?", o: ["What", "How", "Why"], k: 1 },
    { q: "____ does it take you to get to work? — Half an hour.", o: ["How often", "How long", "How much"], k: 1 }
  ]
},
{
  id: "plurals", titulo: "Plurals · a / an", bloque: "Gramática", ref: "Booklet U3 · SB 3A",
  regla: [
    "**a** antes de sonido consonante (a book, a university) · **an** antes de sonido vocal (an apple, an hour).",
    "Plural: +s (keys) · -s/-sh/-ch/-x → +es (watches, boxes) · consonante + y → -ies (dictionaries).",
    "Irregulares: man → men, woman → women, child → children, person → people."
  ],
  q: [
    { q: "It's ____ umbrella.", o: ["a", "an"], k: 1 },
    { q: "She's ____ university student.", o: ["a", "an"], k: 0, e: "university empieza con sonido /j/." },
    { q: "Plural of *watch*:", o: ["watchs", "watches", "watchies"], k: 1 },
    { q: "Plural of *dictionary*:", o: ["dictionarys", "dictionaries", "dictionaryes"], k: 1 },
    { q: "Plural of *child*:", o: ["childs", "childrens", "children"], k: 2 },
    { q: "There are three ____ in the office.", o: ["woman", "women", "womans"], k: 1 },
    { q: "I need ____ hour to do it.", o: ["a", "an"], k: 1 }
  ]
},
{
  id: "this", titulo: "this / that / these / those", bloque: "Gramática", ref: "Booklet U3 · SB 3B",
  regla: [
    "Cerca: **this** (singular), **these** (plural).",
    "Lejos: **that** (singular), **those** (plural)."
  ],
  q: [
    { q: "(cerca, una cosa) ____ is my phone.", o: ["This", "These", "Those"], k: 0 },
    { q: "(lejos, varias) Are ____ your keys over there?", o: ["this", "these", "those"], k: 2 },
    { q: "(cerca, varias) ____ shoes are new.", o: ["This", "These", "That"], k: 1 },
    { q: "(lejos, una) Look at ____ car!", o: ["that", "those", "these"], k: 0 },
    { q: "____ chocolates are from Switzerland. (in my hand)", o: ["Those", "These", "That"], k: 1 }
  ]
},
{
  id: "poss", titulo: "Possessives", bloque: "Gramática", ref: "Booklet U4 · SB 4A",
  regla: [
    "I → **my** · you → **your** · he → **his** · she → **her** · it → **its** · we → **our** · they → **their**.",
    "Posesivo de personas: **'s** (Anna's car) · plural regular: **s'** (my parents' house).",
    "**Whose** is it? — It's Nico's."
  ],
  q: [
    { q: "This is Mark and that's ____ wife.", o: ["her", "his", "their"], k: 1 },
    { q: "We love ____ new flat.", o: ["our", "us", "we"], k: 0 },
    { q: "The dog is eating ____ food.", o: ["it's", "its", "his"], k: 1, e: "it's = it is; its = posesivo." },
    { q: "Where are the children? ____ coats are here.", o: ["There", "They're", "Their"], k: 2 },
    { q: "This is ____ bike.", o: ["Paul's", "Pauls", "of Paul"], k: 0 },
    { q: "Sue is ____ sister.", o: ["Ana", "Ana's", "Anas'"], k: 1 }
  ]
},
{
  id: "adj", titulo: "Adjectives", bloque: "Gramática", ref: "Booklet U4 · SB 4B",
  regla: [
    "El adjetivo va **antes** del sustantivo: *a fast car* (no *a car fast*).",
    "No lleva plural: *expensive shoes* (no *expensives*).",
    "Con be: *The car is fast.* Opuestos útiles: big/small, cheap/expensive, old/new (cosas), old/young (personas), easy/difficult, long/short, fast/slow, good/bad, clean/dirty, beautiful/ugly."
  ],
  q: [
    { q: "She has a ____.", o: ["car red", "red car", "reds car"], k: 1 },
    { q: "They're ____ shoes.", o: ["expensives", "expensive", "an expensive"], k: 1 },
    { q: "Opposite of *cheap*:", o: ["expensive", "easy", "clean"], k: 0 },
    { q: "Opposite of *young*:", o: ["new", "old", "short"], k: 1 },
    { q: "My grandfather is ____ man.", o: ["a old", "an old", "old a"], k: 1 },
    { q: "Opposite of *difficult*:", o: ["easy", "slow", "small"], k: 0 }
  ]
},
{
  id: "ps", titulo: "Present simple", bloque: "Gramática", ref: "Booklet U5–7 · SB 5A, 5B, 6A",
  regla: [
    "Rutinas y verdades generales: *I work in a bank.*",
    "he/she/it: +s (works) · -s/-sh/-ch/-x/-o → +es (watches, goes, does) · consonante + y → -ies (studies) · have → **has**.",
    "Negativo: **don't / doesn't** + verbo base (*She doesn't work* — nunca *doesn't works*).",
    "Pregunta: **Do / Does** + sujeto + verbo base? — Yes, she does. / No, she doesn't."
  ],
  q: [
    { q: "My brother ____ in a hospital.", o: ["work", "works", "working"], k: 1 },
    { q: "She ____ TV in the evening.", o: ["watchs", "watches", "watch"], k: 1 },
    { q: "He ____ English at university.", o: ["studys", "studies", "study"], k: 1 },
    { q: "Paula ____ two children.", o: ["have", "haves", "has"], k: 2 },
    { q: "I ____ like coffee.", o: ["doesn't", "don't", "not"], k: 1 },
    { q: "Tom ____ eat meat.", o: ["don't", "doesn't", "isn't"], k: 1 },
    { q: "She doesn't ____ in London.", o: ["lives", "live", "living"], k: 1 },
    { q: "____ your parents live near here?", o: ["Do", "Does", "Are"], k: 0 },
    { q: "Does he speak French? — Yes, he ____.", o: ["do", "does", "is"], k: 1 },
    { q: "What time ____ the film start?", o: ["do", "does", "is"], k: 1 }
  ]
},
{
  id: "freq", titulo: "Adverbs of frequency", bloque: "Gramática", ref: "Booklet U6 · SB 6B",
  regla: [
    "always (100%) · usually · often · sometimes · never (0%).",
    "Van **antes** del verbo: *I usually get up at 7.* — pero **después** de be: *She is never late.*",
    "Con never el verbo va en afirmativo: *I never eat meat* (no *I never don't eat*)."
  ],
  q: [
    { q: "Ordená: (always / I / breakfast / have)", o: ["I have always breakfast.", "I always have breakfast.", "Always I have breakfast."], k: 1 },
    { q: "Ordená: (late / is / never / he)", o: ["He never is late.", "He is never late.", "Never he is late."], k: 1 },
    { q: "✓✓✓✓✗ = ____", o: ["always", "usually", "never"], k: 1 },
    { q: "✗✗✗✗✗ = ____", o: ["sometimes", "never", "often"], k: 1 },
    { q: "She ____ goes to the gym. (✓✓✗✗✗)", o: ["sometimes", "always", "never"], k: 0 },
    { q: "Correct sentence:", o: ["I never don't drink coffee.", "I don't never drink coffee.", "I never drink coffee."], k: 2 }
  ]
},
{
  id: "order", titulo: "Word order in questions", bloque: "Gramática", ref: "Booklet U7 · SB 7A",
  regla: [
    "Con be: (Wh-) + **be** + sujeto: *Where are you from?*",
    "Con otros verbos: (Wh-) + **do/does** + sujeto + verbo: *What time do you finish work?*",
    "Esquema ASI: Auxiliar · Sujeto · Infinitivo."
  ],
  q: [
    { q: "(you / where / work / do)", o: ["Where you do work?", "Where do you work?", "Where work you?"], k: 1 },
    { q: "(is / teacher / your / who)", o: ["Who is your teacher?", "Who your teacher is?", "Your teacher is who?"], k: 0 },
    { q: "(she / does / what / do)", o: ["What does she do?", "What she does do?", "What do she does?"], k: 0 },
    { q: "(you / do / like / music / what)", o: ["What music do you like?", "What do you like music?", "What music you like?"], k: 0 },
    { q: "(late / are / you)", o: ["You are late?", "Are you late?", "Do you are late?"], k: 1 }
  ]
},
{
  id: "imp", titulo: "Imperatives · object pronouns", bloque: "Gramática", ref: "Booklet U7 · SB 7B",
  regla: [
    "Imperativo = verbo base: *Open the window.* Negativo: **Don't** + verbo: *Don't talk.* Sugerencia: **Let's** + verbo: *Let's go!*",
    "Pronombres objeto (después del verbo o preposición): me, you, **him**, **her**, it, **us**, **them**.",
    "Sujeto antes del verbo (*She loves him*), objeto después (*He loves her*)."
  ],
  q: [
    { q: "I love cats. Do you like ____?", o: ["they", "them", "their"], k: 1 },
    { q: "Where's Anna? I want to talk to ____.", o: ["she", "her", "hers"], k: 1 },
    { q: "Call ____ tomorrow! (a mí)", o: ["I", "my", "me"], k: 2 },
    { q: "____ touch that! It's hot.", o: ["No", "Don't", "Not"], k: 1 },
    { q: "I'm bored. ____ go to the cinema.", o: ["Let's", "Lets", "Let"], k: 0 },
    { q: "Paul is a good friend. I see ____ every weekend.", o: ["he", "him", "his"], k: 1 },
    { q: "Can you help ____? (a nosotros)", o: ["we", "our", "us"], k: 2 }
  ]
},
{
  id: "prep-time", titulo: "Prepositions of time (in / on / at)", bloque: "Gramática", ref: "Booklet U7 p.63–64 · SB 7A",
  regla: [
    "**IN**: meses (in July), años (in 2026), estaciones (in winter), partes del día (in the morning/afternoon/evening).",
    "**ON**: días (on Monday), fechas (on 1st April), día + parte (on Wednesday morning).",
    "**AT**: horas (at 5 o'clock), at night, at noon, at midnight, at Christmas, at the weekend."
  ],
  q: [
    { q: "My birthday is ____ May.", o: ["in", "on", "at"], k: 0 },
    { q: "The class starts ____ 7.30.", o: ["in", "on", "at"], k: 2 },
    { q: "I play tennis ____ Saturdays.", o: ["in", "on", "at"], k: 1 },
    { q: "We go skiing ____ winter.", o: ["in", "on", "at"], k: 0 },
    { q: "I don't work ____ night.", o: ["in", "on", "at"], k: 2 },
    { q: "The party is ____ Friday evening.", o: ["in", "on", "at"], k: 1 },
    { q: "She was born ____ 1998.", o: ["in", "on", "at"], k: 0 },
    { q: "We visit our family ____ Christmas.", o: ["in", "on", "at"], k: 2 }
  ]
},
{
  id: "can", titulo: "can / can't", bloque: "Gramática", ref: "Booklet U8 · SB 8A",
  regla: [
    "Habilidad, permiso o posibilidad: *I can swim. You can't park here. Can I help you?*",
    "Igual para todas las personas y con verbo base: *She can speak* (no *cans* ni *can speaks* ni *can to speak*).",
    "Pregunta: **Can** you…? — Yes, I can. / No, I can't."
  ],
  q: [
    { q: "She ____ play the piano very well.", o: ["can", "cans", "can to"], k: 0 },
    { q: "You ____ smoke here. It's a hospital.", o: ["can", "can't", "must"], k: 1 },
    { q: "____ you help me, please?", o: ["Do", "Can", "Are"], k: 1 },
    { q: "Can he drive? — No, he ____.", o: ["doesn't", "isn't", "can't"], k: 2 },
    { q: "My dad can ____ three languages.", o: ["speak", "speaks", "to speak"], k: 0 }
  ]
},
{
  id: "like-ing", titulo: "like / love / hate + -ing · would like", bloque: "Gramática", ref: "Booklet U8–9 · SB 8B, PE5",
  regla: [
    "Gustos en general: like / love / hate / don't like + **verbo-ing**: *I love travelling.*",
    "-ing: swim → swimming, run → running, make → making, cycle → cycling.",
    "**Would like to** + verbo = querer/desear (más cortés): *Would you like to come?* — *I'd like a coffee.*"
  ],
  q: [
    { q: "I love ____ in the sea.", o: ["swim", "swimming", "swiming"], k: 1 },
    { q: "He doesn't like ____ for the bus.", o: ["waiting", "wait", "waits"], k: 0 },
    { q: "Do you like ____? (cook)", o: ["cooking", "cookking", "cook"], k: 0 },
    { q: "____ you like to come to my party?", o: ["Do", "Would", "Are"], k: 1 },
    { q: "I'd like ____ a sandwich, please.", o: ["have", "to have", "having"], k: 1 },
    { q: "She hates ____ early.", o: ["get up", "getting up", "gets up"], k: 1 }
  ]
},
{
  id: "pc", titulo: "Present continuous vs simple", bloque: "Gramática", ref: "Booklet U9 · SB 9A, 9B",
  regla: [
    "Continuo = ahora / estos días: **am/is/are + -ing**: *She's watching TV now.*",
    "Simple = rutina / siempre: *She watches TV every evening.*",
    "Pistas: now, at the moment, today, Look! → continuo · usually, every day, always, never → simple."
  ],
  q: [
    { q: "Look! It ____.", o: ["rains", "'s raining", "rain"], k: 1 },
    { q: "It usually ____ a lot in London.", o: ["rains", "is raining", "raining"], k: 0 },
    { q: "What ____ you doing? — I'm reading.", o: ["do", "are", "is"], k: 1 },
    { q: "My sister ____ to work by bus every day.", o: ["goes", "is going", "go"], k: 0 },
    { q: "Be quiet! The baby ____.", o: ["sleeps", "is sleeping", "sleep"], k: 1 },
    { q: "This week I ____ at my grandmother's house.", o: ["stay", "am staying", "stays"], k: 1 },
    { q: "What ____ you do? — I'm a nurse.", o: ["are", "do", "does"], k: 1, e: "What do you do? = ¿a qué te dedicás?" }
  ]
},
{
  id: "there", titulo: "there is / there are · some / any", bloque: "Gramática", ref: "Booklet U10 · SB 10A",
  regla: [
    "**There's** a + singular · **There are** (some) + plural.",
    "Negativo: There isn't a… / There aren't any…  Pregunta: Is there a…? / Are there any…?",
    "**some** en afirmativas · **any** en negativas y preguntas (con plurales e incontables)."
  ],
  q: [
    { q: "____ a big park near my house.", o: ["There is", "There are", "It is"], k: 0 },
    { q: "____ two bathrooms in the flat.", o: ["There is", "There are", "They are"], k: 1 },
    { q: "Are there ____ restaurants in the hotel?", o: ["some", "any", "a"], k: 1 },
    { q: "There aren't ____ shops in my street.", o: ["any", "some", "no"], k: 0 },
    { q: "We need ____ milk.", o: ["any", "some", "a"], k: 1 },
    { q: "Is there a gym? — No, ____.", o: ["there isn't", "it isn't", "there aren't"], k: 0 },
    { q: "____ a train at 10.30. — Is it a fast train?", o: ["It's", "There's", "There are"], k: 1 }
  ]
},
{
  id: "was", titulo: "Past of be: was / were", bloque: "Gramática", ref: "Booklet U10 p.89 · SB 10B",
  regla: [
    "I/he/she/it **was** · you/we/they **were**.",
    "Negativo: wasn't / weren't. Pregunta: Were you at home? — Yes, I was.",
    "**There was** + singular · **there were** + plural. Con *yesterday, last night, last week, in 2010*."
  ],
  q: [
    { q: "I ____ at home yesterday.", o: ["was", "were", "am"], k: 0 },
    { q: "They ____ at the party last night.", o: ["was", "were", "are"], k: 1 },
    { q: "____ you in class last Monday?", o: ["Was", "Were", "Did"], k: 1 },
    { q: "Last April there ____ a big competition.", o: ["was", "were", "is"], k: 0 },
    { q: "He ____ very busy yesterday.", o: ["is", "were", "was"], k: 2 },
    { q: "We ____ tired after the trip. (negativo)", o: ["wasn't", "weren't", "didn't"], k: 1 }
  ]
},
{
  id: "going", titulo: "be going to", bloque: "Gramática", ref: "Booklet U12 · SB (7B/7C NEF)",
  regla: [
    "Planes: **am/is/are + going to + verbo**: *I'm going to visit Rome next year.*",
    "Predicciones con evidencia: *Look at the clouds! It's going to rain.*",
    "Negativo: I'm not going to… Pregunta: Are you going to…? — Yes, I am.",
    "Expresiones: tonight, tomorrow, next week/month/year, this weekend."
  ],
  q: [
    { q: "We ____ to Spain next summer.", o: ["are going to travel", "is going to travel", "going to travel"], k: 0 },
    { q: "She ____ a new car next month.", o: ["is going to buy", "are going to buy", "going buy"], k: 0 },
    { q: "Look at the sky! It ____ rain.", o: ["is going to", "goes to", "is going"], k: 0 },
    { q: "____ you going to study tonight? — Yes, I am.", o: ["Do", "Are", "Is"], k: 1 },
    { q: "I'm not ____ go out this evening.", o: ["going to", "go to", "going"], k: 0 },
    { q: "Next month he and his group ____ to Canada.", o: ["is going to travel", "are going to travel", "travels"], k: 1 }
  ]
},
{
  id: "modals", titulo: "must / have to · will (en exámenes)", bloque: "Gramática", ref: "Modelo oficial Parte 3 · I.13",
  regla: [
    "**must** = obligación (+ verbo base): *You must stay in bed.* · **mustn't** = prohibido.",
    "**have to / has to** = obligación externa: *They have to get up early.* · **don't have to** = no es necesario.",
    "**will** = decisión o futuro simple: *I'll call you tomorrow.*"
  ],
  q: [
    { q: "You're ill. You ____ stay in bed.", o: ["must", "mustn't", "can't"], k: 0 },
    { q: "You ____ use your phone in the exam. It's not allowed.", o: ["must", "mustn't", "have to"], k: 1 },
    { q: "She ____ get up at 6 for work.", o: ["have to", "has to", "must to"], k: 1 },
    { q: "Students don't ____ go, but it's a great way to make friends.", o: ["must", "have to", "can"], k: 1 },
    { q: "It's cold. I think I ____ take a coat.", o: ["will", "am", "do"], k: 0 }
  ]
},
{
  id: "links", titulo: "and · but · because · so", bloque: "Gramática", ref: "Use of English (todos los modelos)",
  regla: [
    "**and** suma · **but** contrasta · **because** da la causa · **so** da la consecuencia.",
    "*It's raining, **so** I'm taking an umbrella.* — *I'm taking an umbrella **because** it's raining.*"
  ],
  q: [
    { q: "I like tea ____ I don't like coffee.", o: ["and", "but", "so"], k: 1 },
    { q: "She's tired ____ she works a lot.", o: ["because", "so", "but"], k: 0 },
    { q: "It's late, ____ I'm going home.", o: ["because", "so", "but"], k: 1 },
    { q: "He plays the guitar ____ sings.", o: ["and", "so", "because"], k: 0 },
    { q: "They can't travel to school every day, ____ they study at home.", o: ["because", "but", "so"], k: 2 }
  ]
},
{
  id: "prep-place", titulo: "Places and directions", bloque: "Funciones", ref: "Booklet U10–11 · SB 10A, PE6",
  regla: [
    "Lugar: **in** (dentro), **on** (sobre / en una calle), **under**, **next to**, **between** A **and** B, **opposite / across from**, **on the corner of**.",
    "Direcciones: **go straight on / ahead** · **turn left / right (into)** · **take the first / second turning on the left** · **walk along / go past** · **It's on your left / right.**",
    "Pedir: *Excuse me, is there a bank near here? — How do I get to…?*"
  ],
  q: [
    { q: "The bank is ____ the restaurant and the shop.", o: ["between", "next", "on"], k: 0 },
    { q: "The café is ____ the corner of Main Street and First Avenue.", o: ["in", "on", "at"], k: 1 },
    { q: "____ the second turning on the left.", o: ["Take", "Go", "Turn"], k: 0 },
    { q: "Turn right ____ Olive Street.", o: ["into", "in", "at"], k: 0 },
    { q: "Go ____ the library and the museum is on your right.", o: ["past", "between", "opposite"], k: 0 },
    { q: "The keys are ____ the table. (encima)", o: ["in", "on", "under"], k: 1 },
    { q: "The cat is ____ the bed. (debajo)", o: ["on", "under", "next"], k: 1 }
  ]
},
{
  id: "functions", titulo: "Café, hotel, teléfono", bloque: "Funciones", ref: "Booklet PE2, role-plays · SB PE1–PE5",
  regla: [
    "Café: *Can I help you? — Can I have a coffee, please? — Anything else? — How much is it? — Here you are.*",
    "Hotel: *I have a reservation. — What's your name? — How do you spell it? — Can I see your passport? — What time is breakfast? — What's the Wi-Fi password?*",
    "Invitar: *Would you like to come? / Do you want to…? — I'd love to! / Sorry, I can't.*"
  ],
  q: [
    { q: "Waiter: Can I help you? — Customer: ____", o: ["Yes, can I have an orange juice, please?", "Yes, I help you.", "Here you are."], k: 0 },
    { q: "Receptionist: How do you spell your surname? — Guest: ____", o: ["It's Smith.", "S-M-I-T-H.", "I'm fine, thanks."], k: 1 },
    { q: "Customer: How much is it? — Waiter: ____", o: ["It's £4.20.", "It's very good.", "Yes, it is."], k: 0 },
    { q: "Would you like to come to my party? — ____", o: ["Yes, I like.", "I'd love to!", "Yes, I would like."], k: 1 },
    { q: "Receptionist: Single or double? — Guest: ____", o: ["Just one.", "A single, please.", "From 7.30 to 9.30."], k: 1 },
    { q: "Guest: What time is breakfast? — Receptionist: ____", o: ["From 7 to 10.", "Room 205.", "Yes, there is."], k: 0 }
  ]
},
{
  id: "numbers", titulo: "Numbers, dates, time", bloque: "Vocabulario", ref: "Booklet U1, U7 · SB 1A, 2B, PE3, PE4",
  regla: [
    "13 thir**teen** / 30 **thir**ty (cuidado al escuchar). Teléfonos: 0 = *oh*, 44 = *double four*.",
    "Ordinales: 1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 12th twelfth, 20th twentieth, 21st twenty-first.",
    "Fechas: *the tenth of May / May the tenth*. Hora: *half past six* (6.30), *a quarter to nine* (8.45), *a quarter past twelve* (12.15)."
  ],
  q: [
    { q: "8.45 =", o: ["a quarter past eight", "a quarter to nine", "half past eight"], k: 1 },
    { q: "3rd =", o: ["threeth", "third", "thirth"], k: 1 },
    { q: "12th =", o: ["twelveth", "twelfth", "twelvth"], k: 1 },
    { q: "\"Oh one one seven\" =", o: ["0117", "1017", "0170"], k: 0 },
    { q: "6.30 =", o: ["half past six", "half to six", "six and half"], k: 0 },
    { q: "\"double four\" =", o: ["4", "44", "8"], k: 1 },
    { q: "Tuesday 6th May → the next Saturday is…", o: ["9th May", "10th May", "11th May"], k: 1 }
  ]
}
];

// Vocabulario en tarjetas (inglés → castellano).
window.VOCAB = [
  { tema: "Family", w: [["husband","marido"],["wife","esposa"],["son","hijo"],["daughter","hija"],["brother","hermano"],["sister","hermana"],["parents","padres"],["grandmother","abuela"],["grandfather","abuelo"],["children","hijos / niños"],["boyfriend","novio"],["girlfriend","novia"]] },
  { tema: "Jobs", w: [["shop assistant","vendedor/a"],["nurse","enfermero/a"],["waiter","mozo"],["police officer","policía"],["journalist","periodista"],["receptionist","recepcionista"],["factory worker","obrero/a"],["taxi driver","taxista"],["lawyer","abogado/a"],["chef","cocinero/a"]] },
  { tema: "Food and drink", w: [["meat","carne"],["fish","pescado"],["eggs","huevos"],["bread","pan"],["cheese","queso"],["potatoes","papas"],["rice","arroz"],["vegetables","verduras"],["fruit","fruta"],["chips","papas fritas"],["juice","jugo"],["sugar","azúcar"],["milk","leche"],["beer","cerveza"]] },
  { tema: "Daily routine", w: [["get up","levantarse"],["have breakfast","desayunar"],["have a shower","ducharse"],["go to work","ir a trabajar"],["have lunch","almorzar"],["finish work","terminar de trabajar"],["get home","llegar a casa"],["have dinner","cenar"],["do housework","hacer las tareas de la casa"],["go to bed","acostarse"]] },
  { tema: "Free time", w: [["go out","salir"],["meet friends","juntarse con amigos"],["relax","descansar"],["do sport","hacer deporte"],["go shopping","ir de compras"],["play the guitar","tocar la guitarra"],["watch series","mirar series"],["travel","viajar"],["go camping","ir de campamento"],["go skiing","ir a esquiar"]] },
  { tema: "Travelling", w: [["book","reservar"],["rent","alquilar"],["pack","empacar"],["carry","llevar (cargar)"],["leave","salir de / partir"],["arrive","llegar"],["wait for","esperar"],["take a taxi","tomar un taxi"],["stay in a hotel","alojarse en un hotel"],["luggage","equipaje"]] },
  { tema: "Weather and seasons", w: [["sunny","soleado"],["cloudy","nublado"],["windy","ventoso"],["foggy","con niebla"],["raining","lloviendo"],["snowing","nevando"],["hot","caluroso"],["warm","templado"],["cold","frío"],["spring","primavera"],["summer","verano"],["autumn","otoño"],["winter","invierno"]] },
  { tema: "Town", w: [["bank","banco"],["post office","correo"],["chemist's","farmacia"],["greengrocer's","verdulería"],["library","biblioteca"],["theatre","teatro"],["traffic lights","semáforo"],["corner","esquina"],["block","cuadra"],["car park","estacionamiento"]] },
  { tema: "House", w: [["living room","living"],["bedroom","dormitorio"],["kitchen","cocina"],["bathroom","baño"],["garden","jardín"],["fridge","heladera"],["cooker","cocina (artefacto)"],["wardrobe","ropero"],["shelves","estantes"],["flat","departamento"],["neighbourhood","barrio"]] },
  { tema: "Common adjectives", w: [["cheap","barato"],["expensive","caro"],["easy","fácil"],["difficult","difícil"],["quiet","tranquilo"],["noisy","ruidoso"],["busy","concurrido / ocupado"],["dangerous","peligroso"],["friendly","amable"],["funny","divertido"],["tall","alto"],["short","bajo / corto"]] }
];
