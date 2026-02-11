// ===========================
// Configuration
// ===========================

const valentineMessage = "Your birthday comes first… But I can't wait for Valentine's Day… So here is your early Valentine surprise ❤️";

const finalLetterMessage = "Happy Birthday and Happy Valentine's Day in advance. You are the most incredible person I've ever met, and I feel so lucky to have you in my life. Every moment with you is a treasure, and I can't wait to create a million more memories together. Thank you for being you, for your love, your laughter, and for making every day brighter. I love you more than words can express. ❤️";

// ===========================
// Particles Background
// ===========================

function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = window.innerWidth > 768 ? 50 : 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const left = Math.random() * 100;
        const duration = 8 + Math.random() * 12;
        const delay = Math.random() * 5;
        const drift = (Math.random() - 0.5) * 100;
        
        particle.style.left = `${left}%`;
        particle.style.setProperty('--duration', `${duration}s`);
        particle.style.setProperty('--delay', `${delay}s`);
        particle.style.setProperty('--drift', `${drift}px`);
        
        container.appendChild(particle);
    }
}

// ===========================
// Section Navigation
// ===========================

function showSection(sectionId) {
    const allSections = document.querySelectorAll('.section');
    const targetSection = document.getElementById(sectionId);
    
    allSections.forEach(section => {
        section.classList.remove('active');
    });
    
    setTimeout(() => {
        targetSection.classList.add('active');
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// ===========================
// Confetti Animation
// ===========================

function createConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiCount = window.innerWidth > 768 ? 200 : 100;
    const confetti = [];
    const colors = ['#ff2e63', '#ff5e78', '#ffd6e0', '#ffffff', '#ffb3c6'];
    
    class Confetto {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 3;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < confettiCount; i++) {
        confetti.push(new Confetto());
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach(c => {
            c.update();
            c.draw();
        });
        requestAnimationFrame(animateConfetti);
    }
    
    animateConfetti();
}

// ===========================
// Heart Rain Animation
// ===========================

function createHeartRain() {
    const container = document.getElementById('hearts-container');
    const heartCount = window.innerWidth > 768 ? 30 : 20;
    const hearts = ['❤️', '💕', '💖', '💗', '💓'];
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        const left = Math.random() * 100;
        const duration = 5 + Math.random() * 5;
        const delay = Math.random() * 5;
        const drift = (Math.random() - 0.5) * 200;
        
        heart.style.left = `${left}%`;
        heart.style.setProperty('--duration', `${duration}s`);
        heart.style.setProperty('--delay', `${delay}s`);
        heart.style.setProperty('--drift', `${drift}px`);
        
        container.appendChild(heart);
    }
}

// ===========================
// Typing Effect
// ===========================

function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        } else {
            element.classList.remove('typing-text');
        }
    }
    
    type();
}

// ===========================
// Fireworks Animation
// ===========================

function createFireworks() {
    const container = document.getElementById('fireworks');
    const colors = ['#ff2e63', '#ff5e78', '#ffd6e0', '#ffb3c6'];
    
    function createFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.6);
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework';
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 50 + Math.random() * 100;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1500);
        }
    }
    
    // Create multiple fireworks
    for (let i = 0; i < 5; i++) {
        setTimeout(createFirework, i * 600);
    }
    
    // Continue creating fireworks
    setInterval(() => {
        createFirework();
    }, 3000);
}

// ===========================
// Photo Gallery Animation
// ===========================

function initGallery() {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach((card, index) => {
        card.style.setProperty('--memory', index + 1);
    });
}

// ===========================
// Background Music
// ===========================

function initMusic() {
    const music = document.getElementById('bgMusic');
    
    // Try to play music (may be blocked by browser)
    const playMusic = () => {
        music.play().catch(err => {
            console.log('Auto-play prevented. Music will play after user interaction.');
        });
    };
    
    // Attempt to play on first user interaction
    document.addEventListener('click', playMusic, { once: true });
}

// ===========================
// Event Listeners
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize
    createParticles();
    initGallery();
    initMusic();
    
    // Start button
    const startBtn = document.getElementById('startBtn');
    startBtn.addEventListener('click', () => {
        showSection('birthday');
        setTimeout(createConfetti, 500);
    });
    
    // Continue button
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.addEventListener('click', () => {
        showSection('valentine');
        setTimeout(() => {
            createHeartRain();
            const typingElement = document.getElementById('typingText');
            typeWriter(typingElement, valentineMessage, 50);
        }, 800);
    });
    
    // Heart button
    const heartBtn = document.getElementById('heartBtn');
    heartBtn.addEventListener('click', () => {
        showSection('memories');
    });
    
    // Final button
    const finalBtn = document.getElementById('finalBtn');
    finalBtn.addEventListener('click', () => {
        showSection('final');
        setTimeout(() => {
            const letterElement = document.getElementById('finalLetter');
            typeWriter(letterElement, finalLetterMessage, 40);
            createFireworks();
        }, 800);
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const canvas = document.getElementById('confetti-canvas');
            if (canvas) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        }, 250);
    });
});

// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Prevent Right Click on Images (Optional)
// ===========================

document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});