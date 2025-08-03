let noClickCount = 0;
const maxNoClicks = 7;

const noMessages = [
    "Come on, we're definitely best friends! 😊",
    "Really? But we have so much fun together! 🤔",
    "I think you're just being shy... 😉",
    "Okay, but deep down you know we're besties! 💭",
    "Fine, but I'm not giving up that easily! 😤",
    "Last chance... aren't we best friends? 🥺",
    "You can't escape friendship! We're meant to be BFFs! 💪"
];

const questionScreen = document.getElementById('question-screen');
const celebrationScreen = document.getElementById('celebration-screen');
const questionText = document.getElementById('question-text');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

// Add click event listeners
yesBtn.addEventListener('click', showCelebration);
noBtn.addEventListener('click', handleNoClick);

// Detect if device is mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           ('ontouchstart' in window) || 
           (navigator.maxTouchPoints > 0);
}

// Add button interaction effects
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    const isMobile = isMobileDevice();
    
    buttons.forEach(button => {
        if (!isMobile) {
            // Desktop hover effects
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.05)';
            });
            
            button.addEventListener('mouseleave', function() {
                if (this.id === 'no-btn') {
                    this.style.transform = `scale(${1 - (noClickCount * 0.1)})`;
                } else {
                    this.style.transform = `scale(${1 + (noClickCount * 0.1)})`;
                }
            });
            
            button.addEventListener('mousedown', function() {
                this.style.transform = 'translateY(2px) scale(0.98)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = 'translateY(-8px) scale(1.05)';
            });
        } else {
            // Mobile touch effects
            button.addEventListener('touchstart', function(e) {
                e.preventDefault();
                this.style.transform = 'scale(0.95)';
                this.style.transition = 'transform 0.1s ease';
            });
            
            button.addEventListener('touchend', function(e) {
                e.preventDefault();
                setTimeout(() => {
                    if (this.id === 'no-btn') {
                        this.style.transform = `scale(${1 - (noClickCount * 0.1)})`;
                    } else {
                        this.style.transform = `scale(${1 + (noClickCount * 0.1)})`;
                    }
                    this.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }, 100);
                
                // Trigger click after touch animation
                setTimeout(() => {
                    this.click();
                }, 150);
            });
            
            // Prevent double-tap zoom
            button.addEventListener('click', function(e) {
                if (e.detail > 1) {
                    e.preventDefault();
                }
            });
        }
    });
}

// Initialize button effects
addButtonEffects();

// Performance optimization for mobile devices
function optimizeForMobile() {
    const isMobile = isMobileDevice();
    const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
    
    if (isMobile || isLowEndDevice) {
        // Reduce particle count for better performance
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            if (index > 4) { // Keep only first 5 particles
                particle.style.display = 'none';
            }
        });
        
        // Reduce floating hearts
        const floatingHearts = document.querySelectorAll('.floating-heart');
        floatingHearts.forEach((heart, index) => {
            if (index > 2) { // Keep only first 3 floating hearts
                heart.style.display = 'none';
            }
        });
        
        // Simplify wave animations
        const waves = document.querySelectorAll('.wave');
        waves.forEach((wave, index) => {
            if (index > 3) { // Keep only first 4 waves
                wave.style.display = 'none';
            }
        });
    }
}

// Apply mobile optimizations
document.addEventListener('DOMContentLoaded', optimizeForMobile);

function handleNoClick() {
    if (noClickCount < maxNoClicks) {
        // Shake the question box with enhanced effect
        const questionBox = document.querySelector('.question-box');
        const questionIcon = document.querySelector('.question-icon');
        
        questionBox.style.animation = 'shake 0.6s ease-in-out';
        questionIcon.textContent = '😢';
        
        setTimeout(() => {
            questionBox.style.animation = '';
            questionIcon.textContent = '👫';
        }, 600);

        // Update the question text with a persuasive message
        questionText.style.transform = 'scale(0.8)';
        questionText.style.opacity = '0';
        
        setTimeout(() => {
            questionText.textContent = noMessages[noClickCount];
            questionText.style.transform = 'scale(1)';
            questionText.style.opacity = '1';
        }, 200);
        
        // Make the "No" button smaller and the "Yes" button bigger with smooth animation
        const noScale = 1 - (noClickCount * 0.12);
        const yesScale = 1 + (noClickCount * 0.15);
        
        noBtn.style.transform = `scale(${noScale})`;
        yesBtn.style.transform = `scale(${yesScale})`;
        
        // Change colors to make "Yes" more appealing
        const hue1 = 350 + noClickCount * 15;
        const hue2 = 20 + noClickCount * 15;
        const saturation = 70 + noClickCount * 5;
        const lightness = 60 + noClickCount * 3;
        
        yesBtn.style.background = `linear-gradient(135deg, 
            hsl(${hue1}, ${saturation}%, ${lightness}%) 0%, 
            hsl(${hue2}, ${saturation}%, ${lightness - 10}%) 50%, 
            hsl(${hue1 + 20}, ${saturation}%, ${lightness + 5}%) 100%)`;
        
        // Add glow effect to Yes button
        yesBtn.style.boxShadow = `0 0 ${20 + noClickCount * 5}px rgba(255, 107, 107, ${0.3 + noClickCount * 0.1})`;
        
        // Make No button less appealing
        noBtn.style.opacity = `${1 - (noClickCount * 0.1)}`;
        
        noClickCount++;
        
        // If we've reached the maximum, force them to choose yes
        if (noClickCount >= maxNoClicks) {
            noBtn.style.display = 'none';
            questionIcon.textContent = '🥺';
            
            questionText.style.transform = 'scale(0.8)';
            questionText.style.opacity = '0';
            
            setTimeout(() => {
                questionText.textContent = "Okay, okay! I know you're my best friend! 💖";
                questionText.style.transform = 'scale(1)';
                questionText.style.opacity = '1';
                
                const yesText = yesBtn.querySelector('.btn-text');
                yesText.textContent = "Fine, YES! We're BFFs! 🎉";
                yesBtn.style.transform = 'scale(1.4)';
                yesBtn.style.animation = 'pulse 1s infinite';
                yesBtn.style.boxShadow = '0 0 40px rgba(255, 107, 107, 0.8)';
            }, 200);
        }
        
        // Add screen shake effect
        document.body.style.animation = 'screen-shake 0.3s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    }
}

function showCelebration() {
    // Add celebration button effect
    yesBtn.style.transform = 'scale(1.2)';
    yesBtn.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%)';
    
    // Hide question screen and show celebration with enhanced transition
    questionScreen.style.transform = 'scale(0.8) rotateY(-90deg)';
    questionScreen.style.opacity = '0';
    
    setTimeout(() => {
        questionScreen.classList.remove('active');
        celebrationScreen.classList.add('active');
        
        // Add multiple confetti bursts
        createConfetti();
        setTimeout(() => createConfetti(), 500);
        setTimeout(() => createConfetti(), 1000);
        
        // Add screen flash effect
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.top = '0';
        flash.style.left = '0';
        flash.style.width = '100%';
        flash.style.height = '100%';
        flash.style.background = 'rgba(255, 255, 255, 0.8)';
        flash.style.zIndex = '9999';
        flash.style.opacity = '1';
        flash.style.transition = 'opacity 0.5s ease';
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.style.opacity = '0';
            setTimeout(() => {
                if (flash.parentNode) {
                    flash.parentNode.removeChild(flash);
                }
            }, 500);
        }, 100);
        
    }, 800);
}

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#ff7675', '#74b9ff', '#a29bfe'];
    const shapes = ['circle', 'square', 'triangle'];
    const isMobile = isMobileDevice();
    const confettiCount = isMobile ? 50 : 80; // Reduce confetti on mobile for performance
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const size = Math.random() * 8 + 6;
            
            confetti.style.position = 'absolute';
            confetti.style.width = size + 'px';
            confetti.style.height = size + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            
            if (shape === 'circle') {
                confetti.style.borderRadius = '50%';
            } else if (shape === 'triangle') {
                confetti.style.width = '0';
                confetti.style.height = '0';
                confetti.style.backgroundColor = 'transparent';
                confetti.style.borderLeft = size/2 + 'px solid transparent';
                confetti.style.borderRight = size/2 + 'px solid transparent';
                confetti.style.borderBottom = size + 'px solid ' + colors[Math.floor(Math.random() * colors.length)];
            }
            
            const rotation = Math.random() * 360;
            const duration = 2 + Math.random() * 4;
            const drift = (Math.random() - 0.5) * 100;
            
            confetti.style.animation = `confetti-fall ${duration}s linear forwards`;
            confetti.style.transform = `rotate(${rotation}deg)`;
            
            celebrationScreen.appendChild(confetti);
            
            // Add physics-like movement
            let startTime = Date.now();
            const animate = () => {
                const elapsed = (Date.now() - startTime) / 1000;
                const progress = elapsed / duration;
                
                if (progress < 1) {
                    const y = progress * (window.innerHeight + 50);
                    const newRotation = rotation + (progress * 720);
                    
                    confetti.style.transform = `translateY(${y}px) translateX(${drift * progress}px) rotate(${newRotation}deg)`;
                    requestAnimationFrame(animate);
                } else {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }
            };
            
            requestAnimationFrame(animate);
            
        }, i * 50);
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) translateY(0); }
        10% { transform: translateX(-8px) translateY(-2px); }
        20% { transform: translateX(8px) translateY(2px); }
        30% { transform: translateX(-6px) translateY(-1px); }
        40% { transform: translateX(6px) translateY(1px); }
        50% { transform: translateX(-4px) translateY(-1px); }
        60% { transform: translateX(4px) translateY(1px); }
        70% { transform: translateX(-2px) translateY(0px); }
        80% { transform: translateX(2px) translateY(0px); }
        90% { transform: translateX(-1px) translateY(0px); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1.4); box-shadow: 0 0 40px rgba(255, 107, 107, 0.8); }
        50% { transform: scale(1.5); box-shadow: 0 0 60px rgba(255, 107, 107, 1); }
        100% { transform: scale(1.4); box-shadow: 0 0 40px rgba(255, 107, 107, 0.8); }
    }
    
    @keyframes screen-shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-2px); }
        75% { transform: translateX(2px); }
    }
    
    @keyframes confetti-fall {
        0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add interactive elements and effects
if (!isMobileDevice()) {
    // Desktop mouse interactions
    document.addEventListener('mousemove', (e) => {
        if (celebrationScreen.classList.contains('active')) {
            const hearts = document.querySelectorAll('.heart');
            hearts.forEach((heart) => {
                const rect = heart.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = e.clientX - centerX;
                const deltaY = e.clientY - centerY;
                
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const maxDistance = 120;
                
                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance;
                    const moveX = (deltaX / distance) * force * 25;
                    const moveY = (deltaY / distance) * force * 25;
                    const scale = 1 + force * 0.6;
                    const rotation = force * 15;
                    
                    heart.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale}) rotate(${rotation}deg)`;
                    heart.style.filter = `drop-shadow(0 0 ${10 + force * 20}px rgba(255, 255, 255, ${0.3 + force * 0.4}))`;
                } else {
                    heart.style.transform = 'translate(0px, 0px) scale(1) rotate(0deg)';
                    heart.style.filter = 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))';
                }
            });
        }
    });
} else {
    // Mobile touch interactions for hearts
    document.addEventListener('touchmove', (e) => {
        if (celebrationScreen.classList.contains('active') && e.touches.length === 1) {
            const touch = e.touches[0];
            const hearts = document.querySelectorAll('.heart');
            hearts.forEach((heart) => {
                const rect = heart.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = touch.clientX - centerX;
                const deltaY = touch.clientY - centerY;
                
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const maxDistance = 80; // Smaller distance for mobile
                
                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance;
                    const moveX = (deltaX / distance) * force * 15;
                    const moveY = (deltaY / distance) * force * 15;
                    const scale = 1 + force * 0.4;
                    const rotation = force * 10;
                    
                    heart.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale}) rotate(${rotation}deg)`;
                    heart.style.filter = `drop-shadow(0 0 ${10 + force * 15}px rgba(255, 255, 255, ${0.3 + force * 0.3}))`;
                } else {
                    heart.style.transform = 'translate(0px, 0px) scale(1) rotate(0deg)';
                    heart.style.filter = 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))';
                }
            });
        }
    });
}

// Add click effects to hearts in celebration screen
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const hearts = document.querySelectorAll('.heart');
        const isMobile = isMobileDevice();
        
        hearts.forEach(heart => {
            if (isMobile) {
                // Mobile touch events
                heart.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    heart.style.transform = 'scale(1.2) rotate(15deg)';
                    heart.style.transition = 'all 0.2s ease';
                });
                
                heart.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    // Create mini confetti burst from heart
                    createMiniConfetti(heart);
                    
                    // Heart explosion effect
                    heart.style.transform = 'scale(1.5) rotate(360deg)';
                    heart.style.transition = 'all 0.3s ease';
                    
                    setTimeout(() => {
                        heart.style.transform = 'scale(1) rotate(0deg)';
                    }, 300);
                });
            } else {
                // Desktop click events
                heart.addEventListener('click', () => {
                    // Create mini confetti burst from heart
                    createMiniConfetti(heart);
                    
                    // Heart explosion effect
                    heart.style.transform = 'scale(1.5) rotate(360deg)';
                    heart.style.transition = 'all 0.3s ease';
                    
                    setTimeout(() => {
                        heart.style.transform = 'scale(1) rotate(0deg)';
                    }, 300);
                });
            }
        });
    }, 1000);
});

function createMiniConfetti(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.zIndex = '10000';
        particle.style.pointerEvents = 'none';
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        document.body.appendChild(particle);
        
        let startTime = Date.now();
        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            
            if (elapsed < 1) {
                const x = rect.left + rect.width / 2 + vx * elapsed;
                const y = rect.top + rect.height / 2 + vy * elapsed + 0.5 * 200 * elapsed * elapsed;
                const opacity = 1 - elapsed;
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.opacity = opacity;
                
                requestAnimationFrame(animate);
            } else {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Add sparkle effect on mouse move in question screen (desktop only)
if (!isMobileDevice()) {
    document.addEventListener('mousemove', (e) => {
        if (questionScreen.classList.contains('active') && Math.random() < 0.1) {
            createSparkle(e.clientX, e.clientY);
        }
    });
}

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = 'white';
    sparkle.style.borderRadius = '50%';
    sparkle.style.zIndex = '1000';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 1000);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);