/* ==========================================
   DASHBOARD LOGIC
   Navigation, user management, UI interactions
   ========================================== */

// Check authentication on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    loadUserData();
    initializeNavigation();
    initializeProfileDropdown();
    initializeSearch();
    initializeQuickActions();
    showWelcomeMessage();
});

// Check if user is logged in
function checkAuthentication() {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    
    if (!currentUser) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    // Parse user data
    try {
        const userData = JSON.parse(currentUser);
        if (!userData.loggedIn) {
            window.location.href = 'login.html';
            return;
        }
    } catch (error) {
        window.location.href = 'login.html';
    }
}

// Load and display user data
function loadUserData() {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (!currentUser) return;
    
    const userData = JSON.parse(currentUser);
    
    // Update nickname in navigation
    const nicknameElements = document.querySelectorAll('#user-nickname-nav, #user-nickname-main');
    nicknameElements.forEach(el => {
        el.textContent = userData.nickname || 'Champ';
    });
    
    // Update greeting
    const greetingText = document.getElementById('greeting-text');
    if (greetingText) {
        greetingText.textContent = `Namaste, ${userData.nickname || 'Champ'}!`;
    }
    
    // Update user initial
    const userInitial = document.getElementById('user-initial');
    if (userInitial && userData.nickname) {
        userInitial.textContent = userData.nickname.charAt(0).toUpperCase();
    }
    
    // Update stats (mock data - in production, fetch from API)
    updateStats(userData);
}

// Update user statistics
function updateStats(userData) {
    // Mock statistics - replace with real data from backend
    document.getElementById('questions-asked').textContent = Math.floor(Math.random() * 200) + 50;
    document.getElementById('study-hours').textContent = Math.floor(Math.random() * 50) + 10 + 'h';
    document.getElementById('arena-wins').textContent = Math.floor(Math.random() * 20) + 5;
    document.getElementById('total-points').textContent = (Math.floor(Math.random() * 5000) + 1000).toLocaleString();
    
    // Update streak
    const streakDays = Math.floor(Math.random() * 14) + 1;
    document.getElementById('streak-days').textContent = streakDays;
}

// Initialize navigation
function initializeNavigation() {
    // Menu item click handlers
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all
            menuItems.forEach(mi => mi.classList.remove('active'));
            
            // Add active class to clicked
            item.classList.add('active');
            
            // Get section to show
            const sectionId = item.dataset.section;
            showSection(sectionId);
        });
    });
}

// Show specific section
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Trigger section-specific initialization
        if (sectionName === 'classroom') {
            initializeChat();
        } else if (sectionName === 'scan') {
            initializeScan();
        }
    }
}

// Navigate to section programmatically
function navigateTo(sectionName) {
    const menuItem = document.querySelector(`[data-section="${sectionName}"]`);
    if (menuItem) {
        menuItem.click();
    }
}

// Initialize profile dropdown
function initializeProfileDropdown() {
    const profileBtn = document.getElementById('profile-btn');
    const profileMenu = document.getElementById('profile-menu');
    
    if (profileBtn && profileMenu) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            profileMenu.classList.toggle('hidden');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!profileBtn.contains(e.target) && !profileMenu.contains(e.target)) {
                profileMenu.classList.add('hidden');
            }
        });
    }
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('quick-search');
    
    if (searchInput) {
        // Focus on Ctrl + K
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
            
            // Focus search when pressing '/'
            if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
                e.preventDefault();
                searchInput.focus();
            }
        });
        
        // Handle search
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    handleSearch(query);
                    searchInput.value = '';
                }
            }
        });
    }
}

function handleSearch(query) {
    // Show meme motivator for searching
    if (memeMotivator) {
        memeMotivator.showMeme('learning');
    }
    
    // Navigate to classroom and pre-fill question
    navigateTo('classroom');
    
    // Set query in chat input after a short delay
    setTimeout(() => {
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.value = query;
            chatInput.focus();
        }
    }, 500);
}

// Initialize quick actions
function initializeQuickActions() {
    // These are handled by onclick attributes in HTML
}

// Show welcome rotating message
function showWelcomeMessage() {
    const greetings = [
        'Chaliye, padhai shuru karte hain! 📚',
        'Kya aaj kuch naya seekhenge? 🤔',
        'Aapka favorite subject kaunsa hai? 😊',
        'Manish Sir aapke saath hai! 🙏',
        'Chalo, ek aur question solve karte hain! 🎯',
        'Aaj ka din amazing banayenge! ✨'
    ];
    
    let currentIndex = 0;
    const greetingElement = document.getElementById('rotating-greeting');
    
    if (greetingElement) {
        setInterval(() => {
            currentIndex = (currentIndex + 1) % greetings.length;
            greetingElement.textContent = greetings[currentIndex];
        }, 4000);
    }
}

// Ask question from suggestion chips
function askQuestion(question) {
    navigateTo('classroom');
    
    setTimeout(() => {
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.value = question;
            chatInput.focus();
        }
    }, 500);
}

// Trigger file upload (for scan)
function triggerFileUpload() {
    const fileInput = document.getElementById('scan-file-input');
    if (fileInput) {
        fileInput.click();
    }
}

// Open camera
function openCamera() {
    const cameraModal = document.getElementById('camera-modal');
    if (cameraModal) {
        cameraModal.classList.remove('hidden');
        // Initialize camera (will be handled by ocr-scanner.js)
        if (typeof initializeCamera === 'function') {
            initializeCamera();
        }
    }
}

function closeCamera() {
    const cameraModal = document.getElementById('camera-modal');
    if (cameraModal) {
        cameraModal.classList.add('hidden');
        // Stop camera stream
        if (typeof stopCamera === 'function') {
            stopCamera();
        }
    }
}

// Paste from clipboard
function pasteFromClipboard() {
    navigator.clipboard.readText()
        .then(text => {
            // Create a text file and process it
            const blob = new Blob([text], { type: 'text/plain' });
            const file = new File([blob], 'pasted-text.txt', { type: 'text/plain' });
            
            // Process the "file"
            if (typeof handleFileUpload === 'function') {
                handleFileUpload([file]);
            }
        })
        .catch(err => {
            alert('Clipboard access nahi hai! Image paste karne ke liye image copy karo.');
        });
}

// Logout function
function logout() {
    // Clear user session
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    
    // Show logout message
    alert('Manish Sir ne aapse alvida kaha! Phir milenge! 👋');
    
    // Redirect to login
    window.location.href = 'login.html';
}

// Initialize chat (will be called when classroom section is shown)
function initializeChat() {
    console.log('Chat initialized');
    // Chat functionality is in js/chat.js
}

// Initialize scan (will be called when scan section is shown)
function initializeScan() {
    console.log('Smart Scan initialized');
    // Scan functionality is in js/ocr-scanner.js
}

// Close meme
function closeMeme() {
    const memePopup = document.getElementById('meme-motivator');
    if (memePopup) {
        memePopup.classList.add('hidden');
    }
}

// Toggle music player
document.addEventListener('DOMContentLoaded', () => {
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            const player = document.getElementById('music-player');
            if (player) {
                player.classList.toggle('hidden');
            }
        });
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to close modals
    if (e.key === 'Escape') {
        closeCamera();
        closeMeme();
        const profileMenu = document.getElementById('profile-menu');
        if (profileMenu && !profileMenu.classList.contains('hidden')) {
            profileMenu.classList.add('hidden');
        }
    }
});

// Show notification
function showNotification(title, message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#27AE60' : type === 'error' ? '#E74C3C' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10001;
        animation: slideDown 0.3s ease;
        max-width: 350px;
    `;
    
    notification.innerHTML = `
        <strong>${title}</strong>
        <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem;">${message}</p>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);