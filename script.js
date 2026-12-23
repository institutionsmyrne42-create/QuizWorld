
/* ==========================================
   QUIZWORLD - MOTEUR DU JEU
========================================== */

const translations = {
    fr: {
        welcome: "Bienvenue sur QuizWorld !",
        description: "Teste tes connaissances et relève le défi !",
        chooseCategory: "Choisis une catégorie",
        question: "Question",
        score: "Score",
        time: "Temps restant",
        seconds: "secondes",
        correct: "Bonne réponse !",
        incorrect: "Mauvaise réponse !",
        timeout: "Temps écoulé !",
        finalScore: "Partie terminée !",
        restart: "Rejouer",
        points: "points",
        result: "Ton résultat",
        language: "Choisir une langue"
    },

    en: {
        welcome: "Welcome to QuizWorld!",
        description: "Test your knowledge and take the challenge!",
        chooseCategory: "Choose a category",
        question: "Question",
        score: "Score",
        time: "Time left",
        seconds: "seconds",
        correct: "Correct answer!",
        incorrect: "Wrong answer!",
        timeout: "Time is up!",
        finalScore: "Game over!",
        restart: "Play again",
        points: "points",
        result: "Your result",
        language: "Choose a language"
    },

    es: {
        welcome: "¡Bienvenido a QuizWorld!",
        description: "¡Pon a prueba tus conocimientos y acepta el desafío!",
        chooseCategory: "Elige una categoría",
        question: "Pregunta",
        score: "Puntuación",
        time: "Tiempo restante",
        seconds: "segundos",
        correct: "¡Respuesta correcta!",
        incorrect: "¡Respuesta incorrecta!",
        timeout: "¡Se acabó el tiempo!",
        finalScore: "¡Juego terminado!",
        restart: "Jugar de nuevo",
        points: "puntos",
        result: "Tu resultado",
        language: "Elegir idioma"
    },

    pt: {
        welcome: "Bem-vindo ao QuizWorld!",
        description: "Teste seus conhecimentos e aceite o desafio!",
        chooseCategory: "Escolha uma categoria",
        question: "Pergunta",
        score: "Pontuação",
        time: "Tempo restante",
        seconds: "segundos",
        correct: "Resposta correta!",
        incorrect: "Resposta errada!",
        timeout: "O tempo acabou!",
        finalScore: "Fim do jogo!",
        restart: "Jogar novamente",
        points: "pontos",
        result: "Seu resultado",
        language: "Escolher idioma"
    },

    ar: {
        welcome: "مرحبًا بك في QuizWorld!",
        description: "اختبر معلوماتك واقبل التحدي!",
        chooseCategory: "اختر فئة",
        question: "السؤال",
        score: "النتيجة",
        time: "الوقت المتبقي",
        seconds: "ثانية",
        correct: "إجابة صحيحة!",
        incorrect: "إجابة خاطئة!",
        timeout: "انتهى الوقت!",
        finalScore: "انتهت اللعبة!",
        restart: "العب مرة أخرى",
        points: "نقاط",
        result: "نتيجتك",
        language: "اختر اللغة"
    },

    zh: {
        welcome: "欢迎来到 QuizWorld！",
        description: "测试你的知识，接受挑战！",
        chooseCategory: "选择一个类别",
        question: "问题",
        score: "分数",
        time: "剩余时间",
        seconds: "秒",
        correct: "回答正确！",
        incorrect: "回答错误！",
        timeout: "时间到！",
        finalScore: "游戏结束！",
        restart: "再玩一次",
        points: "分",
        result: "你的成绩",
        language: "选择语言"
    }
};

/* ==========================================
   QUESTIONS DANS LES SIX CATÉGORIES
========================================== */

const questionBank = {

    geography: [
        {
            question: "Quelle est la capitale du Japon ?",
            answers: ["Pékin", "Tokyo", "Séoul", "Bangkok"],
            correct: 1
        },
        {
            question: "Quel est le plus grand océan du monde ?",
            answers: ["Atlantique", "Indien", "Pacifique", "Arctique"],
            correct: 2
        },
        {
            question: "Sur quel continent se trouve le Kenya ?",
            answers: ["Asie", "Afrique", "Europe", "Amérique"],
            correct: 1
        },
        {
            question: "Quelle est la capitale du Canada ?",
            answers: ["Toronto", "Montréal", "Ottawa", "Vancouver"],
            correct: 2
        },
        {
            question: "Quel est le plus grand désert chaud du monde ?",
            answers: ["Gobi", "Sahara", "Kalahari", "Atacama"],
            correct: 1
        }
    ],

    science: [
        {
            question: "Quelle planète est appelée la planète rouge ?",
            answers: ["Vénus", "Mars", "Jupiter", "Mercure"],
            correct: 1
        },
        {
            question: "Quel gaz les plantes absorbent-elles ?",
            answers: ["Oxygène", "Azote", "Dioxyde de carbone", "Hydrogène"],
            correct: 2
        },
        {
            question: "Combien de côtés possède un hexagone ?",
            answers: ["5", "6", "7", "8"],
            correct: 1
        },
        {
            question: "Quel organe pompe le sang ?",
            answers: ["Le cerveau", "Le foie", "Le cœur", "Le poumon"],
            correct: 2
        },
        {
            question: "Quelle est la formule chimique de l'eau ?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ],

    history: [
        {
            question: "En quelle année a commencé la Révolution française ?",
            answers: ["1776", "1789", "1804", "1815"],
            correct: 1
        },
        {
            question: "Qui fut le premier président des États-Unis ?",
            answers: ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"],
            correct: 1
        },
        {
            question: "Quelle civilisation a construit les pyramides de Gizeh ?",
            answers: ["Les Romains", "Les Grecs", "Les Égyptiens", "Les Perses"],
            correct: 2
        },
        {
            question: "En quelle année le mur de Berlin est-il tombé ?",
            answers: ["1985", "1987", "1989", "1991"],
            correct: 2
        },
        {
            question: "Qui était Napoléon Bonaparte ?",
            answers: ["Un peintre", "Un empereur français", "Un scientifique", "Un explorateur"],
            correct: 1
        }
    ],

    technology: [
        {
            question: "Que signifie HTML ?",
            answers: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Home Tool Markup Language",
                "Hyper Transfer Main Link"
            ],
            correct: 0
        },
        {
            question: "Quel appareil permet de déplacer le curseur sur un ordinateur ?",
            answers: ["Clavier", "Écran", "Souris", "Imprimante"],
            correct: 2
        },
        {
            question: "Que signifie CPU ?",
            answers: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            correct: 0
        },
        {
            question: "Quel langage est utilisé pour structurer une page web ?",
            answers: ["HTML", "Python", "SQL", "Java"],
            correct: 0
        },
        {
            question: "Quel est le rôle d'un navigateur web ?",
            answers: [
                "Créer des composants physiques",
                "Afficher des pages web",
                "Charger une batterie",
                "Imprimer des documents"
            ],
            correct: 1
        }
    ],

    arts: [
        {
            question: "Qui a peint La Joconde ?",
            answers: ["Pablo Picasso", "Vincent van Gogh", "Léonard de Vinci", "Claude Monet"],
            correct: 2
        },
        {
            question: "Dans quel pays est né le tango ?",
            answers: ["Brésil", "Argentine", "Espagne", "Mexique"],
            correct: 1
        },
        {
            question: "Combien de cordes possède généralement une guitare classique ?",
            answers: ["4", "5", "6", "8"],
            correct: 2
        },
        {
            question: "Quel instrument possède des touches noires et blanches ?",
            answers: ["Violon", "Piano", "Flûte", "Trompette"],
            correct: 1
        },
        {
            question: "Quel art utilise principalement des images en mouvement ?",
            answers: ["Sculpture", "Cinéma", "Peinture", "Architecture"],
            correct: 1
        }
    ],

    general: [
        {
            question: "Combien y a-t-il de continents sur Terre dans le modèle à sept continents ?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Quelle est la monnaie du Japon ?",
            answers: ["Yuan", "Won", "Yen", "Dollar"],
            correct: 2
        },
        {
            question: "Quel animal est appelé le roi de la jungle ?",
            answers: ["Tigre", "Lion", "Éléphant", "Léopard"],
            correct: 1
        },
        {
            question: "Combien de jours compte une année bissextile ?",
            answers: ["364", "365", "366", "367"],
            correct: 2
        },
        {
            question: "Quelle langue est principalement parlée au Brésil ?",
            answers: ["Espagnol", "Portugais", "Français", "Anglais"],
            correct: 1
        }
    ]
};

/* ==========================================
   TRADUCTIONS DES QUESTIONS
========================================== */

const questionTranslations = {

    en: {
        geography: [
            ["What is the capital of Japan?", ["Beijing", "Tokyo", "Seoul", "Bangkok"]],
            ["What is the largest ocean in the world?", ["Atlantic", "Indian", "Pacific", "Arctic"]],
            ["On which continent is Kenya?", ["Asia", "Africa", "Europe", "America"]],
            ["What is the capital of Canada?", ["Toronto", "Montreal", "Ottawa", "Vancouver"]],
            ["What is the largest hot desert in the world?", ["Gobi", "Sahara", "Kalahari", "Atacama"]]
        ],
        science: [
            ["Which planet is called the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"]],
            ["Which gas do plants absorb?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"]],
            ["How many sides does a hexagon have?", ["5", "6", "7", "8"]],
            ["Which organ pumps blood?", ["Brain", "Liver", "Heart", "Lung"]],
            ["What is the chemical formula for water?", ["CO2", "O2", "H2O", "NaCl"]]
        ],
        history: [
            ["In which year did the French Revolution begin?", ["1776", "1789", "1804", "1815"]],
            ["Who was the first president of the United States?", ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"]],
            ["Which civilization built the pyramids of Giza?", ["Romans", "Greeks", "Egyptians", "Persians"]],
            ["In which year did the Berlin Wall fall?", ["1985", "1987", "1989", "1991"]],
            ["Who was Napoleon Bonaparte?", ["A painter", "A French emperor", "A scientist", "An explorer"]]
        ],
        technology: [
            ["What does HTML stand for?", ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"]],
            ["Which device moves the cursor on a computer?", ["Keyboard", "Screen", "Mouse", "Printer"]],
            ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"]],
            ["Which language structures a web page?", ["HTML", "Python", "SQL", "Java"]],
            ["What is the role of a web browser?", ["Build hardware", "Display web pages", "Charge a battery", "Print documents"]]
        ],
        arts: [
            ["Who painted the Mona Lisa?", ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"]],
            ["In which country was tango born?", ["Brazil", "Argentina", "Spain", "Mexico"]],
            ["How many strings does a classical guitar usually have?", ["4", "5", "6", "8"]],
            ["Which instrument has black and white keys?", ["Violin", "Piano", "Flute", "Trumpet"]],
            ["Which art mainly uses moving images?", ["Sculpture", "Cinema", "Painting", "Architecture"]]
        ],
        general: [
            ["How many continents are there in the seven-continent model?", ["5", "6", "7", "8"]],
            ["What is the currency of Japan?", ["Yuan", "Won", "Yen", "Dollar"]],
            ["Which animal is called the king of the jungle?", ["Tiger", "Lion", "Elephant", "Leopard"]],
            ["How many days are in a leap year?", ["364", "365", "366", "367"]],
            ["Which language is mainly spoken in Brazil?", ["Spanish", "Portuguese", "French", "English"]]
        ]
    },

    es: {
        geography: [
            ["¿Cuál es la capital de Japón?", ["Pekín", "Tokio", "Seúl", "Bangkok"]],
            ["¿Cuál es el océano más grande del mundo?", ["Atlántico", "Índico", "Pacífico", "Ártico"]],
            ["¿En qué continente está Kenia?", ["Asia", "África", "Europa", "América"]],
            ["¿Cuál es la capital de Canadá?", ["Toronto", "Montreal", "Ottawa", "Vancouver"]],
            ["¿Cuál es el desierto cálido más grande del mundo?", ["Gobi", "Sahara", "Kalahari", "Atacama"]]
        ],
        science: [
            ["¿Qué planeta se llama el planeta rojo?", ["Venus", "Marte", "Júpiter", "Mercurio"]],
            ["¿Qué gas absorben las plantas?", ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Hidrógeno"]],
            ["¿Cuántos lados tiene un hexágono?", ["5", "6", "7", "8"]],
            ["¿Qué órgano bombea la sangre?", ["Cerebro", "Hígado", "Corazón", "Pulmón"]],
            ["¿Cuál es la fórmula química del agua?", ["CO2", "O2", "H2O", "NaCl"]]
        ],
        history: [
            ["¿En qué año comenzó la Revolución francesa?", ["1776", "1789", "1804", "1815"]],
            ["¿Quién fue el primer presidente de Estados Unidos?", ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"]],
            ["¿Qué civilización construyó las pirámides de Guiza?", ["Romanos", "Griegos", "Egipcios", "Persas"]],
            ["¿En qué año cayó el Muro de Berlín?", ["1985", "1987", "1989", "1991"]],
            ["¿Quién fue Napoleón Bonaparte?", ["Pintor", "Emperador francés", "Científico", "Explorador"]]
        ],
        technology: [
            ["¿Qué significa HTML?", ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"]],
            ["¿Qué dispositivo mueve el cursor de una computadora?", ["Teclado", "Pantalla", "Ratón", "Impresora"]],
            ["¿Qué significa CPU?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"]],
            ["¿Qué lenguaje estructura una página web?", ["HTML", "Python", "SQL", "Java"]],
            ["¿Cuál es la función de un navegador web?", ["Crear hardware", "Mostrar páginas web", "Cargar baterías", "Imprimir documentos"]]
        ],
        arts: [
            ["¿Quién pintó la Mona Lisa?", ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"]],
            ["¿En qué país nació el tango?", ["Brasil", "Argentina", "España", "México"]],
            ["¿Cuántas cuerdas tiene normalmente una guitarra clásica?", ["4", "5", "6", "8"]],
            ["¿Qué instrumento tiene teclas blancas y negras?", ["Violín", "Piano", "Flauta", "Trompeta"]],
            ["¿Qué arte utiliza principalmente imágenes en movimiento?", ["Escultura", "Cine", "Pintura", "Arquitectura"]]
        ],
        general: [
            ["¿Cuántos continentes hay en el modelo de siete continentes?", ["5", "6", "7", "8"]],
            ["¿Cuál es la moneda de Japón?", ["Yuan", "Won", "Yen", "Dólar"]],
            ["¿Qué animal es llamado el rey de la selva?", ["Tigre", "León", "Elefante", "Leopardo"]],
            ["¿Cuántos días tiene un año bisiesto?", ["364", "365", "366", "367"]],
            ["¿Qué idioma se habla principalmente en Brasil?", ["Español", "Portugués", "Francés", "Inglés"]]
        ]
    },

    pt: {
        geography: [
            ["Qual é a capital do Japão?", ["Pequim", "Tóquio", "Seul", "Bangkok"]],
            ["Qual é o maior oceano do mundo?", ["Atlântico", "Índico", "Pacífico", "Ártico"]],
            ["Em qual continente fica o Quênia?", ["Ásia", "África", "Europa", "América"]],
            ["Qual é a capital do Canadá?", ["Toronto", "Montreal", "Ottawa", "Vancouver"]],
            ["Qual é o maior deserto quente do mundo?", ["Gobi", "Saara", "Kalahari", "Atacama"]]
        ],
        science: [
            ["Qual planeta é chamado de planeta vermelho?", ["Vênus", "Marte", "Júpiter", "Mercúrio"]],
            ["Qual gás as plantas absorvem?", ["Oxigênio", "Nitrogênio", "Dióxido de carbono", "Hidrogênio"]],
            ["Quantos lados tem um hexágono?", ["5", "6", "7", "8"]],
            ["Qual órgão bombeia o sangue?", ["Cérebro", "Fígado", "Coração", "Pulmão"]],
            ["Qual é a fórmula química da água?", ["CO2", "O2", "H2O", "NaCl"]]
        ],
        history: [
            ["Em que ano começou a Revolução Francesa?", ["1776", "1789", "1804", "1815"]],
            ["Quem foi o primeiro presidente dos Estados Unidos?", ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"]],
            ["Qual civilização construiu as pirâmides de Gizé?", ["Romanos", "Gregos", "Egípcios", "Persas"]],
            ["Em que ano caiu o Muro de Berlim?", ["1985", "1987", "1989", "1991"]],
            ["Quem foi Napoleão Bonaparte?", ["Pintor", "Imperador francês", "Cientista", "Explorador"]]
        ],
        technology: [
            ["O que significa HTML?", ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"]],
            ["Qual dispositivo move o cursor do computador?", ["Teclado", "Tela", "Mouse", "Impressora"]],
            ["O que significa CPU?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"]],
            ["Qual linguagem estrutura uma página web?", ["HTML", "Python", "SQL", "Java"]],
            ["Qual é a função de um navegador web?", ["Criar hardware", "Exibir páginas web", "Carregar baterias", "Imprimir documentos"]]
        ],
        arts: [
            ["Quem pintou a Mona Lisa?", ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Claude Monet"]],
            ["Em qual país nasceu o tango?", ["Brasil", "Argentina", "Espanha", "México"]],
            ["Quantas cordas tem normalmente um violão clássico?", ["4", "5", "6", "8"]],
            ["Qual instrumento possui teclas pretas e brancas?", ["Violino", "Piano", "Flauta", "Trompete"]],
            ["Qual arte utiliza principalmente imagens em movimento?", ["Escultura", "Cinema", "Pintura", "Arquitetura"]]
        ],
        general: [
            ["Quantos continentes existem no modelo de sete continentes?", ["5", "6", "7", "8"]],
            ["Qual é a moeda do Japão?", ["Yuan", "Won", "Iene", "Dólar"]],
            ["Qual animal é chamado de rei da selva?", ["Tigre", "Leão", "Elefante", "Leopardo"]],
            ["Quantos dias tem um ano bissexto?", ["364", "365", "366", "367"]],
            ["Qual idioma é falado principalmente no Brasil?", ["Espanhol", "Português", "Francês", "Inglês"]]
        ]
    },

    ar: {
        geography: [
            ["ما عاصمة اليابان؟", ["بكين", "طوكيو", "سيول", "بانكوك"]],
            ["ما أكبر محيط في العالم؟", ["الأطلسي", "الهندي", "الهادئ", "المتجمد الشمالي"]],
            ["في أي قارة تقع كينيا؟", ["آسيا", "أفريقيا", "أوروبا", "أمريكا"]],
            ["ما عاصمة كندا؟", ["تورونتو", "مونتريال", "أوتاوا", "فانكوفر"]],
            ["ما أكبر صحراء حارة في العالم؟", ["جوبي", "الصحراء الكبرى", "كالاهاري", "أتاكاما"]]
        ],
        science: [
            ["أي كوكب يسمى الكوكب الأحمر؟", ["الزهرة", "المريخ", "المشتري", "عطارد"]],
            ["ما الغاز الذي تمتصه النباتات؟", ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"]],
            ["كم ضلعًا للشكل السداسي؟", ["5", "6", "7", "8"]],
            ["أي عضو يضخ الدم؟", ["الدماغ", "الكبد", "القلب", "الرئة"]],
            ["ما الصيغة الكيميائية للماء؟", ["CO2", "O2", "H2O", "NaCl"]]
        ],
        history: [
            ["في أي عام بدأت الثورة الفرنسية؟", ["1776", "1789", "1804", "1815"]],
            ["من كان أول رئيس للولايات المتحدة؟", ["أبراهام لينكولن", "جورج واشنطن", "جون آدامز", "توماس جيفرسون"]],
            ["أي حضارة بنت أهرامات الجيزة؟", ["الرومان", "اليونانيون", "المصريون", "الفرس"]],
            ["في أي عام سقط جدار برلين؟", ["1985", "1987", "1989", "1991"]],
            ["من كان نابليون بونابرت؟", ["رسام", "إمبراطور فرنسي", "عالم", "مستكشف"]]
        ],
        technology: [
            ["ماذا تعني HTML؟", ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"]],
            ["أي جهاز يحرك مؤشر الكمبيوتر؟", ["لوحة المفاتيح", "الشاشة", "الفأرة", "الطابعة"]],
            ["ماذا تعني CPU؟", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"]],
            ["أي لغة تستخدم لبناء هيكل صفحة الويب؟", ["HTML", "Python", "SQL", "Java"]],
            ["ما وظيفة متصفح الويب؟", ["إنشاء الأجهزة", "عرض صفحات الويب", "شحن البطارية", "طباعة المستندات"]]
        ],
        arts: [
            ["من رسم الموناليزا؟", ["بابلو بيكاسو", "فنسنت فان غوخ", "ليوناردو دافنشي", "كلود مونيه"]],
            ["في أي بلد نشأ التانغو؟", ["البرازيل", "الأرجنتين", "إسبانيا", "المكسيك"]],
            ["كم وترًا في الغيتار الكلاسيكي عادة؟", ["4", "5", "6", "8"]],
            ["أي آلة موسيقية لها مفاتيح سوداء وبيضاء؟", ["الكمان", "البيانو", "الفلوت", "البوق"]],
            ["أي فن يستخدم الصور المتحركة أساسًا؟", ["النحت", "السينما", "الرسم", "الهندسة المعمارية"]]
        ],
        general: [
            ["كم عدد القارات في نموذج القارات السبع؟", ["5", "6", "7", "8"]],
            ["ما عملة اليابان؟", ["اليوان", "الوون", "الين", "الدولار"]],
            ["أي حيوان يسمى ملك الغابة؟", ["النمر", "الأسد", "الفيل", "الفهد"]],
            ["كم يومًا في السنة الكبيسة؟", ["364", "365", "366", "367"]],
            ["ما اللغة الرئيسية في البرازيل؟", ["الإسبانية", "البرتغالية", "الفرنسية", "الإنجليزية"]]
        ]
    },

    zh: {
        geography: [
            ["日本的首都是哪里？", ["北京", "东京", "首尔", "曼谷"]],
            ["世界上最大的海洋是什么？", ["大西洋", "印度洋", "太平洋", "北冰洋"]],
            ["肯尼亚位于哪个大陆？", ["亚洲", "非洲", "欧洲", "美洲"]],
            ["加拿大的首都是哪里？", ["多伦多", "蒙特利尔", "渥太华", "温哥华"]],
            ["世界上最大的热沙漠是什么？", ["戈壁", "撒哈拉", "卡拉哈里", "阿塔卡马"]]
        ],
        science: [
            ["哪颗行星被称为红色星球？", ["金星", "火星", "木星", "水星"]],
            ["植物吸收什么气体？", ["氧气", "氮气", "二氧化碳", "氢气"]],
            ["六边形有几条边？", ["5", "6", "7", "8"]],
            ["哪个器官负责泵送血液？", ["大脑", "肝脏", "心脏", "肺"]],
            ["水的化学式是什么？", ["CO2", "O2", "H2O", "NaCl"]]
        ],
        history: [
            ["法国大革命始于哪一年？", ["1776", "1789", "1804", "1815"]],
            ["美国第一任总统是谁？", ["亚伯拉罕·林肯", "乔治·华盛顿", "约翰·亚当斯", "托马斯·杰斐逊"]],
            ["哪个文明建造了吉萨金字塔？", ["罗马人", "希腊人", "埃及人", "波斯人"]],
            ["柏林墙于哪一年倒塌？", ["1985", "1987", "1989", "1991"]],
            ["拿破仑·波拿巴是谁？", ["画家", "法国皇帝", "科学家", "探险家"]]
        ],
        technology: [
            ["HTML代表什么？", ["超文本标记语言", "高级文本机器语言", "家庭工具标记语言", "超传输主链接"]],
            ["哪种设备可以移动电脑光标？", ["键盘", "屏幕", "鼠标", "打印机"]],
            ["CPU代表什么？", ["中央处理器", "个人电脑单元", "中央程序工具", "控制处理用户"]],
            ["哪种语言用于构建网页结构？", ["HTML", "Python", "SQL", "Java"]],
            ["网页浏览器的作用是什么？", ["制造硬件", "显示网页", "给电池充电", "打印文件"]]
        ],
        arts: [
            ["谁画了《蒙娜丽莎》？", ["毕加索", "梵高", "达芬奇", "莫奈"]],
            ["探戈起源于哪个国家？", ["巴西", "阿根廷", "西班牙", "墨西哥"]],
            ["古典吉他通常有几根弦？", ["4", "5", "6", "8"]],
            ["哪种乐器有黑白琴键？", ["小提琴", "钢琴", "长笛", "小号"]],
            ["哪种艺术主要使用动态影像？", ["雕塑", "电影", "绘画", "建筑"]]
        ],
        general: [
            ["七大洲模型中有多少个大洲？", ["5", "6", "7", "8"]],
            ["日本的货币是什么？", ["人民币", "韩元", "日元", "美元"]],
            ["哪种动物被称为丛林之王？", ["老虎", "狮子", "大象", "豹子"]],
            ["闰年有多少天？", ["364", "365", "366", "367"]],
            ["巴西主要使用什么语言？", ["西班牙语", "葡萄牙语", "法语", "英语"]]
        ]
    }
};

/* ==========================================
   NOMS DES CATÉGORIES
========================================== */

const categoryNames = {
    fr: {
        geography: "🌍 Géographie",
        science: "🔬 Sciences",
        history: "📜 Histoire",
        technology: "💻 Technologie",
        arts: "🎨 Arts et culture",
        general: "🧠 Culture générale"
    },
    en: {
        geography: "🌍 Geography",
        science: "🔬 Science",
        history: "📜 History",
        technology: "💻 Technology",
        arts: "🎨 Arts and culture",
        general: "🧠 General knowledge"
    },
    es: {
        geography: "🌍 Geografía",
        science: "🔬 Ciencias",
        history: "📜 Historia",
        technology: "💻 Tecnología",
        arts: "🎨 Arte y cultura",
        general: "🧠 Cultura general"
    },
    pt: {
        geography: "🌍 Geografia",
        science: "🔬 Ciências",
        history: "📜 História",
        technology: "💻 Tecnologia",
        arts: "🎨 Arte e cultura",
        general: "🧠 Conhecimentos gerais"
    },
    ar: {
        geography: "🌍 الجغرافيا",
        science: "🔬 العلوم",
        history: "📜 التاريخ",
        technology: "💻 التكنولوجيا",
        arts: "🎨 الفنون والثقافة",
        general: "🧠 المعرفة العامة"
    },
    zh: {
        geography: "🌍 地理",
        science: "🔬 科学",
        history: "📜 历史",
        technology: "💻 科技",
        arts: "🎨 艺术与文化",
        general: "🧠 常识"
    }
};

/* ==========================================
   VARIABLES DU JEU
========================================== */

let currentLanguage = "fr";
let selectedCategory = "general";
let selectedDifficulty = null;;

const difficultyPoints = {
    easy: 10,
    medium: 20,
    hard: 30
};
let selectedDifficulty = "easy";
const difficultyPoints = {
    easy: 10,
    medium: 20,
    hard: 30
};
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 15;
let questions = [];
let answerLocked = false;

const languageSelect = document.getElementById("language");
const welcomeSection = document.querySelector(".welcome");
const categoriesSection = document.querySelector(".categories");
const quizArea = document.getElementById("quiz-area");

const categoryKeys = [
    "geography",
    "science",
    "history",
    "technology",
    "arts",
    "general"
];

/* ==========================================
   FONCTIONS DE TRADUCTION
========================================== */

function t(key) {
    return translations[currentLanguage][key];
}

function getQuestions() {
    const frenchQuestions = questionBank[selectedCategory];

    if (currentLanguage === "fr") {
        return frenchQuestions;
    }

    const translatedQuestions =
        questionTranslations[currentLanguage][selectedCategory];

    return translatedQuestions.map((item, index) => ({
        question: item[0],
        answers: item[1],
        correct: frenchQuestions[index].correct
    }));
}

function updateLanguage() {
    currentLanguage = languageSelect.value;

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    welcomeSection.innerHTML = `
        <h2>${t("welcome")}</h2>
        <p>${t("description")}</p>
    `;

    categoriesSection.querySelector("h2").textContent =
        t("chooseCategory");

    const buttons = document.querySelectorAll(".category-list button");

    buttons.forEach((button) => {
        const category = button.dataset.category;
        button.textContent = categoryNames[currentLanguage][category];
    });
}

/* ==========================================
   DÉMARRER LE QUIZ
========================================== */

function startQuiz(category) {
    selectedCategory = category;
    currentQuestion = 0;
    score = 0;
    questions = getQuestions();

    welcomeSection.style.display = "none";
    categoriesSection.style.display = "none";
    document.getElementById("difficulty-selection").style.display = "none";
    quizArea.style.display = "block";

    showQuestion();
}

/* ==========================================
   AFFICHER UNE QUESTION
========================================== */

function showQuestion() {
    clearInterval(timer);
    answerLocked = false;
    timeLeft = 15;

    if (currentQuestion >= questions.length) {
        showResults();
        return;
    }

    const question = questions[currentQuestion];

    quizArea.innerHTML = `
        <h2>${categoryNames[currentLanguage][selectedCategory]}</h2>

        <p>
            <strong>${t("question")} ${currentQuestion + 1}
            / ${questions.length}</strong>
        </p>

        <p id="score">${t("score")}: ${score} ${t("points")}</p>

        <p id="timer">${t("time")}: ${timeLeft} ${t("seconds")}</p>

        <h3>${question.question}</h3>

        <div id="answers"></div>

        <p id="feedback" aria-live="polite"></p>
    `;

    const answersContainer = document.getElementById("answers");

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersContainer.appendChild(button);
    });

    startTimer();
}

/* ==========================================
   CHRONOMÈTRE
========================================== */

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        const timerElement = document.getElementById("timer");

        if (timerElement) {
            timerElement.textContent =
                `${t("time")}: ${timeLeft} ${t("seconds")}`;
        }

        if (timeLeft <= 0) {
            clearInterval(timer);

            if (!answerLocked) {
                answerLocked = true;
                disableAnswers();

                document.getElementById("feedback").textContent =
                    t("timeout");

                setTimeout(nextQuestion, 1200);
            }
        }
    }, 1000);
}

/* ==========================================
   VÉRIFIER LA RÉPONSE
========================================== */

function checkAnswer(selectedIndex) {
  
function checkAnswer(selectedIndex) {
    if (answerLocked) return;

    answerLocked = true;
    clearInterval(timer);

    const correctIndex = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.style.background = "#b9f6ca";
            button.style.borderColor = "#16833a";
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            button.style.background = "#ffcdd2";
            button.style.borderColor = "#c62828";
        }
    });

    const feedback = document.getElementById("feedback");

    if (selectedIndex === correctIndex) {
        const earnedPoints = difficultyPoints[selectedDifficulty];

        score += earnedPoints;

        feedback.textContent =
            `${t("correct")} +${earnedPoints} ${t("points")}`;
    } else {
        feedback.textContent = t("incorrect");
    }

    document.getElementById("score").textContent =
        `${t("score")}: ${score} ${t("points")}`;

    setTimeout(nextQuestion, 1200);
}

/* ==========================================
   DÉSACTIVER LES RÉPONSES
========================================== */

function disableAnswers() {
    document.querySelectorAll(".answer-button").forEach(button => {
        button.disabled = true;
    });
}

/* ==========================================
   QUESTION SUIVANTE
========================================== */

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

/* ==========================================
   AFFICHER LES RÉSULTATS
========================================== */

function showResults() {
    clearInterval(timer);

    const percentage = Math.round(
        (score / (questions.length * 10)) * 100
    );

    quizArea.innerHTML = `
        <div class="result-message">
            <h2>🏆 ${t("finalScore")}</h2>

            <h3>${categoryNames[currentLanguage][selectedCategory]}</h3>

            <p>${t("result")}: ${score} / ${questions.length * 10} ${t("points")}</p>

            <p>${percentage}%</p>

            <button id="restart-button">${t("restart")}</button>
        </div>
    `;

    document.getElementById("restart-button").addEventListener("click", () => {
        quizArea.style.display = "none";
        welcomeSection.style.display = "block";
        categoriesSection.style.display = "block";

        updateLanguage();
        startQuiz(selectedCategory);
    });
}

/* ==========================================
   ÉVÉNEMENTS
========================================== */


/* ==========================================
   ÉVÉNEMENTS
========================================== */

languageSelect.addEventListener("change", updateLanguage);

// Sélection du niveau de difficulté
document.querySelectorAll(".difficulty-list button").forEach(button => {
    button.addEventListener("click", () => {

        selectedDifficulty = button.dataset.difficulty;

        document.querySelectorAll(".difficulty-list button").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        categoriesSection.style.display = "block";
    });
});

// Sélection de la catégorie
document.querySelectorAll(".category-list button").forEach(button => {
    button.addEventListener("click", () => {

        if (!selectedDifficulty) return;

        startQuiz(button.dataset.category);
    });
});

/* ==========================================
   INITIALISATION
========================================== */

categoriesSection.style.display = "none";
updateLanguage();
