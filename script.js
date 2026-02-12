// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Move the "No" button away playfully
let moveCount = 0;
function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    moveCount++;
    
    // Make it harder to click
    if (moveCount > 3) {
        noBtn.style.opacity = '0.5';
    }
}

// Play "No" animation
function playNo() {
    alert('Come on! You know the answer! 😉');
}

// Celebrate "Yes" with confetti and hearts
function celebrateYes() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    celebration.classList.add('show');
    
    // Create confetti
    createConfetti();
    
    // Create floating hearts
    createFloatingHearts();
    
    // Disable the yes button
    document.getElementById('yesBtn').disabled = true;
    document.getElementById('yesBtn').style.opacity = '0.6';
    document.getElementById('yesBtn').style.cursor = 'not-allowed';
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff1744', '#ff69b4', '#ffc0cb', '#ffb6c1', '#ffd1dc'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${2 + Math.random() * 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000);
    }
}

// Create floating hearts
function createFloatingHearts() {
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.fontSize = (20 + Math.random() * 40) + 'px';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `rise ${3 + Math.random() * 2}s ease-out forwards`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }
}

// Add keyframe animations dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes rise {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh) scale(0.5);
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `slideInUp 0.6s ease-out`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all day cards
document.querySelectorAll('.day-card').forEach(card => {
    observer.observe(card);
});

// Initialize floating hearts on page load
window.addEventListener('load', () => {
    createInitialHearts();
});

function createInitialHearts() {
    const heartCount = 5;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '-50px';
            heart.style.fontSize = '30px';
            heart.style.zIndex = '1';
            heart.style.pointerEvents = 'none';
            heart.style.opacity = '0.3';
            heart.style.animation = `float ${8 + Math.random() * 4}s linear infinite`;
            
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 12000);
        }, i * 2000);
    }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Page scroll animations
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.floating-hearts');
    if (parallax) {
        parallax.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
});
// Music Control
        // TO ADD MUSIC: 
        // 1. Upload your music file (MP3) to GitHub repository
        // 2. Name it: romantic-song.mp3 (or any name you like)
        // 3. Uncomment the code below and update the filename
        
        
        const bgMusic = document.getElementById('bgMusic');
        const musicControl = document.getElementById('musicControl');
        let musicPlaying = false;

        // Set initial volume (0.0 to 1.0)
        bgMusic.volume = 0.5; // 50% volume

        musicControl.addEventListener('click', () => {
            if (musicPlaying) {
                bgMusic.pause();
                musicControl.innerHTML = '🎵 Play Music';
                musicControl.style.background = 'rgba(255, 255, 255, 0.9)';
                musicControl.style.color = '#333';
            } else {
                bgMusic.play();
                musicControl.innerHTML = '🎵 Pause Music';
                musicControl.style.background = 'linear-gradient(135deg, var(--rose-pink), var(--deep-rose))';
                musicControl.style.color = 'white';
            }
            musicPlaying = !musicPlaying;
        });

        // Optional: Fade in music when starting
        bgMusic.addEventListener('play', () => {
            bgMusic.volume = 0;
            let fadeIn = setInterval(() => {
                if (bgMusic.volume < 0.5) {
                    bgMusic.volume += 0.05;
                } else {
                    clearInterval(fadeIn);
                }
            }, 100);
        });
        
