/* ==========================================
   QUOTES CAROUSEL
   Rotating inspirational quotes
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    const quotes = document.querySelectorAll('.quote-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    let currentQuote = 0;

    function showQuote(index) {
        // Hide all quotes
        quotes.forEach(quote => quote.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current quote
        if (quotes[index]) {
            quotes[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }

    function nextQuote() {
        currentQuote = (currentQuote + 1) % quotes.length;
        showQuote(currentQuote);
    }

    // Auto-rotate every 5 seconds
    setInterval(nextQuote, 5000);

    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentQuote = index;
            showQuote(currentQuote);
        });
    });
});