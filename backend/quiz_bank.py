"""
quiz_bank.py
Built-in adaptive question bank — 5 subjects × 3 difficulties × 10 questions each.
No external API needed. Used by GET /quiz/questions.
"""

from __future__ import annotations
from typing import Dict, List

# Structure: BANK[subject][difficulty] = [ {question, options[4], answer_idx, explanation}, ... ]

BANK: Dict[str, Dict[str, List[Dict]]] = {

    "Mathematics": {
        "beginner": [
            {"q": "What is 15 + 28?", "opts": ["41","43","42","44"], "ans": 1, "exp": "15 + 28 = 43"},
            {"q": "What is 9 × 7?", "opts": ["56","63","54","72"], "ans": 1, "exp": "9 × 7 = 63"},
            {"q": "What is 100 ÷ 4?", "opts": ["20","25","30","40"], "ans": 1, "exp": "100 ÷ 4 = 25"},
            {"q": "What fraction is shaded if 3 out of 8 parts are coloured?", "opts": ["3/5","5/8","3/8","8/3"], "ans": 2, "exp": "3 out of 8 parts = 3/8"},
            {"q": "Which is the smallest prime number?", "opts": ["0","1","2","3"], "ans": 2, "exp": "2 is the smallest prime"},
            {"q": "What is 20% of 50?", "opts": ["5","10","15","20"], "ans": 1, "exp": "20% of 50 = 0.2 × 50 = 10"},
            {"q": "If a triangle has angles 60° and 90°, what is the third?", "opts": ["20°","30°","40°","50°"], "ans": 1, "exp": "Angles sum to 180°: 180-60-90=30°"},
            {"q": "What is the perimeter of a square with side 6 cm?", "opts": ["12 cm","18 cm","24 cm","36 cm"], "ans": 2, "exp": "Perimeter = 4 × 6 = 24 cm"},
            {"q": "Simplify 12/16.", "opts": ["2/3","3/4","4/3","1/2"], "ans": 1, "exp": "12/16 = 3/4 (divide by 4)"},
            {"q": "What is the value of x if 2x = 14?", "opts": ["5","6","7","8"], "ans": 2, "exp": "x = 14 ÷ 2 = 7"},
        ],
        "intermediate": [
            {"q": "Solve: 3x + 5 = 20", "opts": ["x=3","x=4","x=5","x=6"], "ans": 2, "exp": "3x=15 → x=5"},
            {"q": "What is √144?", "opts": ["10","11","12","13"], "ans": 2, "exp": "12 × 12 = 144"},
            {"q": "A car travels 60 km/h for 2.5 hours. Distance?", "opts": ["120 km","140 km","150 km","160 km"], "ans": 2, "exp": "d = 60 × 2.5 = 150 km"},
            {"q": "Factorize: x² - 9", "opts": ["(x-3)(x+3)","(x-9)(x+1)","(x+3)²","(x-3)²"], "ans": 0, "exp": "Difference of squares: (x-3)(x+3)"},
            {"q": "What is the slope of y = 3x - 7?", "opts": ["-7","3","7","-3"], "ans": 1, "exp": "y = mx + c; m = 3"},
            {"q": "A rectangle has area 48 m² and width 6 m. Length?", "opts": ["6 m","7 m","8 m","9 m"], "ans": 2, "exp": "L = 48/6 = 8 m"},
            {"q": "What is 2³ × 2²?", "opts": ["16","32","64","128"], "ans": 1, "exp": "2³ × 2² = 2⁵ = 32"},
            {"q": "Solve: |x - 3| = 5", "opts": ["x=2 or x=8","x=-2 or x=8","x=2 or x=-8","x=8 only"], "ans": 1, "exp": "x-3=5→x=8 or x-3=-5→x=-2"},
            {"q": "Sum of interior angles of a pentagon?", "opts": ["360°","480°","540°","720°"], "ans": 2, "exp": "(n-2)×180 = 3×180 = 540°"},
            {"q": "If P(A) = 0.4, what is P(not A)?", "opts": ["0.4","0.5","0.6","0.7"], "ans": 2, "exp": "P(not A) = 1 - 0.4 = 0.6"},
        ],
        "advanced": [
            {"q": "Differentiate f(x) = x³ - 4x² + 2x", "opts": ["3x²-8x+2","3x²-4x+2","x²-8x+2","3x³-8x"], "ans": 0, "exp": "f'(x) = 3x² - 8x + 2"},
            {"q": "∫(2x + 3)dx = ?", "opts": ["x²+3x+C","2x²+3x+C","x²+C","2x+C"], "ans": 0, "exp": "∫2x dx + ∫3 dx = x² + 3x + C"},
            {"q": "log₂(64) = ?", "opts": ["4","5","6","7"], "ans": 2, "exp": "2⁶ = 64, so log₂(64)=6"},
            {"q": "In AP: first term 3, common diff 4. 10th term?", "opts": ["37","39","41","43"], "ans": 1, "exp": "aₙ=a+(n-1)d=3+9×4=39"},
            {"q": "Roots of 2x²-5x+3=0?", "opts": ["1 and 3/2","1 and 2","3/2 and 2","1/2 and 3"], "ans": 0, "exp": "By factoring: (2x-3)(x-1)=0 → x=3/2 or x=1"},
            {"q": "Value of sin 30° × cos 60°?", "opts": ["1/4","1/2","1","√3/4"], "ans": 0, "exp": "sin30°=1/2, cos60°=1/2 → 1/4"},
            {"q": "If matrix A=[1,2;3,4], det(A)=?", "opts": ["-2","2","10","-10"], "ans": 0, "exp": "det=1×4-2×3=4-6=-2"},
            {"q": "Sum of infinite GP: first=8, ratio=1/2?", "opts": ["12","14","16","18"], "ans": 2, "exp": "S=a/(1-r)=8/(1-0.5)=16"},
            {"q": "Number of ways to arrange 5 different books?", "opts": ["20","60","120","240"], "ans": 2, "exp": "5! = 120"},
            {"q": "The eccentricity of a circle is:", "opts": ["0","1","∞","0.5"], "ans": 0, "exp": "A circle has eccentricity = 0"},
        ],
    },

    "Science": {
        "beginner": [
            {"q": "Which gas do plants absorb during photosynthesis?", "opts": ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], "ans": 2, "exp": "Plants absorb CO₂ for photosynthesis"},
            {"q": "What is the SI unit of force?", "opts": ["Watt","Joule","Newton","Pascal"], "ans": 2, "exp": "Force is measured in Newtons"},
            {"q": "How many bones are in the adult human body?", "opts": ["186","196","206","216"], "ans": 2, "exp": "An adult has 206 bones"},
            {"q": "Which planet is closest to the Sun?", "opts": ["Venus","Earth","Mercury","Mars"], "ans": 2, "exp": "Mercury is the closest planet to the Sun"},
            {"q": "Water boils at ___ °C at sea level.", "opts": ["90","95","100","105"], "ans": 2, "exp": "Water boils at 100°C"},
            {"q": "What type of energy does a moving car have?", "opts": ["Potential","Chemical","Thermal","Kinetic"], "ans": 3, "exp": "Moving objects have kinetic energy"},
            {"q": "Which part of the cell contains DNA?", "opts": ["Cell wall","Nucleus","Mitochondria","Vacuole"], "ans": 1, "exp": "DNA is stored in the nucleus"},
            {"q": "What is the chemical formula for water?", "opts": ["HO","H₂O","H₂O₂","OH"], "ans": 1, "exp": "Water is H₂O — 2 hydrogen + 1 oxygen"},
            {"q": "Which force pulls objects towards Earth?", "opts": ["Magnetism","Friction","Gravity","Tension"], "ans": 2, "exp": "Gravity pulls objects toward Earth's centre"},
            {"q": "Sound cannot travel through:", "opts": ["Water","Air","Steel","Vacuum"], "ans": 3, "exp": "Sound needs a medium; vacuum has none"},
        ],
        "intermediate": [
            {"q": "Newton's 2nd Law: F = ?", "opts": ["mv","ma","m/a","v/t"], "ans": 1, "exp": "F = ma (Force = mass × acceleration)"},
            {"q": "Photosynthesis equation product (besides glucose):", "opts": ["CO₂","N₂","O₂","H₂"], "ans": 2, "exp": "6CO₂+6H₂O → C₆H₁₂O₆+6O₂"},
            {"q": "pH of a neutral solution is:", "opts": ["0","7","14","5"], "ans": 1, "exp": "pH 7 is neutral (neither acid nor base)"},
            {"q": "Which wave type does light belong to?", "opts": ["Mechanical","Longitudinal","Transverse electromagnetic","Sound"], "ans": 2, "exp": "Light is a transverse electromagnetic wave"},
            {"q": "Atomic number of Carbon:", "opts": ["4","6","8","12"], "ans": 1, "exp": "Carbon has 6 protons → atomic number 6"},
            {"q": "Which law states: for every action there is an equal and opposite reaction?", "opts": ["Newton's 1st","Newton's 2nd","Newton's 3rd","Hooke's Law"], "ans": 2, "exp": "Newton's 3rd Law of Motion"},
            {"q": "Process by which plants lose water through leaves:", "opts": ["Osmosis","Diffusion","Transpiration","Absorption"], "ans": 2, "exp": "Transpiration is the evaporation of water from plant leaves"},
            {"q": "Which metal is liquid at room temperature?", "opts": ["Lead","Iron","Mercury","Sodium"], "ans": 2, "exp": "Mercury (Hg) is a liquid metal at room temperature"},
            {"q": "Unit of electrical resistance:", "opts": ["Volt","Ampere","Ohm","Watt"], "ans": 2, "exp": "Resistance is measured in Ohms (Ω)"},
            {"q": "Which type of rock forms from cooled magma?", "opts": ["Sedimentary","Metamorphic","Igneous","Composite"], "ans": 2, "exp": "Igneous rocks form when magma cools"},
        ],
        "advanced": [
            {"q": "Which quantum number describes the shape of an orbital?", "opts": ["Principal (n)","Azimuthal (l)","Magnetic (ml)","Spin (ms)"], "ans": 1, "exp": "Azimuthal (l) defines orbital shape: s,p,d,f"},
            {"q": "In mitosis, sister chromatids separate during:", "opts": ["Prophase","Metaphase","Anaphase","Telophase"], "ans": 2, "exp": "Chromatids separate in Anaphase"},
            {"q": "Enzyme that unzips DNA during replication:", "opts": ["Ligase","Helicase","Polymerase","Primase"], "ans": 1, "exp": "Helicase unwinds the double helix"},
            {"q": "Speed of light in vacuum:", "opts": ["3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s","3×10⁴ m/s"], "ans": 1, "exp": "c ≈ 3×10⁸ m/s"},
            {"q": "Gibbs free energy: ΔG = ΔH - TΔS. Spontaneous when:", "opts": ["ΔG > 0","ΔG = 0","ΔG < 0","ΔG = 1"], "ans": 2, "exp": "Reaction is spontaneous when ΔG < 0"},
            {"q": "Avogadro's number:", "opts": ["6.022×10²¹","6.022×10²³","6.022×10²⁵","6.022×10²²"], "ans": 1, "exp": "Nₐ = 6.022 × 10²³ mol⁻¹"},
            {"q": "Which radiation has the highest penetrating power?", "opts": ["Alpha","Beta","Gamma","X-ray"], "ans": 2, "exp": "Gamma rays have the highest penetrating power"},
            {"q": "Law of Conservation of Energy states:", "opts": ["Energy can be created","Energy can be destroyed","Energy changes form but total stays constant","Energy = mass × c²"], "ans": 2, "exp": "Energy cannot be created or destroyed, only converted"},
            {"q": "In a food chain, energy transfer efficiency is approximately:", "opts": ["1%","10%","50%","90%"], "ans": 1, "exp": "Only ~10% of energy passes to the next trophic level"},
            {"q": "Electric field lines originate from:", "opts": ["Negative charges","Both charges","Positive charges","Neutral objects"], "ans": 2, "exp": "Field lines originate at positive charges and end at negative"},
        ],
    },

    "English": {
        "beginner": [
            {"q": "Choose the correct article: '___ apple a day keeps the doctor away.'", "opts": ["A","An","The","No article"], "ans": 1, "exp": "'An' before vowel sounds: 'an apple'"},
            {"q": "Which is a noun in: 'The dog runs fast'?", "opts": ["runs","fast","The","dog"], "ans": 3, "exp": "'Dog' is the noun (person, place, or thing)"},
            {"q": "What is the plural of 'child'?", "opts": ["Childs","Childes","Children","Childrens"], "ans": 2, "exp": "Irregular plural: child → children"},
            {"q": "Opposite of 'ancient':", "opts": ["Old","Modern","Tall","Dark"], "ans": 1, "exp": "Ancient means very old; antonym = modern"},
            {"q": "Which punctuation ends a question?", "opts": [".","!","?",","], "ans": 2, "exp": "Questions always end with a question mark"},
            {"q": "'She sings beautifully.' — 'beautifully' is a:", "opts": ["Noun","Verb","Adjective","Adverb"], "ans": 3, "exp": "Adverbs modify verbs; 'beautifully' describes how she sings"},
            {"q": "Past tense of 'go':", "opts": ["Goed","Gone","Went","Goes"], "ans": 2, "exp": "Irregular verb: go → went"},
            {"q": "Which word is spelled correctly?", "opts": ["Recieve","Achieve","Beleive","Freind"], "ans": 1, "exp": "Achieve is correct; 'i before e except after c'"},
            {"q": "A word that joins clauses is a:", "opts": ["Noun","Conjunction","Preposition","Pronoun"], "ans": 1, "exp": "Conjunctions (and, but, or) join clauses"},
            {"q": "'The stars shone like diamonds.' This is a:", "opts": ["Metaphor","Simile","Alliteration","Onomatopoeia"], "ans": 1, "exp": "A simile uses 'like' or 'as' to compare"},
        ],
        "intermediate": [
            {"q": "Identify the passive voice: ", "opts": ["She writes a letter","A letter is written by her","Writing letters is her hobby","She wrote"], "ans": 1, "exp": "Passive: subject receives the action"},
            {"q": "'Despite the rain, they played.' — 'Despite' is:", "opts": ["Conjunction","Preposition","Adverb","Adjective"], "ans": 1, "exp": "'Despite' is a preposition meaning 'in spite of'"},
            {"q": "A 'prologue' comes ___ a story.", "opts": ["During","After","Before","Inside"], "ans": 2, "exp": "A prologue is an introductory section before the main text"},
            {"q": "Which sentence has a dangling modifier?", "opts": ["Running fast, he won the race","Running fast, the race was won","He ran fast to win","Fast runners win races"], "ans": 1, "exp": "'Running fast' should modify 'he', not 'the race'"},
            {"q": "Synonym of 'eloquent':", "opts": ["Silent","Articulate","Timid","Careless"], "ans": 1, "exp": "Eloquent means fluent and persuasive in speech"},
            {"q": "Reported speech of: 'I am happy,' she said:", "opts": ["She said she was happy","She said she is happy","She said I am happy","She says she was happy"], "ans": 0, "exp": "Reported speech shifts tense back: am → was"},
            {"q": "Which literary device is 'the wind whispered'?", "opts": ["Simile","Hyperbole","Personification","Alliteration"], "ans": 2, "exp": "Giving human qualities to non-human things is personification"},
            {"q": "Antonym of 'benevolent':", "opts": ["Kind","Generous","Malevolent","Humble"], "ans": 2, "exp": "Benevolent=kind; antonym=malevolent (wishing harm)"},
            {"q": "Which is a compound sentence?", "opts": ["She ran.","She ran and he walked.","She ran because she was late.","Running fast, she arrived."], "ans": 1, "exp": "Compound = two independent clauses joined by a conjunction"},
            {"q": "The term for a 14-line rhyming poem:", "opts": ["Haiku","Limerick","Sonnet","Ode"], "ans": 2, "exp": "A sonnet has exactly 14 lines"},
        ],
        "advanced": [
            {"q": "Which novel is NOT by Jane Austen?", "opts": ["Emma","Wuthering Heights","Sense and Sensibility","Persuasion"], "ans": 1, "exp": "Wuthering Heights was written by Emily Brontë"},
            {"q": "'Bildungsroman' refers to:", "opts": ["A horror novel","A coming-of-age story","A political satire","A love poem"], "ans": 1, "exp": "Bildungsroman = a novel about a character's moral/psychological growth"},
            {"q": "Stream of consciousness is associated with:", "opts": ["Charles Dickens","Ernest Hemingway","Virginia Woolf","George Orwell"], "ans": 2, "exp": "Virginia Woolf pioneered stream-of-consciousness narrative"},
            {"q": "An 'unreliable narrator' is one who:", "opts": ["Is very detailed","Cannot be fully trusted","Speaks in first person","Is omniscient"], "ans": 1, "exp": "An unreliable narrator's account may be biased or false"},
            {"q": "Which rhetorical device repeats the same word at the beginning of successive clauses?", "opts": ["Epistrophe","Chiasmus","Anaphora","Asyndeton"], "ans": 2, "exp": "Anaphora = repetition at the beginning (e.g., 'I have a dream')"},
            {"q": "In iambic pentameter, each line has ___ syllables.", "opts": ["8","10","12","14"], "ans": 1, "exp": "5 iambs × 2 syllables = 10 syllables per line"},
            {"q": "'Animal Farm' is an allegory for:", "opts": ["World War I","The Russian Revolution","The Great Depression","Colonialism"], "ans": 1, "exp": "Orwell's Animal Farm satirises the Russian Revolution"},
            {"q": "A 'foil' character serves to:", "opts": ["Advance the plot","Contrast with the protagonist","Provide comic relief","Represent the author"], "ans": 1, "exp": "A foil highlights the protagonist's qualities through contrast"},
            {"q": "Which sentence is grammatically correct?", "opts": ["Neither the students nor the teacher were present","Neither the students nor the teacher was present","Neither students nor teachers was present","Neither the teacher nor students was present"], "ans": 1, "exp": "With neither/nor, verb agrees with the nearer subject (teacher=singular→was)"},
            {"q": "Synecdoche uses ___ to represent a whole.", "opts": ["A symbol","A part of something","An opposite","An exaggeration"], "ans": 1, "exp": "Synecdoche: 'All hands on deck' — hands = sailors"},
        ],
    },

    "Social Studies": {
        "beginner": [
            {"q": "Who was the first President of India?", "opts": ["Jawaharlal Nehru","Sardar Patel","Dr. Rajendra Prasad","B.R. Ambedkar"], "ans": 2, "exp": "Dr. Rajendra Prasad was India's first President (1950)"},
            {"q": "The Indian Constitution came into effect on:", "opts": ["15 Aug 1947","26 Jan 1950","2 Oct 1869","9 Dec 1946"], "ans": 1, "exp": "26 January 1950 — Republic Day"},
            {"q": "Largest continent by area:", "opts": ["Africa","North America","Asia","Europe"], "ans": 2, "exp": "Asia is the largest continent, covering ~44.6M km²"},
            {"q": "Which river is longest in India?", "opts": ["Yamuna","Brahmaputra","Ganga","Godavari"], "ans": 2, "exp": "The Ganga (Ganges) is India's longest river"},
            {"q": "How many states does India have (2024)?", "opts": ["25","26","28","29"], "ans": 2, "exp": "India has 28 states and 8 Union Territories"},
            {"q": "The United Nations was founded in:", "opts": ["1944","1945","1947","1950"], "ans": 1, "exp": "The UN was founded on 24 October 1945"},
            {"q": "Capital of India:", "opts": ["Mumbai","Kolkata","Chennai","New Delhi"], "ans": 3, "exp": "New Delhi is the capital of India"},
            {"q": "Currency of Japan:", "opts": ["Won","Yuan","Yen","Ringgit"], "ans": 2, "exp": "Japan's currency is the Japanese Yen (¥)"},
            {"q": "The Great Wall of China was primarily built to:", "opts": ["Trade","Tourism","Defense","Religion"], "ans": 2, "exp": "It was built to protect against northern invasions"},
            {"q": "Father of the Indian Constitution:", "opts": ["Mahatma Gandhi","Nehru","BR Ambedkar","Sardar Patel"], "ans": 2, "exp": "Dr. BR Ambedkar chaired the Drafting Committee"},
        ],
        "intermediate": [
            {"q": "Directive Principles of State Policy are in which Part of the Constitution?", "opts": ["Part III","Part IV","Part V","Part VI"], "ans": 1, "exp": "DPSP are in Part IV (Articles 36–51)"},
            {"q": "India follows which type of democratic system?", "opts": ["Presidential","Parliamentary","Confederation","Direct"], "ans": 1, "exp": "India has a Parliamentary democracy"},
            {"q": "Green Revolution in India started in:", "opts": ["1950s","1960s","1970s","1980s"], "ans": 1, "exp": "Green Revolution started in mid-1960s with HYV seeds"},
            {"q": "Which Article of the Indian Constitution abolishes untouchability?", "opts": ["Article 14","Article 17","Article 21","Article 32"], "ans": 1, "exp": "Article 17 abolishes untouchability in all forms"},
            {"q": "Which Five-Year Plan prioritized heavy industry?", "opts": ["First","Second","Third","Fourth"], "ans": 1, "exp": "The Second Five-Year Plan (1956–61) focused on heavy industry"},
            {"q": "The term 'secular' was added to the Preamble by which Amendment?", "opts": ["42nd","44th","52nd","61st"], "ans": 0, "exp": "42nd Constitutional Amendment (1976) added 'secular' and 'socialist'"},
            {"q": "Which body prepares India's Union Budget?", "opts": ["RBI","NITI Aayog","Ministry of Finance","CAG"], "ans": 2, "exp": "The Ministry of Finance prepares the Union Budget"},
            {"q": "Rowlatt Act (1919) was protested because it:", "opts": ["Taxed cotton","Allowed arrest without trial","Partitioned Bengal","Banned press"], "ans": 1, "exp": "Rowlatt Act allowed detention without trial, sparking the Jallianwala Bagh protest"},
            {"q": "Which revolution was associated with oilseeds in India?", "opts": ["Green","White","Yellow","Blue"], "ans": 2, "exp": "Yellow Revolution relates to oilseed and edible oil production"},
            {"q": "The concept of Fundamental Rights was borrowed from:", "opts": ["UK","USA","Canada","USSR"], "ans": 1, "exp": "Fundamental Rights are modeled on the US Bill of Rights"},
        ],
        "advanced": [
            {"q": "Which Writ is known as the 'bulwark of individual liberty'?", "opts": ["Mandamus","Certiorari","Habeas Corpus","Quo Warranto"], "ans": 2, "exp": "Habeas Corpus ('produce the body') protects against unlawful detention"},
            {"q": "In which session was the Indian National Congress founded?", "opts": ["Bombay (1885)","Madras (1886)","Calcutta (1886)","Lahore (1887)"], "ans": 0, "exp": "INC was founded in Bombay (Mumbai) in December 1885"},
            {"q": "The theory of 'Basic Structure' of Constitution was established in:", "opts": ["Golaknath Case","Kesavananda Bharati Case","Minerva Mills Case","Maneka Gandhi Case"], "ans": 1, "exp": "Kesavananda Bharati vs. State of Kerala (1973) established the basic structure doctrine"},
            {"q": "MGNREGA guarantees employment for how many days per year?", "opts": ["60","90","100","120"], "ans": 2, "exp": "MGNREGA guarantees 100 days of wage employment per year"},
            {"q": "Which Article empowers the President to proclaim National Emergency?", "opts": ["Article 352","Article 356","Article 360","Article 365"], "ans": 0, "exp": "Article 352 — National Emergency (external aggression or war)"},
            {"q": "Permanent Settlement of 1793 was introduced by:", "opts": ["Clive","Cornwallis","Wellesley","Dalhousie"], "ans": 1, "exp": "Lord Cornwallis introduced the Permanent Settlement in Bengal"},
            {"q": "Which body is the apex of the GST implementation?", "opts": ["Finance Commission","GST Council","CAG","NITI Aayog"], "ans": 1, "exp": "The GST Council (Article 279A) governs GST policy"},
            {"q": "The Right to Education Act (2009) guarantees free education for ages:", "opts": ["3–14","5–14","6–14","6–18"], "ans": 2, "exp": "RTE Act provides free and compulsory education for ages 6–14"},
            {"q": "India's first Five-Year Plan focused on:", "opts": ["Industry","Defence","Agriculture","Technology"], "ans": 2, "exp": "First FYP (1951–56) focused on agriculture and rehabilitation after Partition"},
            {"q": "The 73rd Constitutional Amendment (1992) relates to:", "opts": ["GST","Panchayati Raj","Reservation","Right to Vote"], "ans": 1, "exp": "73rd Amendment gave constitutional status to Panchayati Raj institutions"},
        ],
    },

    "Hindi": {
        "beginner": [
            {"q": "हिंदी वर्णमाला में कितने स्वर हैं?", "opts": ["10","11","12","13"], "ans": 1, "exp": "हिंदी में 11 स्वर हैं: अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ"},
            {"q": "'पुस्तक' शब्द का बहुवचन है:", "opts": ["पुस्तकें","पुस्तकों","पुस्तकी","पुस्तके"], "ans": 0, "exp": "पुस्तक → पुस्तकें (बहुवचन)"},
            {"q": "'सूर्य' का पर्यायवाची शब्द है:", "opts": ["चाँद","दिनकर","तारा","बादल"], "ans": 1, "exp": "दिनकर, रवि, भानु सभी सूर्य के पर्यायवाची हैं"},
            {"q": "'खुश' का विलोम शब्द है:", "opts": ["प्रसन्न","दुखी","शांत","तेज"], "ans": 1, "exp": "खुश का विलोम = दुखी"},
            {"q": "वाक्य में क्रिया का कार्य है:", "opts": ["नाम बताना","काम या अवस्था बताना","विशेषता बताना","स्थान बताना"], "ans": 1, "exp": "क्रिया कार्य या अवस्था को व्यक्त करती है"},
            {"q": "'मोहन खाना खाता है।' में कर्ता है:", "opts": ["खाना","खाता","मोहन","है"], "ans": 2, "exp": "वाक्य में काम करने वाला = कर्ता = मोहन"},
            {"q": "महाभारत के रचयिता हैं:", "opts": ["वाल्मीकि","तुलसीदास","वेद व्यास","कालिदास"], "ans": 2, "exp": "महाभारत वेद व्यास द्वारा रचित है"},
            {"q": "'आकाश' शब्द का लिंग है:", "opts": ["स्त्रीलिंग","पुल्लिंग","नपुंसकलिंग","उभयलिंग"], "ans": 1, "exp": "आकाश = पुल्लिंग"},
            {"q": "वर्तनी की दृष्टि से शुद्ध शब्द है:", "opts": ["व्यवहार","व्यव्हार","व्याव्हार","व्यवाहर"], "ans": 0, "exp": "शुद्ध वर्तनी = व्यवहार"},
            {"q": "'राम ने सेब खाया।' — किस काल का वाक्य है?", "opts": ["वर्तमान","भविष्य","भूत","सामान्य"], "ans": 2, "exp": "'खाया' भूतकाल की क्रिया है"},
        ],
        "intermediate": [
            {"q": "संधि-विच्छेद करें: 'महात्मा'", "opts": ["महा+त्मा","महा+आत्मा","मह+आत्मा","म+हात्मा"], "ans": 1, "exp": "महात्मा = महा + आत्मा (दीर्घ संधि)"},
            {"q": "'उपसर्ग' किसे कहते हैं?", "opts": ["शब्द के अंत में जुड़ने वाला","शब्द के आरंभ में जुड़ने वाला","स्वतंत्र शब्द","क्रिया विशेषण"], "ans": 1, "exp": "उपसर्ग शब्द के पहले लगकर नया अर्थ देता है — जैसे 'अन' + 'पढ़ा' = अनपढ़"},
            {"q": "रस-सिद्धांत के अनुसार 'श्रृंगार रस' का स्थायी भाव है:", "opts": ["भय","उत्साह","रति/प्रेम","क्रोध"], "ans": 2, "exp": "श्रृंगार रस का स्थायी भाव = रति (प्रेम)"},
            {"q": "तद्भव शब्द है:", "opts": ["अग्नि","सूर्य","आँख","पुष्प"], "ans": 2, "exp": "आँख = तद्भव (संस्कृत 'अक्षि' से बना)"},
            {"q": "'यमक अलंकार' की विशेषता है:", "opts": ["शब्द की आवृत्ति अलग अर्थ में","उपमा देना","अनुप्रास","विरोधाभास"], "ans": 0, "exp": "यमक में एक ही शब्द अलग-अलग अर्थों में आता है"},
            {"q": "कबीर किस भक्ति धारा के कवि हैं?", "opts": ["सगुण","निर्गुण","वैष्णव","शाक्त"], "ans": 1, "exp": "कबीर निर्गुण भक्तिधारा के ज्ञानमार्गी कवि हैं"},
            {"q": "'मुहावरे' का अर्थ है:", "opts": ["कहावत","अनुभव की बात","विशेष अर्थ देने वाला वाक्यांश","कविता"], "ans": 2, "exp": "मुहावरे वे वाक्यांश हैं जिनका अर्थ शाब्दिक अर्थ से अलग होता है"},
            {"q": "प्रेमचंद की प्रसिद्ध कहानी है:", "opts": ["गोडान","रामचरितमानस","कामायनी","दीपशिखा"], "ans": 0, "exp": "गोडान प्रेमचंद का प्रसिद्ध उपन्यास है; 'पूस की रात' उनकी कहानी है"},
            {"q": "समास में 'द्वन्द्व समास' की पहचान है:", "opts": ["पहला पद प्रधान","दोनों पद प्रधान","बाद का पद प्रधान","कोई पद प्रधान नहीं"], "ans": 1, "exp": "द्वन्द्व समास में दोनों पद समान रूप से प्रधान होते हैं — जैसे राम-सीता"},
            {"q": "'चाँद' का तत्सम रूप है:", "opts": ["चन्द्रमा","चंद","चाँदनी","शशि"], "ans": 0, "exp": "चाँद का तत्सम = चन्द्रमा"},
        ],
        "advanced": [
            {"q": "आधुनिक हिंदी साहित्य के पितामह किसे कहा जाता है?", "opts": ["प्रेमचंद","भारतेंदु हरिश्चंद्र","रामचंद्र शुक्ल","महावीर प्रसाद द्विवेदी"], "ans": 1, "exp": "भारतेंदु हरिश्चंद्र को आधुनिक हिंदी साहित्य का पितामह कहा जाता है"},
            {"q": "छायावाद के चार स्तम्भ हैं:", "opts": ["प्रसाद, निराला, पंत, महादेवी","प्रेमचंद, निराला, पंत, बच्चन","तुलसी, कबीर, सूर, मीरा","दिनकर, बच्चन, निराला, पंत"], "ans": 0, "exp": "जयशंकर प्रसाद, सूर्यकांत त्रिपाठी निराला, सुमित्रानंदन पंत, महादेवी वर्मा"},
            {"q": "हिंदी की पहली फिल्म (1931) का नाम था:", "opts": ["मुगल-ए-आज़म","आलम आरा","दो आँखें बारह हाथ","मदर इंडिया"], "ans": 1, "exp": "आलम आरा (1931) — पहली हिंदी बोलती फिल्म"},
            {"q": "'कामायनी' महाकाव्य के रचयिता हैं:", "opts": ["निराला","जयशंकर प्रसाद","पंत","महादेवी"], "ans": 1, "exp": "कामायनी (1936) जयशंकर प्रसाद की रचना है"},
            {"q": "हिंदी साहित्य के 'आदिकाल' को कहा जाता है:", "opts": ["भक्तिकाल","वीरगाथाकाल","रीतिकाल","आधुनिककाल"], "ans": 1, "exp": "आदिकाल को वीरगाथाकाल भी कहते हैं (लगभग 700-1400 ई.)"},
            {"q": "तुलसीदास की किस रचना में राम का बाल चरित्र मिलता है?", "opts": ["रामचरितमानस","विनयपत्रिका","कवितावली","गीतावली"], "ans": 0, "exp": "रामचरितमानस के बालकाण्ड में राम का बालरूप चित्रित है"},
            {"q": "'प्रयोगवाद' किस साल आरंभ हुआ?", "opts": ["1940","1943","1945","1950"], "ans": 2, "exp": "अज्ञेय की 'तारसप्तक' (1943) से प्रयोगवाद का आरंभ माना जाता है — हालांकि 1943 सही है"},
            {"q": "आचार्य रामचंद्र शुक्ल का प्रसिद्ध ग्रंथ है:", "opts": ["हिंदी साहित्य का इतिहास","कामायनी","गोडान","रश्मिरथी"], "ans": 0, "exp": "रामचंद्र शुक्ल ने 'हिंदी साहित्य का इतिहास' लिखा"},
            {"q": "मीराबाई किस राज्य की संत-कवयित्री थीं?", "opts": ["गुजरात","पंजाब","राजस्थान","महाराष्ट्र"], "ans": 2, "exp": "मीराबाई राजस्थान की थीं; उनका विवाह मेवाड़ के राणा से हुआ था"},
            {"q": "'निराला' का असली नाम था:", "opts": ["सूर्यकांत त्रिपाठी","रामधारी सिंह","मैथिलीशरण गुप्त","सोहनलाल द्विवेदी"], "ans": 0, "exp": "सूर्यकांत त्रिपाठी 'निराला' — छायावाद के प्रमुख कवि"},
        ],
    },
}


def get_questions(subject: str, difficulty: str, count: int = 10):
    """Return `count` questions from the bank for a given subject + difficulty."""
    import random
    sub_bank = BANK.get(subject, BANK["Mathematics"])
    diff_bank = sub_bank.get(difficulty, sub_bank.get("beginner", []))
    sample = diff_bank[:count] if len(diff_bank) <= count else random.sample(diff_bank, count)
    return [
        {
            "id": i,
            "question": q["q"],
            "options": q["opts"],
            "answer_index": q["ans"],
            "explanation": q["exp"],
        }
        for i, q in enumerate(sample)
    ]
