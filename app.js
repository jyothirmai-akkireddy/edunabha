// Elements
const topBar = document.getElementById('top-bar');
const themeToggle = document.getElementById('theme-toggle');

const loginSection = document.getElementById('login-section');
const studentDashboard = document.getElementById('student-dashboard');
const teacherDashboard = document.getElementById('teacher-dashboard');

const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginErrorDiv = document.getElementById('login-error');

const modulesDiv = document.getElementById('modules');
const lessonsSection = document.getElementById('lessons-section');
const lessonListDiv = document.getElementById('lesson-list');

const contentTabs = document.getElementById('content-tabs');
const contentTabButtons = document.querySelectorAll('.content-tab-btn');
const lessonTextSection = document.getElementById('lesson-text');
const videoSection = document.getElementById('video');
const videoPlayer = document.getElementById('video-player');
const videoSource = document.getElementById('video-source');
const quizSection = document.getElementById('quiz');
const quizQuestionDiv = document.getElementById('quiz-question');
const quizOptionsDiv = document.getElementById('quiz-options');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');

const voiceStatus = document.getElementById('voice-status');
const voiceStartBtn = document.getElementById('voice-start-btn');

const logoutBtnStudent = document.getElementById('logout-btn-student');
const logoutBtnTeacher = document.getElementById('logout-btn-teacher');

const roleButtons = document.querySelectorAll('.role-btn');

// State
let selectedRole = 'student';
let currentModule = null;
let currentLessonIndex = null;
let currentQuestionIndex = 0;
let score = 0;
let recognition = null;

// Content Data
const CONTENT = {
  math: {
    video: "assets/math.mp4",
    lessons: [
      {
        title: "Basic Arithmetic",
        text: [
          "Arithmetic is the branch of mathematics that deals with numbers and the basic operations: addition, subtraction, multiplication, and division.",
          "It forms the foundation for all higher-level math learning and everyday counting.",
          "Understanding basic arithmetic allows one to solve real-world problems involving quantities.",
          "Mastery of arithmetic is essential before moving into algebra and geometry."
        ],
        quiz: [
          { question: "What is 5 + 3?", options: ["7", "8", "9", "6"], answer: 1 },
          { question: "7 - 2 = ?", options: ["6", "5", "4", "3"], answer: 1 },
          { question: "3 x 4 = ?", options: ["12", "7", "10", "14"], answer: 0 },
          { question: "12 / 3 = ?", options: ["4", "5", "6", "3"], answer: 0 },
          { question: "Which is an even number?", options: ["1", "2", "3", "9"], answer: 1 }
        ]
      },
      {
        title: "Fractions",
        text: [
          "Fractions represent parts of a whole or a division of quantities.",
          "They are written as one number over another, such as 1/2 or 3/4.",
          "Understanding fractions is important for measurements, cooking, and dividing objects.",
          "Operations with fractions include addition, subtraction, multiplication, and division.",
          "Real-life examples include cutting a cake into slices or measuring ingredients."
        ],
        quiz: [
          { question: "What is 1/2 + 1/2?", options: ["1", "2", "1/4", "3/4"], answer: 0 },
          { question: "Which is larger? 2/3 or 3/4?", options: ["2/3", "3/4"], answer: 1 },
          { question: "Multiply: 1/3 x 3/4", options: ["1/4", "1/3", "1/2", "3/4"], answer: 0 },
          { question: "Simplify fraction 4/8", options: ["1/2", "4/8", "2/4", "3/5"], answer: 0 },
          { question: "Which is a proper fraction?", options: ["5/4", "3/2", "2/5", "9/7"], answer: 2 }
        ]
      },
      {
        title: "Decimals",
        text: [
          "Decimals are another way to represent fractions or parts of a whole.",
          "They use a decimal point to separate whole numbers from fractional parts.",
          "Decimals are widely used in money, measurements, and scientific data.",
          "Adding and subtracting decimals follow similar rules as whole numbers.",
          "Converting fractions to decimals and vice versa is a key skill."
        ],
        quiz: [
          { question: "What is 0.5 + 0.3?", options: ["0.8", "0.7", "1", "0.9"], answer: 0 },
          { question: "Which is bigger? 0.25 or 0.3?", options: ["0.25", "0.3"], answer: 1 },
          { question: "Convert 1/4 to decimal", options: ["0.25", "0.4", "0.5", "0.1"], answer: 0 },
          { question: "Subtract 0.7 - 0.2", options: ["0.5", "0.6", "0.4", "0.3"], answer: 0 },
          { question: "Decimal of 3/10 is?", options: ["0.3", "0.03", "3", "0.33"], answer: 0 }
        ]
      },
      {
        title: "Percentages",
        text: [
          "Percentages represent parts per hundred and are used to express ratios.",
          "They are used widely in discounts, statistics, and probability.",
          "Calculating percentages helps in understanding changes in data values.",
          "Percentage increase and decrease are important in finance and business.",
          "Understanding the relationship between fractions, decimals, and percentages is critical."
        ],
        quiz: [
          { question: "What is 50% of 100?", options: ["50", "25", "75", "100"], answer: 0 },
          { question: "Convert 0.2 to percentage.", options: ["20%", "2%", "200%", "0.2%"], answer: 0 },
          { question: "Increase 100 by 10%", options: ["110", "90", "120", "100"], answer: 0 },
          { question: "Decrease 80 by 25%", options: ["60", "65", "70", "55"], answer: 0 },
          { question: "50% is how many fractions?", options: ["1/2", "1/4", "1/5", "1/3"], answer: 0 }
        ]
      },
      {
        title: "Basic Algebra",
        text: [
          "Algebra introduces the use of symbols to represent numbers and relationships.",
          "It forms the basis for advanced math topics such as calculus.",
          "Solving algebraic expressions involves finding the value of unknowns.",
          "Expressions include variables, constants, coefficients, and operators.",
          "Understanding algebra is key for problem solving in science and engineering."
        ],
        quiz: [
          { question: "Solve x + 3 = 7, x = ?", options: ["5", "4", "3", "2"], answer: 1 },
          { question: "Simplify: 3x + 2x", options: ["5x", "6x", "1x", "2x"], answer: 0 },
          { question: "What is coefficient in 4x? ", options: ["4", "x", "1", "0"], answer: 0 },
          { question: "5x = 20, x = ?", options: ["4", "5", "6", "3"], answer: 0 },
          { question: "Is x a variable?", options: ["Yes", "No"], answer: 0 }
        ]
      }
    ]
  },

  science: {
    video: "assets/science.mp4",
    lessons: [
      {
        title: "Basics of Biology",
        text: [
          "Biology is the study of living organisms and life processes.",
          "It includes studying different life forms, their structure, and functions.",
          "Understanding cell theory is fundamental in biology.",
          "Life cycles, genetics, and ecosystems are central biology topics."
        ],
        quiz: [
          { question: "What is the basic unit of life?", options: ["Cell", "Atom", "Molecule", "Organ"], answer: 0 },
          { question: "Plants make food using?", options: ["Photosynthesis", "Respiration", "Digestion", "Evaporation"], answer: 0 },
          { question: "DNA stores?", options: ["Genetic information", "Energy", "Water", "Heat"], answer: 0 },
          { question: "Humans belong to which kingdom?", options: ["Animalia", "Plantae", "Fungi", "Protista"], answer: 0 },
          { question: "Which one is a mammal?", options: ["Elephant", "Shark", "Snake", "Frog"], answer: 0 }
        ]
      },
      // add 4 more lessons with texts & quizzes similarly...
      {
        title: "Basics of Physics",
        text: [
          "Physics studies matter, energy, and their interactions.",
          "Understanding forces, motion, and energy conservation are key.",
          "Newton's laws describe how objects move.",
          "Electricity and magnetism are important physics fields."
        ],
        quiz: [
          { question: "Force = Mass x ?", options: ["Acceleration", "Speed", "Velocity", "Time"], answer: 0 },
          { question: "Speed of light approx?", options: ["3x10^8 m/s", "3x10^6 m/s", "3x10^5 m/s", "3x10^7 m/s"], answer: 0 },
          { question: "Unit of energy?", options: ["Joule", "Newton", "Watt", "Tesla"], answer: 0 },
          { question: "Gravity pulls objects?", options: ["Down", "Up", "Sideways", "None"], answer: 0 },
          { question: "An object in motion stays in motion unless?", options: ["Force acts", "Stopped", "Rested", "Balanced"], answer: 0 }
        ]
      },
      {
        title: "Basics of Chemistry",
        text: [
          "Chemistry studies the nature and interactions of matter.",
          "Atoms and molecules form the basic building blocks.",
          "Chemical reactions involve rearrangement of atoms.",
          "Understanding elements and compounds is fundamental."
        ],
        quiz: [
          { question: "Element is made of?", options: ["Atoms", "Molecules", "Compounds", "Mixtures"], answer: 0 },
          { question: "Water formula?", options: ["H2O", "O2", "CO2", "NaCl"], answer: 0 },
          { question: "Acids taste?", options: ["Sour", "Sweet", "Bitter", "Salty"], answer: 0 },
          { question: "pH less than 7 means?", options: ["Acidic", "Neutral", "Basic", "Alkaline"], answer: 0 },
          { question: "NaCl is?", options: ["Salt", "Sugar", "Acid", "Base"], answer: 0 }
        ]
      },
      {
        title: "Human Body Basics",
        text: [
          "The human body consists of many organ systems.",
          "The circulatory system pumps blood and nutrients.",
          "The respiratory system exchanges gases.",
          "The nervous system controls functions."
        ],
        quiz: [
          { question: "Heart pumps?", options: ["Blood", "Air", "Food", "Water"], answer: 0 },
          { question: "Lungs help in?", options: ["Breathing", "Digestion", "Circulation", "Excretion"], answer: 0 },
          { question: "Brain controls?", options: ["Nervous", "Digestive", "Respiratory", "Muscular"], answer: 0 },
          { question: "Red blood cells carry?", options: ["Oxygen", "Carbon dioxide", "Water", "Sugar"], answer: 0 },
          { question: "Strong bones made of?", options: ["Calcium", "Iron", "Vitamin C", "Protein"], answer: 0 }
        ]
      },
      {
        title: "Earth Science",
        text: [
          "Earth science studies the Earth and its atmosphere.",
          "It includes geology, meteorology, and oceanography.",
          "Understanding weather and natural resources is vital.",
          "Climate change is a current important topic."
        ],
        quiz: [
          { question: "Earth’s core is mainly?", options: ["Iron", "Oxygen", "Water", "Silicon"], answer: 0 },
          { question: "Weather is?", options: ["Daily atmospheric conditions", "Climate", "Ocean currents", "Sunlight"], answer: 0 },
          { question: "Rocks are studied in?", options: ["Geology", "Biology", "Chemistry", "Physics"], answer: 0 },
          { question: "Ocean covers approx?", options: ["71%", "50%", "35%", "90%"], answer: 0 },
          { question: "Greenhouse gases?", options: ["Trap heat", "Cool atmosphere", "Absorb water", "Create wind"], answer: 0 }
        ]
      }
    ]
  },

  // Similarly English and Punjabi subjects with lessons & quizzes
  english: {
    video: "assets/english.mp4",
    lessons: [
      {
        title: "Introduction to English Grammar",
        text: [
          "English grammar is the set of structural rules governing the composition of clauses, phrases, and words.",
          "A good grasp of grammar helps in writing and speaking clearly.",
          "The basics include parts of speech, tenses, and sentence structure.",
          "Grammar rules are essential for effective communication."
        ],
        quiz: [
          { question: "Verb is?", options: ["Action word", "Thing", "Place", "Person"], answer: 0 },
          { question: "Plural of 'child'?", options: ["Children", "Childs", "Childes", "Child"], answer: 0 },
          { question: "Correct past tense: run?", options: ["Ran", "Runed", "Runned", "Running"], answer: 0 },
          { question: "Adjective modifies?", options: ["Noun", "Verb", "Adverb", "Preposition"], answer: 0 },
          { question: "Antonym of 'quick'?", options: ["Slow", "Fast", "Sharp", "Bright"], answer: 0 }
        ]
      },
      {
        title: "Building Vocabulary",
        text: [
          "Building a rich vocabulary aids in better writing and reading.",
          "Learning synonyms, antonyms, and homonyms enhances word power.",
          "Regular reading and note-taking help in vocabulary retention.",
          "Contextual usage improves understanding of new words."
        ],
        quiz: [
          { question: "Synonym of 'happy'?", options: ["Joyful", "Sad", "Angry", "Tired"], answer: 0 },
          { question: "Word meaning opposite?", options: ["Antonym", "Synonym", "Homonym", "Prefix"], answer: 0 },
          { question: "The word 'bark' is?", options: ["Homonym", "Synonym", "Antonym", "Prefix"], answer: 0 },
          { question: "A good way to learn vocabulary?", options: ["Reading", "Sleeping", "Watching TV", "Eating"], answer: 0 },
          { question: "Antonym of 'big'?", options: ["Small", "Large", "Tall", "Heavy"], answer: 0 }
        ]
      },
      {
        title: "Sentence Structure",
        text: [
          "Sentences are made up of subjects and predicates.",
          "Understanding sentence types helps in effective writing.",
          "Simple, compound, and complex sentences form the bases.",
          "Proper punctuation is necessary for sentence clarity."
        ],
        quiz: [
          { question: "Subject of sentence: I go home.", options: ["I", "go", "home", "None"], answer: 0 },
          { question: "Sentence with two independent clauses?", options: ["Compound", "Simple", "Complex", "Fragment"], answer: 0 },
          { question: "Proper end punctuation?", options: [".", "!", ",", ":"], answer: 0 },
          { question: "Predicate contains?", options: ["Verb", "Noun", "Adjective", "Adverb"], answer: 0 },
          { question: "Example of complex sentence?", options: ["Although it rained, we went out.", "I ate.", "He runs and jumps.", "Go!"], answer: 0 }
        ]
      },
      {
        title: "Reading Comprehension",
        text: [
          "Reading comprehension means understanding what you read.",
          "It involves vocabulary knowledge, fluency, and critical thinking.",
          "Practice reading daily to improve comprehension skills.",
          "Asking questions about the text deepens understanding."
        ],
        quiz: [
          { question: "Main idea is?", options: ["Central thought", "Detail", "Name", "Date"], answer: 0 },
          { question: "Supporting detail?", options: ["Evidence", "Main idea", "Summary", "Author"], answer: 0 },
          { question: "Infer means?", options: ["Guess", "Know", "Forget", "Write"], answer: 0 },
          { question: "Comprehension skill?", options: ["Understanding", "Ignoring", "Resting", "Skipping"], answer: 0 },
          { question: "Question about text?", options: ["Why", "Who", "How", "All"], answer: 3 }
        ]
      },
      {
        title: "Writing Skills",
        text: [
          "Good writing starts with clear ideas and organization.",
          "Practice different styles: narrative, persuasive, descriptive.",
          "Use correct grammar and punctuation.",
          "Edit and revise for clarity and correctness."
        ],
        quiz: [
          { question: "Beginning of essay is?", options: ["Introduction", "Body", "Conclusion", "Title"], answer: 0 },
          { question: "Persuasive writing aims to?", options: ["Convince", "Inform", "Describe", "Narrate"], answer: 0 },
          { question: "Final step in writing?", options: ["Editing", "Brainstorming", "Writing", "Outlining"], answer: 0 },
          { question: "Correct punctuation example?", options: ["He said, 'Hello'.", "He said 'Hello'.", "He said 'Hello'.", "He said Hello"], answer: 0 },
          { question: "Use of commas is for?", options: ["Separating ideas", "Ending sentence", "Starting sentence", "Counting words"], answer: 0 }
        ]
      }
    ]
  },

  punjabi: {
    video: "assets/punjabi.mp4",
    lessons: [
      {
        title: "ਪੰਜਾਬੀ ਬਿਆਕਰਨ ਦਾ ਮੁੱਢਲਾ ਪਰਿਚਯ",
        text: [
          "ਪੰਜਾਬੀ ਬਿਆਕਰਨ ਭਾਸ਼ਾ ਹੋਣ ਦੇ ਨਿਯਮਾਂ ਦਾ ਸੰਗ੍ਰਹਿਤ ਸੈੱਟ ਹੈ।",
          "ਇਹ ਵਾਕਾਂਸ਼ਾਂ ਅਤੇ ਸ਼ਬਦਾਂ ਦੀ ਬਣਤਰ ਨੂੰ ਸਮਝਾਉਂਦਾ ਹੈ।",
          "ਬਿਆਕਰਨ ਸਿੱਖਣਾ ਬੋਲੀ ਸਪਸ਼ਟ ਕਰਨ ਅਤੇ ਲਿਖਣ ਲਈ ਜ਼ਰੂਰੀ ਹੈ।",
          "ਇਸ ਨਾਲ ਸਹੀ ਗ੍ਰਾਮਰ ਦੀ ਜਾਣਕਾਰੀ ਮਿਲਦੀ ਹੈ।"
        ],
        quiz: [
          { question: "ਕ੍ਰਿਆ ਕੀ ਹੈ?", options: ["ਕਾਰਵਾਈ ਵਾਲਾ ਸ਼ਬਦ", "ਸਤਿਮ", "ਜਗ੍ਹਾ", "ਮਨੁੱਖ"], answer: 0 },
          { question: "ਪਲੂਰਲ ਦਾ ਅਰਥ ਕੀ ਹੈ?", options: ["ਬਹੁਵਚਨ", "ਇਕਵਚਨ", "ਅਕਵਚਨ", "ਕੋਈ ਨਹੀਂ"], answer: 0 },
          { question: "ਤਿੰਨ ਦੇ ਗੁਣਾ ਕੀ ਹੁੰਦੇ ਹਨ?", options: ["ਗੁਣਾ", "ਭਾਗ", "ਚਰਮ", "ਸੰਕਲਪ"], answer: 0 },
          { question: "ਗਾਇਨ ਦਾ ਅਰਥ?", options: ["ਬਕਰੀ", "ਬਿੱਲੀ", "ਕੁੱਤਾ", "ਮੁਰਗੀ"], answer: 0 },
          { question: "ਸੁਰਜ ਦੀ ਰੰਗ ਕੀ ਹੈ?", options: ["ਪੀਲਾ", "ਲਾਲ", "ਨੀਲਾ", "ਸਫ਼ੈਦ"], answer: 0 }
        ]
      },
      {
        title: "ਪੰਜਾਬੀ ਸ਼ਬਦਾਵਲੀ ਵਧਾਉਣਾ",
        text: [
          "ਸੋਚ-ਵਿਚਾਰ ਨਾਲ ਸ਼ਬਦ ਸਿੱਖੋ।",
          "ਸ਼ਬਦਾਂ ਦੇ ਪਰਸਿਪਥ ਤੇ ਮਾਇਨੇ ਨੂੰ ਸਮਝੋ।",
          "ਇਹ ਸ਼ਬਦ ਲਿਖਣ ਤੇ ਬੋਲਣ ਵਿੱਚ ਬਿਹਤਰੀ ਲਈ ਜਰੂਰੀ ਹੈ।",
          "ਚੰਗੇ ਸ਼ਬਦ-ਕੋਸ਼ ਦੀ ਵਰਤੋਂ ਸਿੱਖੋ।"
        ],
        quiz: [
          { question: "ਖੁਸ਼ੀ ਦਾ ਪਰਸਪਦ ਕੀ ਹੈ?", options: ["ਸੰਤੁਸ਼ਟ", "ਦੁੱਖੀ", "ਰੋਣਾ", "ਖੁਸ਼"], answer: 0 },
          { question: "ਵਿਰੋਧੀ ਸ਼ਬਦ?", options: ["ਉਲਟਾ", "ਇੱਕੋ", "ਵੱਡਾ", "ਛੋਟਾ"], answer: 0 },
          { question: "ਪਾਠ ਕਿਵੇਂ ਸਿੱਖੋ?", options: ["ਪੜ੍ਹ ਕੇ", "ਸੋ ਕੇ", "ਖੇਡ ਕੇ", "ਖਾਣ ਕੇ"], answer: 0 },
          { question: "ਸੰਗੀਤ ਦਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?", options: ["ਸੁਰ", "ਸ਼ਬਦ", "ਗੀਤ", "ਸੰਗਤ"], answer: 0 },
          { question: "ਅਕਸਰ ਵਰਤਣ ਵਾਲਾ ਸ਼ਬਦ ਹੈ?", options: ["ਹਰ", "ਕਦੇ", "ਕਦੇ ਨਾ", "ਸਦਮੇ"], answer: 0 }
        ]
      },
      {
        title: "ਵਾਕ ਬਣਾੳਣ ਦੀ ਵਿਧੀ",
        text: [
          "ਸੰਯੁਕਤ ਵਾਕ ਬਣਾਓ।",
          "ਵੱਖ-ਵੱਖ ਸਮੇਂ ਦੇ ਵਰਤੋਂ ਵਿਚ ਤਫ਼ਰੀਕ ਕਰੋ।",
          "ਛੋਟੇ ਅਤੇ ਵੱਡੇ ਵਾਕ ਨੂੰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸਮਝੋ।",
          "ਵਿਣਯਾ ਵਾਕਾਂ ਨੂੰ ਸਹੀ ਤਰੀਕੇ ਨਾਲ ਬਣਾਓ।"
        ],
        quiz: [
          { question: "ਮੈਂ ਸ਼ਬਦ ਕਿਸ ਤਰ੍ਹਾਂ ਵਰਤਾਂ?", options: ["ਸਹੀ", "ਗਲਤ", "ਪੂਰਾ ਨਹੀਂ", "ਲੰਬਾ"], answer: 0 },
          { question: "ਵਾਕਬੰਦੀ ਕੀ ਹੈ?", options: ["ਵਾਕ ਬਣਾਉਣਾ", "ਸ਼ਬਦ", "ਆਵਾਜ਼", "ਤਬਦੀਲੀ"], answer: 0 },
          { question: "ਵਧੀਆ ਲਿਖਾਈ ਲਈ?", options: ["ਮਹਨਤ", "ਆਰਾਮ", "ਨੀਂਦ", "ਖੇਡ"], answer: 0 },
          { question: "ਵਾਕਾਂ ਵਿੱਚ ਪੂਰਨ ਵਚਨ?", options: ["ਹਾਂ", "ਨਾ", "ਕਦੇ", "ਕੋਈ ਨਹੀਂ"], answer: 0 },
          { question: "ਵਾਕਾਂ ਵਿੱਚ ਸਰਵਨਾਮ?", options: ["ਉਹ", "ਇਹ", "ਆਪ", "ਸਾਰਾ"], answer: 0 }
        ]
      },
      {
        title: "ਇੰਗਲਿਸ਼ ਸ਼ਬਦਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ",
        text: [
          "ਇੰਗਲਿਸ਼ ਵਿੱਚ ਸਬਦਾ ਦੀ ਵਿਭਿੰਨ ਕਿਸਮਾਂ ਨੂੰ ਸਮਝੋ।",
          "ਵਿਸ਼ੇਸ਼ਣ, ਕ੍ਰਿਆਵਿਸ਼ੇਸ਼ਣ ਅਤੇ ਸਹਾਇਕ ਸ਼ਬਦ ਬਾਰੇ ਜਾਣੋ।",
          "ਭਾਸ਼ਾ ਦੀ ਸਹੀ ਵਰਤੋਂ ਲਈ ਟਿੱਪਣੀਆਂ ਬਣਾਓ।",
          "ਵਿਸ਼ੇਸ਼ਣਾਂ ਦੀ ਤਰਤੀਬ ਤੇ ਸਹੀ ਪਲੇਸਮੈਂਟ ਸਮਝੋ।"
        ],
        quiz: [
          { question: "ਵਿਸ਼ੇਸ਼ਣ ਕਿਹੜਾ ਹੈ?", options: ["ਬੜਾ", "ਜੌਨ", "ਦੌੜ", "ਕੁੱਤਾ"], answer: 0 },
          { question: "ਕ੍ਰਿਆਵਿਸ਼ੇਸ਼ਣ?", options: ["ਤੇਜ਼ੀ ਨਾਲ", "ਝਾੜੂ", "ਲਿਖਣਾ", "ਕਮਰਾ"], answer: 0 },
          { question: "ਸਹਾਇਕ ਸ਼ਬਦ?", options: ["ਹੈ", "ਵਿਚ", "ਉੱਤੇ", "ਸਭ"], answer: 2 },
          { question: "ਵਾਕਾਂ ਵਿੱਚ ਕ੍ਰਿਆ?", options: ["ਭੱਜਣਾ", "ਪੰਜਾ", "ਗੱਡੀ", "ਚਿੱਠੀ"], answer: 0 },
          { question: "ਸਹੀ ਉਚਾਰਨ ਲਈ ਕਿਸਨੂੰ ਸੁਣੋ?", options: ["ਮਾਸਟਰ", "ਖੇਲ", "ਦੋਸਤ", "ਪਰਿਵਾਰ"], answer: 0 }
        ]
      },
      {
        title: "ਪੰਜਾਬੀ ਅੱਖਰਾਂ ਦੀ ਪਛਾਣ",
        text: [
          "ਪੰਜਾਬੀ ਅੱਖਰ ਲਿਪੀ ਗੁਰਮੁਖੀ ਦੇ ਅੰਸ਼ ਹਨ।",
          "ਹਰ ਅੱਖਰ ਦੀ ਆਪਣੀ ਉਚਾਰਣ ਅਤੇ ਲਿਖਾਈ ਹੁੰਦੀ ਹੈ।",
          "ਬੱਚਿਆਂ ਨੂੰ ਅੱਖਰ ਸਿੱਖਣਾ ਮੁੱਢਲਾ ਕਦਮ ਹੈ।",
          "ਸਹੀ ਲਿਖਾਈ ਲਈ ਅੱਖਰਾਂ ਦੀ ਪਛਾਣ ਜਰੂਰੀ ਹੈ।"
        ],
        quiz: [
          { question: "ਪਹਿਲਾ ਅੱਖਰ ਕਿਹੜਾ ਹੈ?", options: ["ਅ", "ਆ", "ਇ", "ਉ"], answer: 0 },
          { question: "ਅੱਖਰਾਂ ਦੀ ਗਿਣਤੀ?", options: ["35", "30", "40", "25"], answer: 0 },
          { question: "ਪੰਜਾਬੀ ਲਿਪੀ ਦਾ ਨਾਮ?", options: ["ਗੁਰਮੁਖੀ", "ਦਿਵਾਨਾਗਰੀ", "ਅਰਬੀ", "ਰੋਮਨ"], answer: 0 },
          { question: "ਅੱਖਰਾਂ ਦੀ ਲਿਖਤ?", options: ["ਸੱਜੇ ਤੋਂਖੱਬੇ", "ਖੱਬੇ ਤੋਂ ਸੱਜੇ", "ਉਪਰ ਤੋਂਨਿਚੇ", "ਨਿਚੇ ਤੋਂ ਉਪਰ"], answer: 0 },
          { question: "ਤਾੜੀ ਕੀ ਹੁੰਦੀ ਹੈ?", options: ["ਰਾਖੀ", "ਅੱਖਰ", "ਸ਼ਬਦ", "ਵਾਕ"], answer: 0 }
        ]
      }
    ]
  }
};

// Faculty easy access to current quiz questions
let currentQuizQuestions = [];

// Role Tab Button Logic
roleButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    roleButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedRole = btn.dataset.role;
  });
});

// Theme toggle and persistence
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  if(document.body.classList.contains('light-mode')){
    themeToggle.textContent = '🌞';
    localStorage.setItem('theme', 'light');
  }else{
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('theme') === 'light'){
    document.body.classList.add('light-mode');
    themeToggle.textContent = '🌞';
  } else {
    themeToggle.textContent = '🌙';
  }
});

// Login handling
loginBtn.onclick = () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    loginErrorDiv.textContent = 'Please enter username and password';
    return;
  }

  if (
    username === 'admin' &&
    password === 'admin'
  ) {
    loginErrorDiv.textContent = '';
    loginSection.classList.add('hidden');

    if (selectedRole === 'student') {
      studentDashboard.classList.remove('hidden');
      teacherDashboard.classList.add('hidden');
      prepareStudentDashboard();
    } else {
      teacherDashboard.classList.remove('hidden');
      studentDashboard.classList.add('hidden');
      prepareTeacherDashboard();
    }
  } else {
    loginErrorDiv.textContent = 'Invalid username or password';
  }
};

// Prepare student dashboard: reset
function prepareStudentDashboard(){
  clearLessonSelection();
  clearQuizUI();
  lessonsSection.classList.add('hidden');
  contentTabs.classList.add('hidden');
  currentModule = null;
  currentLessonIndex = null;
  currentQuestionIndex = 0;
  score = 0;
}

// Prepare teacher dashboard: initialize charts
function prepareTeacherDashboard(){
  createBarChart();
  createFlowChart();
}


// Module selection for student dashboard
modulesDiv.onclick = (e) => {
  if (e.target.classList.contains('module-btn')) {
    currentModule = e.target.dataset.module;
    loadLessonsForModule(currentModule);
  }
};

function loadLessonsForModule(module) {
  lessonsSection.classList.remove('hidden');
  contentTabs.classList.add('hidden');
  lessonListDiv.innerHTML = '';

  const lessons = CONTENT[module].lessons;
  lessons.forEach((lesson, idx) => {
    const lessonDiv = document.createElement('div');
    lessonDiv.classList.add('lesson-item');
    lessonDiv.textContent = lesson.title;
    lessonDiv.addEventListener('click', () => {
      setActiveLesson(idx);
    });
    lessonListDiv.appendChild(lessonDiv);
  });
  currentLessonIndex = null;
}

function setActiveLesson(idx) {
  currentLessonIndex = idx;

  // Highlight selection
  Array.from(lessonListDiv.children).forEach((child, i) => {
    child.classList.toggle('active', i === idx);
  });

  // Show content tabs and load lesson content
  contentTabs.classList.remove('hidden');
  switchContentTab('lesson-text');

  // Load lesson text
  const lesson = CONTENT[currentModule].lessons[idx];
  lessonTextSection.innerHTML = lesson.text.map(p => `<p>${p}</p>`).join('');

  // Load video source for subject only
  videoSource.src = CONTENT[currentModule].video;
  videoPlayer.load();

  // Load quiz questions for lesson
  currentQuizQuestions = lesson.quiz;
  currentQuestionIndex = 0;
  score = 0;
  loadQuizQuestion();
}

// Content tab switching
contentTabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    contentTabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    switchContentTab(btn.dataset.tab);
  });
});

function switchContentTab(tabName) {
  lessonTextSection.classList.toggle('hidden', tabName !== 'lesson-text');
  videoSection.classList.toggle('hidden', tabName !== 'video');
  quizSection.classList.toggle('hidden', tabName !== 'quiz');
}

// Quiz loading and UI
function loadQuizQuestion() {
  if(currentQuestionIndex >= currentQuizQuestions.length){
    quizQuestionDiv.textContent = `Quiz complete! Your score: ${score} / ${currentQuizQuestions.length}`;
    quizOptionsDiv.innerHTML = '';
    nextBtn.disabled = true;
    updateProgressBar(100);
    return;
  }
  const currentQ = currentQuizQuestions[currentQuestionIndex];
  quizQuestionDiv.textContent = currentQ.question;
  quizOptionsDiv.innerHTML = '';
  nextBtn.disabled = true;

  currentQ.options.forEach((option, idx) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.onclick = () => {
      if(idx === currentQ.answer){
        score++;
        btn.style.backgroundColor = 'var(--primary-color)';
      }else{
        btn.style.backgroundColor = 'red';
      }
      Array.from(quizOptionsDiv.children).forEach(b => b.disabled = true);
      nextBtn.disabled = false;
      updateProgressBar((currentQuestionIndex / currentQuizQuestions.length) * 100);
    };
    quizOptionsDiv.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  currentQuestionIndex++;
  loadQuizQuestion();
};

function updateProgressBar(percent){
  progressBar.innerHTML = `<div style="width:${percent}%;"></div>`;
}

function clearQuizUI(){
  quizQuestionDiv.textContent = '';
  quizOptionsDiv.innerHTML = '';
  nextBtn.disabled = true;
  updateProgressBar(0);
  contentTabs.classList.add('hidden');
}

// Voice commands for student dashboard
voiceStartBtn.onclick = () => {
  if (!('webkitSpeechRecognition' in window)) {
    alert('Speech recognition not supported');
    return;
  }

  recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => voiceStatus.textContent = 'Voice Assistant: Listening...';
  recognition.onerror = (event) => voiceStatus.textContent = 'Error: ' + event.error;
  recognition.onend = () => voiceStatus.textContent = 'Voice Assistant: Stopped';

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    voiceStatus.textContent = `You said: "${command}"`;
    handleVoiceCommand(command);
  };

  recognition.start();
};

function handleVoiceCommand(cmd) {
  if (cmd.includes('start quiz')) {
    if (currentLessonIndex === null) {
      voiceStatus.textContent += ' (Select a lesson first)';
      return;
    }
    switchContentTab('quiz');
    loadQuizQuestion();
  } else if (cmd.includes('next question')) {
    if (!nextBtn.disabled) {
      nextBtn.click();
    }
  } else if (cmd.includes('play video')) {
    switchContentTab('video');
    videoPlayer.play();
  } else if (cmd.includes('take me to courses') || cmd.includes('take me to courses tab')) {
    lessonsSection.classList.add('hidden');
    contentTabs.classList.add('hidden');
    currentLessonIndex = null;
    loadModulesUI();
  } else if (cmd.includes('open quiz')) {
    switchContentTab('quiz');
    if(currentLessonIndex === null){
      voiceStatus.textContent += ' (Select a lesson first)';
      return;
    }
    loadQuizQuestion();
  } else if (cmd.includes('show lessons')) {
    if(currentModule){
      loadLessonsForModule(currentModule);
    }
  } else if (cmd.includes('show lesson') || cmd.includes('open lesson')) {
    // attempt to parse number from command e.g. 'show lesson 3'
    const num = parseInt(cmd.match(/\d+/));
    if(!isNaN(num) && currentModule){
      const index = num - 1;
      if(index >= 0 && index < CONTENT[currentModule].lessons.length){
        setActiveLesson(index);
        switchContentTab('lesson-text');
      }
    }
  } else if (cmd.includes('explain') || cmd.includes('clarify') || cmd.includes('what is')) {
    if(currentLessonIndex !== null){
      const lessonParagraphs = CONTENT[currentModule].lessons[currentLessonIndex].text;
      let explanation = lessonParagraphs.join(' ');
      // Simple speak out of lesson paragraphs for now
      speakText(explanation);
    }
  }
  else if (cmd.includes('logout')) {
    resetApp();
    voiceStatus.textContent = 'Logged out successfully via voice command.';
  }
  else if (cmd.includes('stop reading') || cmd === 'stop') {
  const synth = window.speechSynthesis;
  if (synth.speaking) {
    synth.cancel();
    voiceStatus.textContent = 'Speech stopped.';
  } else {
    voiceStatus.textContent = 'No speech is currently playing.';
  }
}
   else {
    voiceStatus.textContent += ' (Command not recognized)';
  }
}

// Text to speech helper
function speakText(text) {
  const synth = window.speechSynthesis;
  if(synth.speaking){
    synth.cancel();
  }
  const utterance = new SpeechSynthesisUtterance(text);
  synth.speak(utterance);
}

// Logout functions
logoutBtnStudent.onclick = () => resetApp();
logoutBtnTeacher.onclick = () => resetApp();

function resetApp(){
  currentModule = null;
  currentLessonIndex = null;
  currentQuestionIndex = 0;
  score = 0;
  clearQuizUI();
  lessonsSection.classList.add('hidden');
  contentTabs.classList.add('hidden');
  studentDashboard.classList.add('hidden');
  teacherDashboard.classList.add('hidden');
  loginSection.classList.remove('hidden');

  usernameInput.value = '';
  passwordInput.value = '';
  loginErrorDiv.textContent = '';
  voiceStatus.textContent = 'Voice Assistant: Not started';

  roleButtons.forEach(b => b.classList.remove('active'));
  roleButtons[0].classList.add('active');
  selectedRole = 'student';
}


// Loads modules UI (for courses) - can be enhanced later
function loadModulesUI() {
  lessonsSection.classList.add('hidden');
  contentTabs.classList.add('hidden');
}

// Teacher dashboard charts with Chart.js
function createBarChart() {
  const ctx = document.getElementById('bar-chart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Student 1', 'Student 2', 'Student 3', 'Student 4', 'Student 5'],
      datasets: [{
        label: 'Quiz Scores',
        data: [85, 75, 90, 80, 70],
        backgroundColor: 'rgba(76, 175, 80, 0.7)'
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true, max: 100 }
      },
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function createFlowChart() {
  const ctx = document.getElementById('flow-chart').getContext('2d');
  // For simplicity, mock flow chart with polar area chart, replace with a real flow chart library if needed
  new Chart(ctx, {
    type: 'polarArea',
    data: {
      labels: ['Start', 'Assignment', 'Quiz', 'Review', 'Completed'],
      datasets: [{
        label: 'Course Progress',
        data: [10, 14, 12, 16, 18],
        backgroundColor: [
          'rgba(76, 175, 80, 0.7)',
          'rgba(139, 195, 74, 0.7)',
          'rgba(205, 220, 57, 0.7)',
          'rgba(255, 235, 59, 0.7)',
          'rgba(255, 193, 7, 0.7)'
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'right' }
      }
    }
  });
}
// Reference to Parent Dashboard and Logout button
const parentDashboard = document.getElementById('parent-dashboard');
const logoutBtnParent = document.getElementById('logout-btn-parent');

// Extend login button handler to include Parent role
loginBtn.onclick = () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    loginErrorDiv.textContent = 'Please enter username and password';
    return;
  }

  if (username === 'admin' && password === 'admin') {
    loginErrorDiv.textContent = '';
    loginSection.classList.add('hidden');

    if (selectedRole === 'student') {
      studentDashboard.classList.remove('hidden');
      teacherDashboard.classList.add('hidden');
      parentDashboard.classList.add('hidden');
      prepareStudentDashboard();
    } else if (selectedRole === 'teacher') {
      teacherDashboard.classList.remove('hidden');
      studentDashboard.classList.add('hidden');
      parentDashboard.classList.add('hidden');
      prepareTeacherDashboard();
    } else if (selectedRole === 'parent') {
      parentDashboard.classList.remove('hidden');
      studentDashboard.classList.add('hidden');
      teacherDashboard.classList.add('hidden');
      prepareParentDashboard();
    }
  } else {
    loginErrorDiv.textContent = 'Invalid username or password';
  }
};

// Logout handler for parent
logoutBtnParent.onclick = () => resetApp();

// Prepare parent dashboard function - add your parent UI setup here
function prepareParentDashboard() {
  createParentBarChart();
}

// Example: Parent dashboard bar chart for child's progress
function createParentBarChart() {
  const ctx = document.getElementById('parent-bar-chart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Math', 'Science', 'English', 'Punjabi'],
      datasets: [{
        label: "Child's Quiz Scores",
        data: [85, 90, 80, 88], // Replace these with real data if available
        backgroundColor: 'rgba(33, 150, 243, 0.7)'
      }]
    },
    options: {
      scales: { y: { beginAtZero: true, max: 100 } },
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

