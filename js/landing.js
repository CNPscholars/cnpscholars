/* ==========================================
   LANDING PAGE INTERACTIONS
   Smooth scrolling and animations
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Rotating messages in hero section
    const messages = [
        "Ask me anything! I'm here 24/7 to help you! 📚",
        "Koi bhi doubt ho, befikar pooch lo! 🤔",
        "Chalo, aaj kuch naya seekhte hain! 🌟",
        "Main tumhare saath hoon! 💪",
        "Ready to ace your exams? 🎯"
    ];

    let currentMessageIndex = 0;
    const messageElement = document.getElementById('rotating-message');

    if (messageElement) {
        setInterval(() => {
            currentMessageIndex = (currentMessageIndex + 1) % messages.length;
            messageElement.style.opacity = '0';
            
            setTimeout(() => {
                messageElement.textContent = messages[currentMessageIndex];
                messageElement.style.opacity = '1';
            }, 300);
        }, 4000);
    }

    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card, .subject-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});