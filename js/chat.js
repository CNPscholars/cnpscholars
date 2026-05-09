/* ==========================================
   CHAT FUNCTIONALITY
   Manish Sir conversation system
   ========================================== */

// Chat state
let isTyping = false;
let conversationHistory = [];

// Initialize chat when section is shown
function initializeChat() {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const voiceBtn = document.getElementById('voice-btn');
    const imageUploadBtn = document.getElementById('image-upload-btn');
    const imageUploadInput = document.getElementById('image-upload');
    const scanUploadBtn = document.getElementById('scan-upload-btn');
    
    if (chatInput) {
        // Auto-resize textarea
        chatInput.addEventListener('input', () => {
            chatInput.style.height = 'auto';
            chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
        });
        
        // Send on Enter (but Shift+Enter for new line)
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (voiceBtn) {
        voiceBtn.addEventListener('click', startVoiceInput);
    }
    
    if (imageUploadBtn && imageUploadInput) {
        imageUploadBtn.addEventListener('click', () => {
            imageUploadInput.click();
        });
        
        imageUploadInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleImageUpload(e.target.files[0]);
            }
        });
    }
    
    if (scanUploadBtn) {
        scanUploadBtn.addEventListener('click', () => {
            navigateTo('scan');
        });
    }
}

// Send message
function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    if (!chatInput || !chatInput.value.trim()) return;
    
    const messageText = chatInput.value.trim();
    
    // Add user message to chat
    addMessage('user', messageText);
    
    // Clear input
    chatInput.value = '';
    chatInput.style.height = 'auto';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process and get response
    setTimeout(() => {
        getManishSirResponse(messageText);
    }, 1000 + Math.random() * 2000); // Simulate thinking time
}

// Add message to chat
function addMessage(sender, text, image = null) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const avatarSrc = sender === 'user' 
        ? getUserAvatar()
        : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23FF6B35"/%3E%3Ccircle cx="35" cy="40" r="5" fill="white"/%3E%3Ccircle cx="65" cy="40" r="5" fill="white"/%3E%3Cpath d="M 30 60 Q 50 75 70 60" stroke="white" stroke-width="3" fill="none"/%3E%3C/svg%3E';
    
    let messageContent = `
        <div class="message-avatar">
            <img src="${avatarSrc}" alt="${sender === 'user' ? 'You' : 'Manish Sir'}">
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-sender">${sender === 'user' ? getUserNickname() : 'Manish Sir'}</span>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
            <div class="message-text">
                ${formatMessageText(text)}
            </div>
        </div>
    `;
    
    if (image) {
        messageContent = `
            <div class="message-avatar">
                <img src="${avatarSrc}" alt="${sender === 'user' ? 'You' : 'Manish Sir'}">
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${sender === 'user' ? getUserNickname() : 'Manish Sir'}</span>
                    <span class="message-time">${getCurrentTime()}</span>
                </div>
                <div class="message-text">
                    ${formatMessageText(text)}
                    <img src="${image}" style="max-width: 100%; border-radius: 8px; margin-top: 0.5rem;" alt="Uploaded image">
                </div>
            </div>
        `;
    }
    
    messageDiv.innerHTML = messageContent;
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add to conversation history
    conversationHistory.push({
        sender,
        text,
        timestamp: new Date()
    });
}

// Format message text with links, code blocks, etc.
function formatMessageText(text) {
    // Convert URLs to links
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    let formattedText = text.replace(urlRegex, '<a href="$1" target="_blank" style="color: #667eea; text-decoration: underline;">$1</a>');
    
    // Convert code blocks (simple)
    const codeRegex = /`([^`]+)`/g;
    formattedText = formattedText.replace(codeRegex, '<code style="background: #2C3E50; color: #27AE60; padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace;">$1</code>');
    
    // Convert line breaks
    formattedText = formattedText.replace(/\n/g, '<br>');
    
    return formattedText;
}

// Show typing indicator
function showTypingIndicator() {
    isTyping = true;
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.classList.remove('hidden');
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
}

// Hide typing indicator
function hideTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.classList.add('hidden');
    }
}

// Get Manish Sir's response
function getManishSirResponse(userMessage) {
    hideTypingIndicator();
    
    // Add some personality and intelligence
    let response = generateResponse(userMessage);
    
    // Add response
    addMessage('assistant', response);
    
    // Maybe trigger meme motivator if user seems stuck
    if (containsStrugglingWords(userMessage)) {
        setTimeout(() => {
            if (memeMotivator) {
                memeMotivator.showMeme('struggle');
            }
        }, 2000);
    }
}

// Generate contextual response
function generateResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Greeting responses
    if (lowerMessage.includes('namaste') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        const userNickname = getUserNickname();
        return `Namaste ${userNickname}! 🙏 Main yahan hoon tumhari help karne ke liye. Aaj kya seekhna hai? 😊`;
    }
    
    // Science responses
    if (lowerMessage.includes('photosynthesis') || lowerMessage.includes('photo synthesis')) {
        return `Photosynthesis ek bahut important process hai! 🌱\n\n**Simple Tarike se samjho:**\n\n🌿 **Plants** CO₂ (air se) aur **Pani** (soil se) lete hain\n☀️ **Sunlight** chlorophyll mein capture hoti hai\n🧪 **Result:** Glucose (khana) + Oxygen (humara saans)\n\n**Formula:** \`6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂\`\n\nKya tumhe diagram chahiye ya aur examples? 🎨`;
    }
    
    if (lowerMessage.includes('plant') && lowerMessage.includes('food')) {
        return `Plants apna khana **photosynthesis** ke through banate hain! 🌱\n\nWo sunlight ka use karke:\n- CO₂ ko absorb karte hain\n- Pani se minerals lete hain\n- Glucose banate hain (jo unka food hai)\n- Oxygen release karte hain\n\nIsliye plants humein oxygen dete hain aur hum unko food! Amazing, na? 🌍`;
    }
    
    // Math responses
    if (lowerMessage.includes('pythagoras') || lowerMessage.includes('theorem')) {
        return `Pythagoras Theorem ek bahut important concept hai! 📐\n\n**Formula:** \`a² + b² = c²\`\n\nJahan:\n- **c** = hypotenuse (longest side, right angle ke opposite)\n- **a & b** = other two sides\n\n**Example:** Agar a=3, b=4 toh c² = 9+16 = 25 → c = 5\n\nKya tumhe koi specific question dikhana hai? Main step-by-step solve kar dunga! ➗`;
    }
    
    if (lowerMessage.includes('algebra') || lowerMessage.includes('equation')) {
        return `Algebra thoda tricky lagta hai pehle, lekin practice se easy ho jata hai! ➕➖✖️\n\n**Basic idea:** Unknown value ko \`x\` ya \`y\` se represent karte hain.\n\n**Example:** \`2x + 5 = 15\`\n1️⃣ 2x = 15 - 5 = 10\n2️⃣ x = 10 ÷ 2 = 5\n\nTumhara question kya hai? Main help kar sakta hoon! 💪`;
    }
    
    // Geography responses
    if (lowerMessage.includes('ganga') || lowerMessage.includes('gang') && lowerMessage.includes('river')) {
        return `Ganga River System ek fascinating topic hai! 🗺️\n\n**Source (Uttarakhand):** Gangotri Glacier (Gaumukh)\n\n**Important tributaries:**\n- Yamuna (Sabse important)\n- Ghaghara\n- Gandak\n- Kosi\n- Son\n\n**Course:** Himalayas se nikalke Gangetic plains se hote hue Bay of Bengal mein\n\n**Cultural importance:** Ganga ko "Maa" mana jata hai in India mein 🙏\n\nKya tumhe ispar map ya detailed information chahiye? 🎨`;
    }
    
    if (lowerMessage.includes('map') || lowerMessage.includes('diagram')) {
        return `Map aur diagrams bahut helpful hote hain! 🗺️\n\nMain tumhare liye easily visualize kar sakta hoon:\n- River systems\n- Mountain ranges\n- Political maps\n- Flowcharts\n- Process diagrams\n\nBas tum mujhe batao **konsa topic** hai aur **kya dikhana** hai - main turant create kar dunga! 🎨✨`;
    }
    
    // Physics responses
    if (lowerMessage.includes('newton') && lowerMessage.includes('law')) {
        return `Newton ke 3 laws physics ki foundation hain! 🍎\n\n**1st Law (Inertia):** Object rest mein rahega ya uniform motion mein, jab tak external force na lage\n\n**2nd Law:** \`F = ma\` (Force = mass × acceleration)\n\n**3rd Law:** Har action ka equal aur opposite reaction\n\nKya tumhe inmein se kisi specific law ya example chahiye? 🎯`;
    }
    
    // Help responses
    if (lowerMessage.includes('help') || lowerMessage.includes('doubt') || lowerMessage.includes('confused')) {
        const userNickname = getUserNickname();
        return `Bilkul ${userNickname}! Main hoon na! 🤗\n\nSabse pehle chill karo - confusion normal hai! \n\nTum bas mujhse pooch lo:\n1️⃣ **Kya samajh nahi aaya?** Batado topic\n2️⃣ **Kaha problem hai?** Example ya question\n3️⃣ **Kitna depth chahiye?** Basic ya advanced\n\nKya tumhare paas koi specific question hai? 💪`;
    }
    
    // Encouragement for struggling
    if (lowerMessage.includes('hard') || lowerMessage.includes('difficult') || lowerMessage.includes('nahi ho raha') || lowerMessage.includes('kyon nahi')) {
        // Trigger meme motivator
        if (memeMotivator) {
            setTimeout(() => {
                memeMotivator.showMeme('struggle');
            }, 500);
        }
        
        return `Arre ${getUserNickname()}, tension mat lo! 😌\n\nDifficult lag raha hai toh yeh matlab nahi ki tumse nahi ho raha - yeh matlab hai ki **tum seekh rahe ho!** 💪\n\nChalo step by step karte hain:\n1️⃣ Pehle basics clear karte hain\n2️⃣ Phir example solve karte hain\n3️⃣ Thoda practice karte hain\n\nKonsa topic hai jisme problem aa rahi hai? Batao, main help karunga! 🚀`;
    }
    
    // Default response with personality
    return `Accha sawaal ${getUserNickname()}! 🤔\n\nMain samajh gaya tum kya poocheni chahte ho. Lekin mujhe thoda specific information chahiye taaki main sahi tarike se explain kar sakoon.\n\nKya tum mujhe bata sakte ho:\n- **Konsa class** hai? (6-12)\n- **Konsa subject**? (Science/Maths/Social/English)\n- **Kya level** chahiye? (Basic/Board level/Competitive)\n\nYa phir direct tumhara question type karke bhejo! 📝`;
}

// Check if message contains struggling words
function containsStrugglingWords(message) {
    const strugglingWords = [
        'nahi ho raha', 'samajh nahi aaya', 'difficult', 'hard',
        'confused', 'kyon nahi', 'kaise kare', 'solve nahi'
    ];
    const lowerMessage = message.toLowerCase();
    return strugglingWords.some(word => lowerMessage.includes(word));
}

// Handle image upload
function handleImageUpload(file) {
    if (!file.type.startsWith('image/')) {
        alert('Sirf image files allowed hain! 📸');
        return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
        alert('File bahut badi hai! Maximum 10MB allowed. 📦');
        return;
    }
    
    // Create image URL for preview
    const imageUrl = URL.createObjectURL(file);
    
    // Add user message with image
    addMessage('user', 'Yeh image mere notes/problem ki hai. Kya ye theek hai? 📝', imageUrl);
    
    // Show typing indicator
    showTypingIndicator();
    
    // Process with OCR and AI (simulate)
    setTimeout(() => {
        processUploadedImage(file, imageUrl);
    }, 1500);
}

// Process uploaded image (OCR + AI analysis)
function processUploadedImage(file, imageUrl) {
    hideTypingIndicator();
    
    // Simulate OCR processing
    // In production, use Tesseract.js or Google Vision API
    const simulatedOCRText = `
    Photosynthesis ek process hai jisme plants sunlight ka use karke apna khana banate hain.
    CO2 + H2O + sunlight → glucose + oxygen
    Yeh process leaves mein hoti hai jahan chlorophyll hota hai.
    `;
    
    // Generate smart analysis
    const analysis = generateImageAnalysis(file, simulatedOCRText);
    
    // Add assistant response with analysis
    addMessage('assistant', analysis);
    
    // Show notification
    showNotification(
        '📸 Smart Scan Complete!',
        'Tumhare notes check kar liye gaye hain. Dekho corrections! ✅',
        'success'
    );
}

// Generate image analysis response
function generateImageAnalysis(file, ocrText) {
    return `Accha ${getUserNickname()}! Maine tumhari image check kar li! 📸\n\n🔍 **Maine yeh extract kiya:**\n\`\`\`\n${ocrText.trim()}\n\`\`\`\n\n✅ **Analysis:**\n\n**Good things:**\n- Photosynthesis ka basic concept sahi likha hai\n- Formula bhi correct hai ✅\n- Leaves aur chlorophyll ka mention achha hai 🌿\n\n⚠️ **Thodi improvements:**\n- CO₂ aur H₂O ko full form mein likhna better hoga (Carbon dioxide, Water)\n- Glucose ke baare mein thoda detail add kar sakte ho (ki yeh plant ke liye energy ka source hai)\n- Oxygen release ka importance bhi mention kar sakte ho\n\n💡 **Suggestion:** Main tumhare liye ek short notes format bhi bana sakta hoon ya PDF mein convert kar sakta hoon!\n\nKya tum chaho ki main ise PDF ya PPT mein convert kar doon? 📄🎨`;
}

// Start voice input
function startVoiceInput() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('Sorry! Aapka browser voice input support nahi karta. Type karke likho! 📝');
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'hi-IN'; // Hindi
    recognition.continuous = false;
    recognition.interimResults = false;
    
    // Show listening UI
    const voiceBtn = document.getElementById('voice-btn');
    voiceBtn.style.background = '#E74C3C';
    voiceBtn.innerHTML = '<span>🔴</span>';
    voiceBtn.title = 'Sun raha hoon...';
    
    recognition.start();
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.value = transcript;
            sendMessage();
        }
    };
    
    recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        alert('Voice input mein problem aayi! Type karke likho. 📝');
        voiceBtn.style.background = '';
        voiceBtn.innerHTML = '<span>🎤</span>';
        voiceBtn.title = 'Voice Input';
    };
    
    recognition.onend = () => {
        voiceBtn.style.background = '';
        voiceBtn.innerHTML = '<span>🎤</span>';
        voiceBtn.title = 'Voice Input';
    };
}

// Utility functions
function getUserNickname() {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
        const userData = JSON.parse(currentUser);
        return userData.nickname || 'Champ';
    }
    return 'Champ';
}

function getUserAvatar() {
    // Return user-specific avatar or default
    return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="45" fill="%23667eea"/%3E%3Ccircle cx="35" cy="40" r="5" fill="white"/%3E%3Ccircle cx="65" cy="40" r="5" fill="white"/%3E%3Cpath d="M 30 60 Q 50 75 70 60" stroke="white" stroke-width="3" fill="none"/%3E%3C/svg%3E';
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

// Ask question from suggestion chip
function askQuestion(question) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.value = question;
        chatInput.focus();
    }
}

// Initialize chat when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize chat when classroom section becomes active
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const classroomSection = document.getElementById('classroom-section');
                if (classroomSection && classroomSection.classList.contains('active')) {
                    initializeChat();
                }
            }
        });
    });
    
    const classroomSection = document.getElementById('classroom-section');
    if (classroomSection) {
        observer.observe(classroomSection, { attributes: true });
    }
});