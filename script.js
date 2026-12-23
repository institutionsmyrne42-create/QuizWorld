
const translations = {
    fr: {
        welcome: "Bienvenue sur QuizWorld !",
        description: "Teste tes connaissances, relève des défis et découvre le monde grâce aux quiz.",
        start: "Commencer à jouer",
        categories: "Choisis ta catégorie",
        geography: "🌍 Géographie",
        science: "🔬 Sciences",
        history: "📚 Histoire",
        technology: "💻 Technologie",
        arts: "🎨 Arts et culture",
        general: "🧠 Culture générale",
        question: "Question",
        time: "Temps restant",
        finished: "Quiz terminé ! 🎉",
        score: "Ton score",
        thanks: "Merci d'avoir joué à QuizWorld !",
        replay: "Rejouer"
    },
    en: {
        welcome: "Welcome to QuizWorld!",
        description: "Test your knowledge, take challenges and discover the world through quizzes.",
        start: "Start playing",
        categories: "Choose your category",
        geography: "🌍 Geography",
        science: "🔬 Science",
        history: "📚 History",
        technology: "💻 Technology",
        arts: "🎨 Arts and culture",
        general: "🧠 General knowledge",
        question: "Question",
        time: "Time remaining",
        finished: "Quiz completed! 🎉",
        score: "Your score",
        thanks: "Thank you for playing QuizWorld!",
        replay: "Play again"
    },
    es: {
        welcome: "¡Bienvenido a QuizWorld!",
        description: "Pon a prueba tus conocimientos y descubre el mundo.",
        start: "Comenzar a jugar",
        categories: "Elige tu categoría",
        geography: "🌍 Geografía",
        science: "🔬 Ciencias",
        history: "📚 Historia",
        technology: "💻 Tecnología",
        arts: "🎨 Arte y cultura",
        general: "🧠 Cultura general",
        question: "Pregunta",
        time: "Tiempo restante",
        finished: "¡Juego terminado! 🎉",
        score: "Tu puntuación",
        thanks: "¡Gracias por jugar a QuizWorld!",
        replay: "Volver a jugar"
    },
    pt: {
        welcome: "Bem-vindo ao QuizWorld!",
        description: "Teste seus conhecimentos e descubra o mundo.",
        start: "Começar a jogar",
        categories: "Escolha sua categoria",
        geography: "🌍 Geografia",
        science: "🔬 Ciências",
        history: "📚 História",
        technology: "💻 Tecnologia",
        arts: "🎨 Arte e cultura",
        general: "🧠 Conhecimentos gerais",
        question: "Pergunta",
        time: "Tempo restante",
        finished: "Quiz concluído! 🎉",
        score: "Sua pontuação",
        thanks: "Obrigado por jogar QuizWorld!",
        replay: "Jogar novamente"
    },
    ar: {
        welcome: "مرحبًا بك في QuizWorld!",
        description: "اختبر معلوماتك واكتشف العالم من خلال الاختبارات.",
        start: "ابدأ اللعب",
        categories: "اختر فئتك",
        geography: "🌍 الجغرافيا",
        science: "🔬 العلوم",
        history: "📚 التاريخ",
        technology: "💻 التكنولوجيا",
        arts: "🎨 الفنون والثقافة",
        general: "🧠 الثقافة العامة",
        question: "السؤال",
        time: "الوقت المتبقي",
        finished: "انتهى الاختبار! 🎉",
        score: "نتيجتك",
        thanks: "شكرًا للعب QuizWorld!",
        replay: "العب مرة أخرى"
    },
    zh: {
        welcome: "欢迎来到 QuizWorld！",
        description: "测试你的知识，通过问答探索世界。",
        start: "开始游戏",
        categories: "选择你的类别",
        geography: "🌍 地理",
        science: "🔬 科学",
        history: "📚 历史",
        technology: "💻 科技",
        arts: "🎨 艺术与文化",
        general: "🧠 常识",
        question: "问题",
        time: "剩余时间",
        finished: "答题结束！🎉",
        score: "你的分数",
        thanks: "感谢你玩 QuizWorld！",
        replay: "再玩一次"
    }
};

const questionBank = {
    fr: [
        {
            question: "Quelle est la capitale du Canada ?",
            answers: ["Toronto", "Ottawa", "Montréal", "Vancouver"],
            correct: 1
        },
        {
            question: "Quelle est la plus grande planète du système solaire ?",
            answers: ["Mars", "Terre", "Jupiter", "Vénus"],
            correct: 2
        },
        {
            question: "Combien de continents compte-t-on généralement ?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Qui a peint la Joconde ?",
            answers: ["Pablo Picasso", "Léonard de Vinci", "Van Gogh", "Michel-Ange"],
            correct: 1
        },
        {
            question: "Quel est le symbole chimique de l'eau ?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ]
};

const questionTranslations = {
    en: [
        {
            question: "What is the capital of Canada?",
            answers: ["Toronto", "Ottawa", "Montreal", "Vancouver"],
            correct: 1
        },
        {
            question: "What is the largest planet in the Solar System?",
            answers: ["Mars", "Earth", "Jupiter", "Venus"],
            correct: 2
        },
        {
            question: "How many continents are generally recognized?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Who painted the Mona Lisa?",
            answers: ["Pablo Picasso", "Leonardo da Vinci", "Van Gogh", "Michelangelo"],
            correct: 1
        },
        {
            question: "What is the chemical formula for water?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ],
    es: [
        {
            question: "¿Cuál es la capital de Canadá?",
            answers: ["Toronto", "Ottawa", "Montreal", "Vancouver"],
            correct: 1
        },
        {
            question: "¿Cuál es el planeta más grande del sistema solar?",
            answers: ["Marte", "Tierra", "Júpiter", "Venus"],
            correct: 2
        },
        {
            question: "¿Cuántos continentes se reconocen generalmente?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "¿Quién pintó la Mona Lisa?",
            answers: ["Pablo Picasso", "Leonardo da Vinci", "Van Gogh", "Miguel Ángel"],
            correct: 1
        },
        {
            question: "¿Cuál es la fórmula química del agua?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ],
    pt: [
        {
            question: "Qual é a capital do Canadá?",
            answers: ["Toronto", "Ottawa", "Montreal", "Vancouver"],
            correct: 1
        },
        {
            question: "Qual é o maior planeta do sistema solar?",
            answers: ["Marte", "Terra", "Júpiter", "Vênus"],
            correct: 2
        },
        {
            question: "Quantos continentes são geralmente reconhecidos?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Quem pintou a Mona Lisa?",
            answers: ["Pablo Picasso", "Leonardo da Vinci", "Van Gogh", "Michelangelo"],
            correct: 1
        },
        {
            question: "Qual é a fórmula química da água?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ],
    ar: [
        {
            question: "ما هي عاصمة كندا؟",
            answers: ["تورونتو", "أوتاوا", "مونتريال", "فانكوفر"],
            correct: 1
        },
        {
            question: "ما هو أكبر كوكب في النظام الشمسي؟",
            answers: ["المريخ", "الأرض", "المشتري", "الزهرة"],
            correct: 2
        },
        {
            question: "كم عدد القارات المعترف بها عمومًا؟",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "من رسم الموناليزا؟",
            answers: ["بابلو بيكاسو", "ليوناردو دا فينشي", "فان غوخ", "مايكل أنجلو"],
            correct: 1
        },
        {
            question: "ما هي الصيغة الكيميائية للماء؟",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ],
    zh: [
        {
            question: "加拿大的首都是哪里？",
            answers: ["多伦多", "渥太华", "蒙特利尔", "温哥华"],
            correct: 1
        },
        {
            question: "太阳系中最大的行星是什么？",
            answers: ["火星", "地球", "木星", "金星"],
            correct: 2
        },
        {
            question: "通常认为地球有几个大洲？",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "谁画了《蒙娜丽莎》？",
            answers: ["毕加索", "达芬奇", "梵高", "米开朗基罗"],
            correct: 1
        },
        {
            question: "水的化学式是什么？",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ]
};

const categoryQuestions = {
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
            question: "Dans quel continent se trouve le Kenya ?",
            answers: ["Asie", "Afrique", "Europe", "Amérique"],
            correct: 1
        }
    ],

    science: [
        {
            question: "Quelle planète est surnommée la planète rouge ?",
            answers: ["Mars", "Jupiter", "Vénus", "Saturne"],
            correct: 0
        },
        {
            question: "Quel organe pompe le sang ?",
            answers: ["Poumon", "Cerveau", "Cœur", "Foie"],
            correct: 2
        },
        {
            question: "Quel gaz les plantes absorbent-elles principalement ?",
            answers: ["Oxygène", "Dioxyde de carbone", "Azote", "Hydrogène"],
            correct: 1
        }
    ],

    history: [
        {
            question: "En quelle année a commencé la Révolution française ?",
            answers: ["1789", "1815", "1914", "1776"],
            correct: 0
        },
        {
            question: "Qui fut le premier empereur romain ?",
            answers: ["Jules César", "Auguste", "Néron", "Trajan"],
            correct: 1
        },
        {
            question: "Quelle civilisation a construit les pyramides de Gizeh ?",
            answers: ["Grecs", "Romains", "Égyptiens", "Mayas"],
            correct: 2
        }
    ],

    technology: [
        {
            question: "Que signifie HTML ?",
            answers: [
                "HyperText Markup Language",
                "High Technology Modern Language",
                "Home Tool Markup Language",
                "Hyper Transfer Machine Language"
            ],
            correct: 0
        },
        {
            question: "Qui a fondé Microsoft avec Paul Allen ?",
            answers: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
            correct: 1
        },
        {
            question: "Quel langage est utilisé pour rendre une page web interactive ?",
            answers: ["JavaScript", "HTML uniquement", "SQL", "XML"],
            correct: 0
        }
    ],

    arts: [
        {
            question: "Qui a peint La Nuit étoilée ?",
            answers: ["Van Gogh", "Picasso", "Monet", "Da Vinci"],
            correct: 0
        },
        {
            question: "Quel instrument possède généralement 88 touches ?",
            answers: ["Guitare", "Piano", "Violon", "Flûte"],
            correct: 1
        },
        {
            question: "Dans quel pays est né Pablo Picasso ?",
            answers: ["France", "Italie", "Espagne", "Portugal"],
            correct: 2
        }
    ],

    general: [
        {
            question: "Quelle est la capitale du Canada ?",
            answers: ["Toronto", "Ottawa", "Montréal", "Vancouver"],
            correct: 1
        },
        {
            question: "Combien de continents compte-t-on généralement ?",
            answers: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "Quel est le symbole chimique de l'eau ?",
            answers: ["CO2", "O2", "H2O", "NaCl"],
            correct: 2
        }
    ]
};

let currentLanguage = "fr";
let selectedCategory = "general";
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startButton = document.getElementById("start-button");
const languageSelect = document.getElementById("language");
const welcomeSection = document.querySelector(".welcome");
const categoriesSection = document.querySelector(".categories");


function getQuestions() {
    if (currentLanguage === "fr") {
        return categoryQuestions[selectedCategory];
    }

    return questionTranslations[currentLanguage];
}

function updateLanguage() {
    currentLanguage = languageSelect.value;
    const t = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    if (welcomeSection.querySelector("#start-button")) {
        welcomeSection.querySelector("h2").textContent = t.welcome;
        welcomeSection.querySelector("p").textContent = t.description;
        welcomeSection.querySelector("#start-button").textContent = t.start;
    }

    const categoryTitle = categoriesSection.querySelector("h2");
    categoryTitle.textContent = t.categories;

    const categoryButtons = categoriesSection.querySelectorAll("button");
    const categoryLabels = [
        t.geography, t.science, t.history,
        t.technology, t.arts, t.general
    ];

    categoryButtons.forEach((button, index) => {
        button.textContent = categoryLabels[index];
    });
}

function startQuiz(category = selectedCategory) {
    selectedCategory = category;
    currentQuestion = 0;
    score = 0;

    welcomeSection.innerHTML = `
        <h2>${translations[currentLanguage].welcome}</h2>
        <p>${translations[currentLanguage].description}</p>
        <div id="quiz-area"></div>
    `;

    categoriesSection.style.display = "none";
    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    timeLeft = 15;

    const t = translations[currentLanguage];
    const questionData = getQuestions()[currentQuestion];
    const quizArea = document.getElementById("quiz-area");

    quizArea.innerHTML = `
        <h3>${questionData.question}</h3>
        <p>${t.question} ${currentQuestion + 1} / ${getQuestions().length}</p>
        <p>${t.time} : <span id="timer">15</span> s</p>
        <div id="answers">
            ${questionData.answers.map((answer, index) => `
                <button class="answer-button" data-index="${index}">
                    ${answer}
                </button>
            `).join("")}
        </div>
    `;

    document.querySelectorAll(".answer-button").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(Number(button.dataset.index));
        });
    });

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(answerIndex) {
    clearInterval(timer);

    if (answerIndex === getQuestions()[currentQuestion].correct) {
        score += 10;
    }

    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < getQuestions().length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const t = translations[currentLanguage];

    welcomeSection.innerHTML = `
        <h2>${t.finished}</h2>
        <p>${t.score} : ${score} / 50</p>
        <p>${t.thanks}</p>
        <button id="restart-button">${t.replay}</button>
    `;

    document.getElementById("restart-button")
        .addEventListener("click", startQuiz);
}

languageSelect.addEventListener("change", updateLanguage);
startButton.addEventListener("click", startQuiz);

updateLanguage();

const categoryButtons = document.querySelectorAll(".category-list button");

const categoryKeys = [
    "geography",
    "science",
    "history",
    "technology",
    "arts",
    "general"
];

categoryButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        startQuiz(categoryKeys[index]);
    });
});
