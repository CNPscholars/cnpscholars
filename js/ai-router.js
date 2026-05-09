/* ==========================================
   AI ROUTER - FREE AI INTEGRATION
   Routes questions to FREE AI models
   ========================================== */

// FREE AI APIs configuration
const AI_CONFIG = {
    // Google Gemini (FREE tier - 60 requests/minute)
    gemini: {
        enabled: true,
        apiKey: '', // Add your API key when ready
        endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'
    },
    
    // Groq (FREE & FAST)
    groq: {
        enabled: true,
        apiKey: '', // Add your API key when ready
        endpoint: 'https://api.groq.com/openai/v1/chat/completions'
    },
    
    // Hugging Face (FREE)
    huggingface: {
        enabled: false,
        apiKey: '', // Add your API key when ready
        endpoint: 'https://api-inference.huggingface.co/models/'
    }
};

// Route question to appropriate AI model
async function routeToAI(question, context = {}) {
    // For now, using local pattern matching
    // When you're ready to add real AI, we'll integrate APIs here
    
    console.log('Question received:', question);
    console.log('Context:', context);
    
    // Pattern-based response (current implementation)
    return generateLocalResponse(question);
}

// Generate response locally (no API needed)
function generateLocalResponse(question) {
    // This is what's currently being used
    // It's FREE and works offline!
    return {
        success: true,
        response: "Local AI response - will be replaced with real AI when you add API keys",
        model: "pattern-matching"
    };
}

// Future: Google Gemini integration
async function callGemini(question) {
    if (!AI_CONFIG.gemini.apiKey) {
        console.log('Gemini API key not configured');
        return null;
    }
    
    try {
        const response = await fetch(`${AI_CONFIG.gemini.endpoint}?key=${AI_CONFIG.gemini.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: question
                    }]
                }]
            })
        });
        
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Gemini API error:', error);
        return null;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { routeToAI };
}