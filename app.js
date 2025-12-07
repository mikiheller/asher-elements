// ===== Element Explorer - Main App =====

// ===== Stars Background =====
function createStars() {
    const starsContainer = document.getElementById('stars');
    const numberOfStars = 100;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Random size
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Random twinkle animation
        star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
        star.style.setProperty('--delay', `${Math.random() * 5}s`);
        
        starsContainer.appendChild(star);
    }
}

// ===== Mascot Messages =====
const mascotMessages = [
    "Hi there, explorer! I'm <strong>Atom</strong>! Ready to discover the tiny building blocks of EVERYTHING? Let's go on an adventure!",
    "Did you know that <strong>everything</strong> around you is made of atoms? Even YOU!",
    "Atoms are like tiny LEGO pieces that build our whole universe! 🧱",
    "Some atoms have lots of parts, some have just a few. Let's learn about them!",
    "Click on any level to start learning about the amazing world of atoms!",
    "You're going to be an <strong>atom expert</strong> in no time! 🌟",
    "Ready to explore? Each level has fun games and cool facts!",
    "The best scientists are curious ones - just like you! 🔬"
];

let currentMessageIndex = 0;

function changeMascotMessage() {
    const speechBubble = document.getElementById('speechBubble');
    const mascotText = document.getElementById('mascotText');
    
    // Animate out
    speechBubble.style.animation = 'none';
    speechBubble.offsetHeight; // Trigger reflow
    speechBubble.style.animation = 'bounceIn 0.6s ease-out';
    
    // Change message
    currentMessageIndex = (currentMessageIndex + 1) % mascotMessages.length;
    mascotText.innerHTML = mascotMessages[currentMessageIndex];
}

// ===== Level Card Interactions =====
function setupLevelCards() {
    const levelCards = document.querySelectorAll('.level-card');
    
    levelCards.forEach(card => {
        // Make cards keyboard accessible
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        // Click handler
        card.addEventListener('click', () => handleLevelClick(card));
        
        // Keyboard handler
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLevelClick(card);
            }
        });
        
        // Hover sound effect (visual feedback for now)
        card.addEventListener('mouseenter', () => {
            if (card.dataset.unlocked === 'true') {
                // Add a little bounce
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = 'pulse 0.3s ease-out';
            }
        });
    });
}

// Add pulse animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes pulse {
        0%, 100% { transform: translateY(-5px) scale(1.02); }
        50% { transform: translateY(-5px) scale(1.04); }
    }
`;
document.head.appendChild(styleSheet);

function handleLevelClick(card) {
    const level = card.dataset.level;
    const isUnlocked = card.dataset.unlocked === 'true';
    
    if (!isUnlocked) {
        // Show "locked" message
        showMascotResponse("Complete the earlier levels first to unlock this one! 🔒");
        return;
    }
    
    // Show loading message then navigate
    const levelTitles = {
        0: "The Four Forces",
        1: "Meet the Particles",
        2: "Neutron Glue",
        3: "Build an Atom",
        4: "Atoms vs Elements",
        5: "Favorite Elements",
        6: "Molecules",
        7: "Ions",
        8: "Compounds",
        9: "The Periodic Table"
    };
    
    showMascotResponse(`Let's explore <strong>${levelTitles[level]}</strong>! 🚀`);
    
    // Add click animation
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = '';
        // Navigate to level page (will be created later)
        // For now, just log it
        console.log(`Navigating to Level ${level}: ${levelTitles[level]}`);
        
        // Future: window.location.href = `levels/level${level}.html`;
    }, 200);
}

function showMascotResponse(message) {
    const mascotText = document.getElementById('mascotText');
    const speechBubble = document.getElementById('speechBubble');
    
    // Animate bubble
    speechBubble.style.animation = 'none';
    speechBubble.offsetHeight;
    speechBubble.style.animation = 'bounceIn 0.6s ease-out';
    
    // Update text
    mascotText.innerHTML = message;
}

// ===== Progress Tracking (Local Storage) =====
function loadProgress() {
    const progress = JSON.parse(localStorage.getItem('elementExplorerProgress')) || {
        completedLevels: [],
        currentLevel: 0
    };
    
    return progress;
}

function saveProgress(progress) {
    localStorage.setItem('elementExplorerProgress', JSON.stringify(progress));
}

function updateLevelStates() {
    const progress = loadProgress();
    const levelCards = document.querySelectorAll('.level-card');
    
    levelCards.forEach(card => {
        const level = parseInt(card.dataset.level);
        
        // For demo purposes, all levels are unlocked
        // In production, you might want:
        // const isUnlocked = level === 0 || progress.completedLevels.includes(level - 1);
        // card.dataset.unlocked = isUnlocked ? 'true' : 'false';
        
        if (progress.completedLevels.includes(level)) {
            card.querySelector('.level-status').innerHTML = `
                <span class="status-icon">✅</span>
                <span>Completed!</span>
            `;
        }
    });
}

// ===== Particle Effects on Click =====
function createParticleEffect(x, y) {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCB77', '#95E1D3'];
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${x}px;
            top: ${y}px;
        `;
        
        document.body.appendChild(particle);
        
        // Animate particle
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 100 + Math.random() * 50;
        const targetX = x + Math.cos(angle) * velocity;
        const targetY = y + Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - x}px, ${targetY - y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}

// Add click particle effects
document.addEventListener('click', (e) => {
    if (e.target.closest('.level-card') || e.target.closest('.mascot')) {
        createParticleEffect(e.clientX, e.clientY);
    }
});

// ===== Initialize App =====
function init() {
    createStars();
    setupLevelCards();
    updateLevelStates();
    
    // Mascot click to change message
    const mascot = document.getElementById('mascot');
    mascot.addEventListener('click', changeMascotMessage);
    
    // Auto-change mascot message every 10 seconds
    setInterval(changeMascotMessage, 15000);
    
    console.log('🔬 Element Explorer initialized!');
    console.log('Ready to teach about atoms and elements!');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

