/* ==========================================
   MEME MOTIVATOR SYSTEM
   Triggers motivational memes when student seems distracted
   ========================================== */

// Physics Wallah & Other Famous Educational Memes Database
const motivationalMemes = [
    {
        id: 1,
        image: "https://i.imgflip.com/7qxj3k.jpg", // PW Alakh Pandey meme
        text: "Kyon nahi ho rahi padhai? 😤",
        category: "motivation",
        trigger: "idle"
    },
    {
        id: 2,
        image: "https://i.imgflip.com/7qxj5m.jpg",
        text: "Ek baar aur revision kar lo! Samajh aa jayega! 💪",
        category: "revision",
        trigger: "struggle"
    },
    {
        id: 3,
        image: "https://i.imgflip.com/7qxj7n.jpg",
        text: "Abhi nahi padoge toh kab padoge? Board exams aa rahe hain! ⏰",
        category: "urgency",
        trigger: "procrastination"
    },
    {
        id: 4,
        image: "https://i.imgflip.com/7qxj9o.jpg",
        text: "Chalo beta, ek aur question solve karte hain! 🎯",
        category: "encouragement",
        trigger: "completion"
    },
    {
        id: 5,
        image: "https://i.imgflip.com/7qxjbp.jpg",
        text: "Yeh toh easy hai! Bas dhyan se dekho! 👀",
        category: "confidence",
        trigger: "difficulty"
    },
    {
        id: 6,
        image: "https://i.imgflip.com/7qxjdq.jpg",
        text: "Sapne woh nahi jo neend mein aaye, sapne woh hain jo neend udaa de! 🌟",
        category: "inspiration",
        trigger: "random"
    },
    {
        id: 7,
        image: "https://i.imgflip.com/7qxjfr.jpg",
        text: "Ek baar aur try karo! Thomas Edison ne 1000 baar try kiya tha! 💡",
        category: "persistence",
        trigger: "failure"
    },
    {
        id: 8,
        image: "https://i.imgflip.com/7qxjhs.jpg",
        text: "Focus! Phone side mein rakho! 📵",
        category: "focus",
        trigger: "distraction"
    },
    {
        id: 9,
        image: "https://i.imgflip.com/7qxjjt.jpg",
        text: "Padhoge likhoge banoge nawab, kheloge kudoge banoge kharab! 📚",
        category: "classic",
        trigger: "random"
    },
    {
        id: 10,
        image: "https://i.imgflip.com/7qxjlu.jpg",
        text: "Consistency is the key! Roz thoda thoda karo! 🗓️",
        category: "consistency",
        trigger: "schedule"
    },
    // More PW style memes
    {
        id: 11,
        image: "https://i.imgflip.com/7qxjnv.jpg",
        text: "Bacche! Dimag mein daal lo yeh concept! 🧠",
        category: "teaching",
        trigger: "learning"
    },
    {
        id: 12,
        image: "https://i.imgflip.com/7qxjpw.jpg",
        text: "Marks se zyada important hai seekhna! 📈",
        category: "wisdom",
        trigger: "random"
    },
    // Add more as needed - Using placeholder URLs
    // In production, replace with actual meme images
];

// Meme Trigger System
class MemeMotivator {
    constructor() {
        this.idleTime = 0;
        this.idleThreshold = 120000; // 2 minutes of inactivity
        this.lastMemeShown = null;
        this.memeInterval = null;
        this.init();
    }

    init() {
        // Track user activity
        this.trackActivity();
        
        // Check for idle state every 30 seconds
        this.memeInterval = setInterval(() => {
            this.checkIdleState();
        }, 30000);
    }

    trackActivity() {
        // Reset idle time on user interaction
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
        
        events.forEach(event => {
            document.addEventListener(event, () => {
                this.idleTime = 0;
            }, true);
        });

        // Increment idle time every second
        setInterval(() => {
            this.idleTime += 1000;
        }, 1000);
    }

    checkIdleState() {
        if (this.idleTime >= this.idleThreshold) {
            this.showMeme('idle');
            this.idleTime = 0; // Reset after showing meme
        }
    }

    showMeme(trigger = 'random') {
        // Filter memes by trigger
        let availableMemes = motivationalMemes.filter(meme => 
            meme.trigger === trigger || meme.trigger === 'random'
        );

        // If no specific memes, show any
        if (availableMemes.length === 0) {
            availableMemes = motivationalMemes;
        }

        // Select random meme
        const randomMeme = availableMemes[Math.floor(Math.random() * availableMemes.length)];

        // Don't show same meme twice in a row
        if (this.lastMemeShown === randomMeme.id) {
            this.showMeme(trigger);
            return;
        }

        this.lastMemeShown = randomMeme.id;

        // Display meme
        this.displayMeme(randomMeme);
    }

    displayMeme(meme) {
        const memePopup = document.getElementById('meme-motivator');
        const memeImage = document.getElementById('meme-image');
        const memeText = document.getElementById('meme-text');

        memeImage.src = meme.image;
        memeText.textContent = meme.text;

        memePopup.classList.remove('hidden');

        // Auto-close after 5 seconds if user doesn't interact
        setTimeout(() => {
            if (!memePopup.classList.contains('hidden')) {
                this.closeMeme();
            }
        }, 8000);
    }

    closeMeme() {
        const memePopup = document.getElementById('meme-motivator');
        memePopup.classList.add('hidden');
    }

    // Manually trigger meme
    triggerMeme(category) {
        this.showMeme(category);
    }
}

// Global close function
function closeMeme() {
    const memePopup = document.getElementById('meme-motivator');
    memePopup.classList.add('hidden');
}

// Initialize Meme Motivator when page loads
let memeMotivator;
document.addEventListener('DOMContentLoaded', () => {
    memeMotivator = new MemeMotivator();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MemeMotivator;
}