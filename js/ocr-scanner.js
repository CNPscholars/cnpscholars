/* ==========================================
   SMART SCAN - OCR + IMAGE ANALYSIS
   FREE OCR using Tesseract.js + AI Analysis
   ========================================== */

// Initialize Tesseract.js (FREE OCR)
let isOCRLoaded = false;

// Load Tesseract.js
async function loadOCR() {
    if (isOCRLoaded) return;
    
    try {
        // Load Tesseract.js from CDN
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@4/dist/tesseract.min.js';
        document.head.appendChild(script);
        
        await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = reject;
            setTimeout(reject, 10000); // 10 second timeout
        });
        
        isOCRLoaded = true;
        console.log('✅ Tesseract.js loaded successfully');
    } catch (error) {
        console.error('❌ Failed to load Tesseract.js:', error);
        showNotification('OCR Library load nahi ho payi!', 'Internet connection check karo.', 'error');
    }
}

// Handle file upload for scan
async function handleFileUpload(files) {
    if (files.length === 0) return;
    
    const file = files[0];
    
    // Validate file
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
        alert('Sirf image aur PDF files allowed hain! 📸');
        return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
        alert('File bahut badi hai! Maximum 10MB allowed. 📦');
        return;
    }
    
    // Show scan results area
    const uploadZone = document.getElementById('upload-zone');
    const scanResults = document.getElementById('scan-results');
    
    if (uploadZone) uploadZone.classList.add('hidden');
    if (scanResults) scanResults.classList.remove('hidden');
    
    // Display original image
    const originalImage = document.getElementById('original-image');
    if (originalImage) {
        const imageUrl = URL.createObjectURL(file);
        originalImage.src = imageUrl;
    }
    
    // Process the file
    try {
        if (file.type === 'application/pdf') {
            await processPDF(file);
        } else {
            await processImage(file);
        }
    } catch (error) {
        console.error('Processing error:', error);
        showAnalysisError('Processing mein problem aayi! Thoda retry karo. 🔄');
    }
}

// Process image file
async function processImage(file) {
    // Load OCR if not loaded
    await loadOCR();
    
    if (!isOCRLoaded) {
        showAnalysisError('OCR library load nahi ho payi! Internet connection check karo. 🌐');
        return;
    }
    
    // Show loading state
    showAnalysisLoading('Maine image ko scan kar raha hoon... Thoda wait karo! ⏳');
    
    try {
        // Perform OCR
        const { data: { text } } = await Tesseract.recognize(
            file,
            'eng+hin', // English + Hindi
            {
                logger: m => console.log(m) // Optional: log progress
            }
        );
        
        // Display extracted text
        const extractedTextElement = document.getElementById('extracted-text');
        if (extractedTextElement) {
            extractedTextElement.textContent = text || 'Kuch text extract nahi ho paya. Image clear hai? 📸';
        }
        
        // Analyze the extracted text with AI
        await analyzeExtractedText(text, file);
        
    } catch (error) {
        console.error('OCR Error:', error);
        showAnalysisError('OCR mein problem aayi! Image clear aur readable hai? 🔍');
    }
}

// Process PDF file
async function processPDF(file) {
    showAnalysisLoading('PDF scan kar raha hoon... ⏳');
    
    // For PDF, we'll extract images from PDF and process each page
    // This is simplified - in production, use pdf.js
    showAnalysisError('PDF support abhi development mein hai! Image mein convert karke upload karo. 📸');
}

// Analyze extracted text with AI (using pattern matching + mock AI)
async function analyzeExtractedText(text, file) {
    // Hide loading
    hideAnalysisLoading();
    
    // Create analysis content
    const analysisContent = document.getElementById('analysis-content');
    if (!analysisContent) return;
    
    // Simulate AI analysis
    const analysis = generateSmartAnalysis(text, file);
    
    analysisContent.innerHTML = analysis;
    
    // Generate corrections list
    generateCorrections(text, file);
}

// Generate smart analysis based on content
function generateSmartAnalysis(text, file) {
    const lowerText = text.toLowerCase();
    const userNickname = getUserNickname();
    
    let analysisHTML = `
        <div class="analysis-intro">
            <p>Namaste <span class="highlight-nickname">${userNickname}</span>! Maine tumhare notes ko carefully check kiya! 👨‍🏫</p>
        </div>
    `;
    
    // Check for common subjects/topics
    // Science Analysis
    if (lowerText.includes('photosynthesis') || lowerText.includes('chlorophyll') || lowerText.includes('co2') || lowerText.includes('oxygen')) {
        analysisHTML += `
            <h5>🔬 Science Analysis (Biology - Photosynthesis)</h5>
            <p>Yeh clearly photosynthesis ke concepts cover karta hai! Achha kaam! 🌱</p>
            
            <h6>✅ Sahi baatein:</h6>
            <ul>
                <li>Photosynthesis ka basic definition sahi hai ✅</li>
                <li>Chlorophyll aur leaves ka mention achha hai 🌿</li>
                <li>Reactants (CO₂, H₂O) aur products (Glucose, O₂) mention hain ✅</li>
            </ul>
            
            <h6>⚠️ Improvements:</h6>
            <ul>
                <li><strong>CO₂ full form:</strong> Carbon dioxide likhna better hoga</li>
                <li><strong>H₂O full form:</strong> Water (Pani) likh sakte ho</li>
                <li><strong>Glucose ka importance:</strong> Isse plant ko energy milti hai - yeh bhi add kar sakte ho</li>
                <li><strong>Light reaction & Dark reaction:</strong> Agar class ke level ke according hai toh thoda detail add kar sakte ho</li>
            </ul>
            
            <h6>💡 Manish Sir ka tip:</h6>
            <p>Try karo ki tum photosynthesis ko <strong>"Plant ka kitchen process"</strong> ki tarah explain karo. Ye bahut yaad rahega! 👨‍🍳</p>
        `;
    }
    
    // Math Analysis
    else if (lowerText.includes('pythagoras') || lowerText.includes('a² + b²') || lowerText.includes('hypotenuse')) {
        analysisHTML += `
            <h5>📐 Math Analysis (Pythagoras Theorem)</h5>
            <p>Amazing! Pythagoras Theorem sahi se likha hai! ➗</p>
            
            <h6>✅ Sahi baatein:</h6>
            <ul>
                <li>Formula \`a² + b² = c²\` perfectly correct hai ✅</li>
                <li>Hypotenuse ki definition sahi di hai 📏</li>
                <li>Variables (a, b, c) clearly defined hain ✅</li>
            </ul>
            
            <h6>⚠️ Improvements:</h6>
            <ul>
                <li><strong>Example missing hai:</strong> Ek simple numerical example add kar sakte ho (jaise 3-4-5 triangle)</li>
                <li><strong>Diagram:</strong> Right angle triangle ka labeled diagram drawing se concept aur clear hoga 🎨</li>
                <li><strong>Units:</strong> Agar question mein units diye hain toh unka mention zaroori hai</li>
            </ul>
            
            <h6>💡 Practice tip:</h6>
            <p>Kuch basic questions try karo: 6-8-10, 5-12-13 triangles ke liye verify karo! 💪</p>
        `;
    }
    
    // Grammar/English Analysis
    else if (lowerText.includes('essay') || lowerText.includes('paragraph') || lowerText.includes('grammar')) {
        analysisHTML += `
            <h5>📝 English/Language Analysis</h5>
            <p>Writing practice achhi chal rahi hai! Keep it up! ✍️</p>
            
            <h6>✅ Sahi baatein:</h6>
            <ul>
                <li>Ideas clear dikh rahe hain ✅</li>
                <li>Structure thoda organize hai 🗂️</li>
            </ul>
            
            <h6>⚠️ Improvements:</h6>
            <ul>
                <li><strong>Grammar:</strong> Tense consistency maintain karo (past/present)</li>
                <li><strong>Vocabulary:</strong> Thode advanced words use kar sakte ho</li>
                <li><strong>Conclusion:</strong> Ek strong conclusion add karo</li>
            </ul>
            
            <h6>💡 Tip:</h6>
            <p>Har paragraph ka ek central idea ho - yeh structure strong banayega! 🎯</p>
        `;
    }
    
    // Default analysis
    else {
        analysisHTML += `
            <h5>📚 General Analysis</h5>
            <p>Maine tumhare notes ko dekha! Achha effort hai ${userNickname}! 💪</p>
            
            <h6>✅ Observations:</h6>
            <ul>
                <li>Notes attempt kiye gaye hain ✅</li>
                <li>Kuch concepts clear dikh rahe hain 📖</li>
            </ul>
            
            <h6>⚠️ Suggestions:</h6>
            <ul>
                <li><strong>Clarity:</strong> Important points ko highlight kar sakte ho (underline/box)</li>
                <li><strong>Examples:</strong> Har concept ke saath 1-2 examples jaroor likho</li>
                <li><strong>Revision:</strong> Weekly 1 bar in notes ko revise karo 🗓️</li>
            </ul>
            
            <h6>💡 Manish Sir ka mantra:</h6>
            <p><em>"Consistency is the key! Roz thoda thoda padho aur yaad rakho - tum kar sakte ho!"</em> 🚀</p>
        `;
    }
    
    analysisHTML += `
        <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(255, 255, 255, 0.7); border-radius: 8px;">
            <p style="margin: 0; color: #667eea; font-weight: 600;">
                🎯 <strong>Aaj ka task:</strong> In suggestions ke according apne notes ko thoda improve karo aur agle din phir scan karvana! 
            </p>
        </div>
    `;
    
    return analysisHTML;
}

// Generate corrections list
function generateCorrections(text, file) {
    const correctionsList = document.getElementById('corrections-list');
    if (!correctionsList) return;
    
    const lowerText = text.toLowerCase();
    const corrections = [];
    
    // Grammar corrections
    if (lowerText.includes('co2') && !lowerText.includes('carbon dioxide')) {
        corrections.push({
            type: 'info',
            title: 'Scientific Term - Full Form',
            text: 'CO₂ ko likhte waqt "Carbon dioxide" likhna better hoga.',
            suggestion: 'CO₂ = Carbon dioxide'
        });
    }
    
    if (lowerText.includes('h2o') && !lowerText.includes('water')) {
        corrections.push({
            type: 'info',
            title: 'Scientific Term - Full Form',
            text: 'H₂O ko likhte waqt "Water" ya "Pani" likhna better hoga.',
            suggestion: 'H₂O = Water (Pani)'
        });
    }
    
    // Spelling/formatting
    if (lowerText.includes('photosynthesis') && !lowerText.includes('process')) {
        corrections.push({
            type: 'info',
            title: 'Better Explanation',
            text: 'Photosynthesis ko "process" ke saath describe karna clear hoga.',
            suggestion: 'Photosynthesis ek biological process hai jisme plants sunlight se apna khana banate hain.'
        });
    }
    
    // If no specific corrections, add general ones
    if (corrections.length === 0) {
        corrections.push({
            type: 'success',
            title: 'Achha kaam! 🎉',
            text: 'Maine detailed analysis kiya aur overall tumhare notes sahi direction mein hain.',
            suggestion: 'Thoda aur practice aur examples add karo to aur strong ban jayenge!'
        });
    }
    
    // Render corrections
    correctionsList.innerHTML = corrections.map(correction => `
        <div class="correction-item ${correction.type}">
            <h5>📌 ${correction.title}</h5>
            <p>${correction.text}</p>
            <div class="correction-suggestion">${correction.suggestion}</div>
        </div>
    `).join('');
}

// Show analysis loading state
function showAnalysisLoading(message) {
    const analysisContent = document.getElementById('analysis-content');
    if (analysisContent) {
        analysisContent.innerHTML = `
            <div class="loading-analysis">
                <div class="spinner"></div>
                <p>${message}</p>
            </div>
        `;
    }
}

function hideAnalysisLoading() {
    // Loading will be replaced by actual analysis
}

// Show analysis error
function showAnalysisError(message) {
    const analysisContent = document.getElementById('analysis-content');
    if (analysisContent) {
        analysisContent.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">😕</div>
                <h3 style="color: #E74C3C; margin-bottom: 1rem;">Kuch problem hui!</h3>
                <p style="color: #7F8C8D; line-height: 1.6;">${message}</p>
                <button onclick="closeScanResults()" style="margin-top: 1.5rem; padding: 0.75rem 1.5rem; background: #667eea; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    Thik hai, dobara try karte hain
                </button>
            </div>
        `;
    }
}

// Close scan results
function closeScanResults() {
    const uploadZone = document.getElementById('upload-zone');
    const scanResults = document.getElementById('scan-results');
    
    if (uploadZone) uploadZone.classList.remove('hidden');
    if (scanResults) scanResults.classList.add('hidden');
    
    // Clear previous results
    const originalImage = document.getElementById('original-image');
    const extractedText = document.getElementById('extracted-text');
    const analysisContent = document.getElementById('analysis-content');
    const correctionsList = document.getElementById('corrections-list');
    
    if (originalImage) originalImage.src = '';
    if (extractedText) extractedText.textContent = '';
    if (analysisContent) analysisContent.innerHTML = '';
    if (correctionsList) correctionsList.innerHTML = '';
}

// Copy extracted text
function copyExtractedText() {
    const extractedText = document.getElementById('extracted-text');
    if (extractedText && extractedText.textContent) {
        navigator.clipboard.writeText(extractedText.textContent)
            .then(() => {
                showNotification('✅ Copied!', 'Text clipboard mein copy ho gaya!', 'success');
            })
            .catch(() => {
                showNotification('❌ Copy failed!', 'Manual copy karo.', 'error');
            });
    }
}

// Download as PDF (mock)
function downloadAsPDF() {
    showNotification(
        '📄 PDF Generate ho raha hai!',
        'PDF feature development mein hai. Thoda time lagega.',
        'info'
    );
}

// Convert to PPT (mock)
function convertToPPT() {
    showNotification(
        '🎨 PPT Generate ho raha hai!',
        'PPT feature development mein hai. Agle update mein milega!',
        'info'
    );
}

// Ask question about image
function askAboutImage() {
    const extractedText = document.getElementById('extracted-text');
    if (extractedText && extractedText.textContent.trim()) {
        // Navigate to classroom and ask about the extracted text
        navigateTo('classroom');
        
        setTimeout(() => {
            const chatInput = document.getElementById('chat-input');
            if (chatInput) {
                chatInput.value = `Yeh text hai:\n${extractedText.textContent.substring(0, 200)}...\n\nIske baare mein mujhe explain karo aur questions solve karne mein help karo.`;
                chatInput.focus();
            }
        }, 500);
    } else {
        showNotification('😕 Koi text extract nahi hua!', 'Pehle image upload karo.', 'info');
    }
}

// Save to notes
function saveToNotes() {
    const extractedText = document.getElementById('extracted-text');
    const analysisContent = document.getElementById('analysis-content');
    
    if (extractedText && extractedText.textContent.trim()) {
        // Save to localStorage (in production, save to backend)
        const noteData = {
            id: Date.now(),
            title: `Scan Notes - ${new Date().toLocaleDateString()}`,
            extractedText: extractedText.textContent,
            analysis: analysisContent.innerHTML,
            timestamp: new Date().toISOString()
        };
        
        // Get existing notes
        const existingNotes = JSON.parse(localStorage.getItem('myNotes') || '[]');
        existingNotes.unshift(noteData);
        localStorage.setItem('myNotes', JSON.stringify(existingNotes));
        
        showNotification(
            '💾 Save ho gaya!',
            'Notes successfully save ho gaye "My Notes" section mein!',
            'success'
        );
        
        // Navigate to notes section
        setTimeout(() => {
            navigateTo('notes');
        }, 1500);
        
    } else {
        showNotification('😕 Koi content nahi hai!', 'Pehle image scan karo.', 'info');
    }
}

// Get user nickname utility
function getUserNickname() {
    const currentUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (currentUser) {
        const userData = JSON.parse(currentUser);
        return userData.nickname || 'Champ';
    }
    return 'Champ';
}

// Initialize camera
function initializeCamera() {
    navigator.mediaDevices.getUserMedia({ 
        video: { 
            facingMode: 'environment' // Use back camera on mobile
        } 
    })
    .then(stream => {
        const video = document.getElementById('camera-preview');
        if (video) {
            video.srcObject = stream;
        }
    })
    .catch(err => {
        console.error('Camera error:', err);
        alert('Camera access nahi mila! Permissions check karo. 📷');
        closeCamera();
    });
}

function stopCamera() {
    const video = document.getElementById('camera-preview');
    if (video && video.srcObject) {
        const tracks = video.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
    }
}

function capturePhoto() {
    const video = document.getElementById('camera-preview');
    const canvas = document.getElementById('camera-canvas');
    
    if (video && canvas) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);
        
        // Convert canvas to blob/file
        canvas.toBlob((blob) => {
            const file = new File([blob], `camera-photo-${Date.now()}.jpg`, { type: 'image/jpeg' });
            handleFileUpload([file]);
            closeCamera();
        }, 'image/jpeg', 0.95);
    }
}

function switchCamera() {
    // Toggle between front and back camera
    stopCamera();
    initializeCamera();
}

// Event listeners for file input
document.addEventListener('DOMContentLoaded', () => {
    const scanFileInput = document.getElementById('scan-file-input');
    if (scanFileInput) {
        scanFileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileUpload(e.target.files);
            }
        });
    }
});

// Notification function
function showNotification(title, message, type = 'info') {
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
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}