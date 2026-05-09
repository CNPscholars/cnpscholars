/* ==========================================
   DESI NICKNAME GENERATOR
   Generates FUNNY Hindi/Hinglish nicknames
   Pure Indian flavor! 😂
   ========================================== */

const desiNicknameDatabase = {
    // Cute/Funny Hindi nicknames
    cute: [
        'Chintu', 'Pintu', 'Bablu', 'Pappu', 'Munna', 'Guddu', 'Bittu',
        'Chhotu', 'Motu', 'Golu', 'Sonu', 'Monu', 'Bunty', 'Shону',
        'Rinku', 'Tinku', 'Mintu', 'Gintu', 'Dholu', 'Bholu'
    ],

    // With suffix variations
    suffixes: [
        'wa', 'aa', 'ji', 'bhai', 'babu', 'beta', 'raja', 'rani',
        'baba', 'dada', 'chacha', 'mama', 'bhaiya', 'didi'
    ],

    // Funny food-based
    foodBased: [
        'Ladduaa', 'Jalebi', 'Samosaa', 'Kachori', 'Parathaa',
        'Gulabjamun', 'Rasmalai', 'Barfi', 'Pedaa', 'Imarti',
        'Kaddu', 'Aaloo', 'Gobhi', 'Palak', 'Matar'
    ],

    // Subject-based DESI style
    subjectBasedDesi: {
        science: [
            'Einstein ka Bhatija',
            'Newton ki Aulad',
            'Scientist Saab',
            'Lab wala Bhaiya',
            'Chemistry Champion',
            'Physics ka Fanaa',
            'Biology Boss',
            'Prakash Singh (Light)',
            'Bijli Kumar (Electricity)',
            'Rasayan Raj (Chemistry King)',
            'Vigyan Veer',
            'Darwin ka Dost',
            'Scientist Banne wala'
        ],
        maths: [
            'Calculator Babu',
            'Ganit ka Ghoda',
            'Pythagoras ki Pehchaan',
            'Equation Expert',
            'Number Nawab',
            'Algebra ka Alag',
            'Geometry Genius',
            'Formula Fighter',
            'Math Maharaj',
            'Ramanujan ka Rishtedaar',
            'Counting Champion',
            'Digit Dakait'
        ],
        social: [
            'History ka Hero',
            'Geography ka Gyaani',
            'Map Master',
            'Itihaas ka Imaandaar',
            'Bharat Bhraman',
            'Samajik Sipahi',
            'Rajneeti Raja',
            'Samvidhan ka Sevak',
            'Duniya Dekhnewala',
            'Atlas ka Aadhaar'
        ],
        english: [
            'Shakespeare ka Shagird',
            'Grammar Guru',
            'Vocab ka Veer',
            'English ka Emperor',
            'ABCD Champion',
            'Dictionary Dost',
            'Angrezi ka Asli Hero',
            'Spelling Superstar',
            'Essay ka Expert'
        ],
        hindi: [
            'Vyakaran Veer',
            'Kavita ka King',
            'Sahitya Samrat',
            'Hindi ka Hero',
            'Bhasha Bahadur',
            'Kavya ka Champion',
            'Rachna Raja',
            'Swar-Vyanjan ka Sultan'
        ]
    },

    // Achievement-based funny nicknames
    achievements: [
        'Topper Banega Re Tera',
        'Padhai ka Pujari',
        'Marks ka Munna',
        'Board Exam ka Baap',
        'Result Raja',
        'Report Card Champion',
        'Percentage Prince',
        'Distinction Dost',
        'Merit List wala',
        'Scholar Saab'
    ],

    // Motivational Desi
    motivational: [
        'Hosla Rakho Beta',
        'Mehnat ka Phal',
        'Koshish Karne wala',
        'Himmat wala Hero',
        'Ziddi Zamana',
        'Sapne Dekhne wala',
        'Goals ka Ghoda',
        'Future ka Foundation',
        'Sapno ka Sipahi'
    ],

    // Regional flavor
    regional: {
        punjabi: [
            'Shera', 'Gabru', 'Munda', 'Kudi', 'Paaji', 'Veera',
            'Champ Singh', 'Hero Singh', 'Veer Singh'
        ],
        south: [
            'Anna', 'Thambi', 'Akka', 'Thalaiva', 'Boss Bhai',
            'Raju Anna', 'Kittu Boss'
        ],
        bengali: [
            'Babai', 'Dada Bhai', 'Mishti', 'Shona', 'Misti Doi',
            'Rosogulla', 'Bhalo Chhele'
        ],
        marathi: [
            'Bhau', 'Tai', 'Chintya', 'Pintya', 'Raja Bhau',
            'Aaple Hero', 'Vada Pav'
        ]
    },

    // Celebrity-inspired Desi
    celebrity: [
        'Chota SRK',
        'Desi Superhero',
        'Bollywood Bound',
        'Cricket ka Champ',
        'Dhoni Jaise',
        'Virat ki Copy',
        'Sachin ka Fan',
        'Salman ka Bhai',
        'Amitabh ka Angan'
    ],

    // Generic funny combinations
    funnyPairs: [
        ['Chotu', 'Motu'],
        ['Kalu', 'Bhalu'],
        ['Raju', 'Babu'],
        ['Shyam', 'Sundari'],
        ['Hari', 'Ram'],
        ['Sita', 'Gita'],
        ['Mango', 'Aam'],
        ['Chai', 'Biskoot']
    ]
};

class DesiNicknameGenerator {
    constructor() {
        this.usedNicknames = new Set();
    }

    // Main generation function - PURE DESI MAGIC! 😂
    generate(firstName, lastName = '', favoriteSubjects = []) {
        let nickname;
        const randomChoice = Math.random();

        // 30% chance: Subject-based desi nickname
        if (favoriteSubjects.length > 0 && randomChoice < 0.3) {
            const subject = favoriteSubjects[0];
            const subjectNicks = desiNicknameDatabase.subjectBasedDesi[subject];
            if (subjectNicks) {
                nickname = this.getRandomUnused(subjectNicks);
            }
        }
        
        // 25% chance: Cute name + suffix
        else if (randomChoice < 0.55) {
            const cuteName = this.getRandomUnused(desiNicknameDatabase.cute);
            const suffix = this.getRandomFrom(desiNicknameDatabase.suffixes);
            nickname = cuteName + suffix;
        }
        
        // 20% chance: Food-based funny
        else if (randomChoice < 0.75) {
            nickname = this.getRandomUnused(desiNicknameDatabase.foodBased);
        }
        
        // 15% chance: Regional flavor
        else if (randomChoice < 0.90) {
            const regions = Object.keys(desiNicknameDatabase.regional);
            const randomRegion = regions[Math.floor(Math.random() * regions.length)];
            nickname = this.getRandomUnused(desiNicknameDatabase.regional[randomRegion]);
        }
        
        // 10% chance: Celebrity/Achievement based
        else {
            const choice = Math.random() > 0.5 ? 'celebrity' : 'achievements';
            nickname = this.getRandomUnused(desiNicknameDatabase[choice]);
        }

        // If somehow still not set, use cute name
        if (!nickname) {
            nickname = this.getRandomUnused(desiNicknameDatabase.cute);
        }

        // Make unique if already used
        let attempts = 0;
        while (this.usedNicknames.has(nickname) && attempts < 10) {
            nickname = this.generateCreativeDesi(firstName);
            attempts++;
        }

        this.usedNicknames.add(nickname);
        return nickname;
    }

    // Generate creative desi nickname based on name
    generateCreativeDesi(name) {
        const firstLetter = name.charAt(0).toLowerCase();
        
        // Desi alphabet mapping
        const desiCharacteristics = {
            a: ['Aam ka Ped', 'Ameer Aadmi', 'Akalmand', 'Ajooba'],
            b: ['Badmash', 'Badhiya Banda', 'Barfi', 'Babua'],
            c: ['Chalaak', 'Chintya', 'Champion Chacha', 'Chai Lover'],
            d: ['Desi Dude', 'Dhakkan', 'Dhamaal', 'Dada Babu'],
            e: ['Einstein Junior', 'Ek Number', 'Expert Bhai'],
            f: ['First Class', 'Fataak', 'Fighter'],
            g: ['Gabru', 'Genius Guru', 'Golu Molu', 'Gulabjamun'],
            h: ['Hero Honda', 'Himmatwala', 'Halwa', 'Hosla Rakho'],
            i: ['Intelligent Indian', 'Imandaar', 'Imarti'],
            j: ['Jhakaas', 'Jaanbaaz', 'Jalebi', 'Jigri Dost'],
            k: ['Kachori King', 'Kaabil', 'Kaddu', 'Kittu'],
            l: ['Laddu', 'Lazeez', 'Legend Banne wala'],
            m: ['Mast Maula', 'Mithu', 'Motu', 'Munna Bhai'],
            n: ['Newton ka Nephew', 'Nayaab', 'Number One'],
            o: ['Oye Hoye', 'Original Banda'],
            p: ['Pappu Pass Ho Gaya', 'Parathaa', 'Prince'],
            q: ['Queen ka Raja', 'Quantum Physicist'],
            r: ['Raja Babu', 'Ramanujan Reloaded', 'Rasmalai', 'Rinku'],
            s: ['Sher', 'Shaktimaan', 'Samosa', 'Sonu Nigam'],
            t: ['Topper Material', 'Tinku', 'Tiger Zinda Hai'],
            u: ['Unique Piece', 'Ummeed ka Pujari'],
            v: ['Veer Jawaan', 'Victory', 'Vidyarthi'],
            w: ['Wizard Baba', 'World Class'],
            x: ['X-Factor', 'Xtra Smart'],
            y: ['Yaar ka Yaar', 'Young Legend'],
            z: ['Ziddi', 'Zordar', 'Zindabad']
        };

        const options = desiCharacteristics[firstLetter] || desiNicknameDatabase.cute;
        return this.getRandomFrom(options);
    }

    // Get random from array
    getRandomFrom(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // Get random nickname that hasn't been used
    getRandomUnused(array) {
        const available = array.filter(nick => !this.usedNicknames.has(nick));
        
        if (available.length === 0) {
            // If all used, just return random (allow duplicates if necessary)
            return this.getRandomFrom(array);
        }
        
        return this.getRandomFrom(available);
    }

    // Special: Generate pair nickname (for friends/siblings)
    generatePair() {
        const pair = this.getRandomFrom(desiNicknameDatabase.funnyPairs);
        return pair;
    }

    // Generate with custom suffix
    generateWithSuffix(baseName) {
        const suffix = this.getRandomFrom(desiNicknameDatabase.suffixes);
        return baseName + suffix;
    }

    // Reset used nicknames (for new session)
    reset() {
        this.usedNicknames.clear();
    }

    // Get nickname with explanation (for display)
    getNicknameWithMeaning(nickname) {
        const meanings = {
            'Einstein ka Bhatija': 'क्योंकि तुम भी Einstein जैसे स्मार्ट हो! 🧠',
            'Newton ki Aulad': 'Physics में तुम्हारा दिमाग तेज़ चलता है! 🍎',
            'Kaddu': 'मीठा और प्यारा! 🎃',
            'Ladduaa': 'हमेशा मीठे और खुश रहो! 🍬',
            'Chintu': 'छोटा सा प्यारा चिंटू! 😊',
            'Calculator Babu': 'Maths में तेरा कोई सानी नहीं! ➗',
            'Scientist Saab': 'Future का महान वैज्ञानिक! 🔬',
            'Pappu Pass Ho Gaya': 'और तुम भी धमाल से pass होगे! 🎉'
        };

        return {
            nickname: nickname,
            meaning: meanings[nickname] || 'तुम special हो! ⭐'
        };
    }
}

// Global instance
const nicknameGenerator = new DesiNicknameGenerator();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DesiNicknameGenerator;
}

/* ==========================================
   USAGE EXAMPLES:
   
   const nick1 = nicknameGenerator.generate('Rahul', 'Sharma', ['science']);
   // Output: "Newton ki Aulad" or "Scientist Saab" etc.
   
   const nick2 = nicknameGenerator.generate('Priya', 'Singh', ['maths']);
   // Output: "Calculator Babu" or "Ganit ka Ghoda" etc.
   
   const nick3 = nicknameGenerator.generate('Arjun');
   // Output: "Chintuaa" or "Laddu" or "Gabru" etc.
   
   const withMeaning = nicknameGenerator.getNicknameWithMeaning(nick1);
   // Output: { nickname: "Einstein ka Bhatija", meaning: "क्योंकि..." }
   
   ========================================== */