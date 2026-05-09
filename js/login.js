/* ... previous code stays same ... */

function showNicknameReveal(nickname, firstName) {
    // Hide signup form
    document.getElementById('signup-form').classList.add('hidden');
    
    // Show nickname reveal with meaning
    const nicknameReveal = document.getElementById('nickname-reveal');
    const nicknameData = nicknameGenerator.getNicknameWithMeaning(nickname);
    
    document.getElementById('user-nickname').textContent = nicknameData.nickname;
    
    // Add meaning below nickname
    const meaningElement = document.createElement('p');
    meaningElement.className = 'nickname-meaning';
    meaningElement.textContent = nicknameData.meaning;
    meaningElement.style.color = '#7F8C8D';
    meaningElement.style.fontSize = '1.1rem';
    meaningElement.style.marginTop = '1rem';
    
    const nicknameDisplay = document.querySelector('.nickname-display');
    if (!nicknameDisplay.querySelector('.nickname-meaning')) {
        nicknameDisplay.parentNode.insertBefore(meaningElement, nicknameDisplay.nextSibling);
    }
    
    nicknameReveal.classList.remove('hidden');
    
    // Add celebration animation with desi twist
    desiConfetti();
}

// Desi confetti with emojis! 🎉
function desiConfetti() {
    const emojis = ['🎉', '🎊', '🌟', '⭐', '✨', '🎯', '🏆', '👏', '🙌', '💪', '🔥', '🎈', '🎁'];
    
    for (let i = 0; i < 50; i++) {
        const confettiPiece = document.createElement('div');
        confettiPiece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confettiPiece.style.position = 'fixed';
        confettiPiece.style.fontSize = '2rem';
        confettiPiece.style.left = Math.random() * window.innerWidth + 'px';
        confettiPiece.style.top = '-50px';
        confettiPiece.style.zIndex = '10000';
        confettiPiece.style.pointerEvents = 'none';
        
        document.body.appendChild(confettiPiece);
        
        const duration = 2000 + Math.random() * 1000;
        const xMovement = (Math.random() - 0.5) * 300;
        const rotation = Math.random() * 720;
        
        confettiPiece.animate([
            { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) translateX(${xMovement}px) rotate(${rotation}deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confettiPiece.remove();
        }, duration);
    }
}

/* ... rest of the code stays same ... */