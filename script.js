// DaisyUI Modern Navigation & Smooth Scrolling
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmoothScrolling();
    initDaisyUIComponents();
    initAnniversaryCelebration();
    setupEmojiClick();
    setupSpecialEmojiEffects();
    
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            disable: 'mobile' // Disable on mobile for better performance
        });
    }
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Add active class to current section
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Update on scroll
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.modern-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                }
            }
        });
    });
}

// DaisyUI Components Initialization
function initDaisyUIComponents() {
    // DaisyUI dropdown auto-close functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('[tabindex="0"]');
        const content = dropdown.querySelector('.dropdown-content');
        
        if (trigger && content) {
            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!dropdown.contains(e.target)) {
                    trigger.blur();
                }
            });
            
            // Close dropdown when clicking on a link
            const links = content.querySelectorAll('a');
            links.forEach(link => {
                link.addEventListener('click', function() {
                    trigger.blur();
                });
            });
        }
    });
    
    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Anniversary Celebration Effects - 15 November 2025
function initAnniversaryCelebration() {
    // Tampilkan konfetti otomatis saat halaman dimuat
    setTimeout(() => {
        createConfetti();
    }, 1000);
    
    // Konfetti berkala untuk efek meriah
    setInterval(() => {
        createConfetti();
    }, 15000); // Setiap 15 detik
    
    // Tambahkan efek kembang api
    setTimeout(() => {
        createFireworks();
    }, 2000);
}

// Fireworks effect untuk anniversary
function createFireworks() {
    const colors = ['#ff6b9d', '#4ecdc4', '#ffd700', '#ff9a9e', '#fecfef', '#764ba2'];
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * 80 + 10 + '%';
            firework.style.top = Math.random() * 60 + 20 + '%';
            firework.style.width = '4px';
            firework.style.height = '4px';
            firework.style.borderRadius = '50%';
            firework.style.zIndex = '1000';
            firework.style.pointerEvents = 'none';
            
            document.body.appendChild(firework);
            
            // Buat ledakan
            for (let j = 0; j < 12; j++) {
                const spark = document.createElement('div');
                spark.style.position = 'absolute';
                spark.style.width = '3px';
                spark.style.height = '3px';
                spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                spark.style.borderRadius = '50%';
                
                const angle = (j * 30) * Math.PI / 180;
                const distance = 50 + Math.random() * 50;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                spark.style.animation = `firework-spark 1.5s ease-out forwards`;
                spark.style.setProperty('--x', x + 'px');
                spark.style.setProperty('--y', y + 'px');
                
                firework.appendChild(spark);
            }
            
            // Hapus firework setelah animasi
            setTimeout(() => {
                if (firework.parentNode) {
                    firework.parentNode.removeChild(firework);
                }
            }, 2000);
        }, i * 1000);
    }
}

// Animasi entrance untuk elemen-elemen
function animateOnScroll() {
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
    
    // Observasi semua section
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Gallery interactivity
function setupGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Tambahkan efek klik
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 150);
            
            // Di sini bisa ditambahkan modal untuk menampilkan gambar full size
            console.log('Gallery item clicked - siap untuk modal gambar');
        });
        
        // Hover effect tambahan
        item.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
}

// Membuat efek sparkle
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.position = 'absolute';
        sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
        sparkle.style.zIndex = '1000';
        
        document.body.appendChild(sparkle);
        
        // Hapus sparkle setelah animasi selesai
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

// Konfetti effect untuk anniversary
function createConfetti() {
    const colors = ['#ff6b9d', '#4ecdc4', '#ffd700', '#ff9a9e', '#fecfef'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Hapus konfetti setelah animasi
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

// CSS untuk animasi konfetti
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .celebration-message {
        text-align: center;
        background: rgba(255,255,255,0.95);
        padding: 2rem;
        margin: 2rem auto;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        max-width: 600px;
        animation: celebrationBounce 0.6s ease;
    }
    
    .celebration-message h2 {
        color: #ff6b9d;
        font-family: 'Dancing Script', cursive;
        font-size: 2.5rem;
        margin-bottom: 1rem;
    }
    
    .celebration-message p {
        color: #666;
        font-size: 1.2rem;
    }
    
    @keyframes celebrationBounce {
        0% {
            transform: scale(0) rotate(180deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.1) rotate(360deg);
            opacity: 1;
        }
        100% {
            transform: scale(1) rotate(360deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Floating hearts yang responsif terhadap mouse
function setupInteractiveHearts() {
    const hearts = document.querySelectorAll('.heart');
    
    document.addEventListener('mousemove', (e) => {
        hearts.forEach((heart, index) => {
            const speed = (index + 1) * 0.02;
            const x = (e.clientX * speed) % window.innerWidth;
            const delay = index * 0.1;
            
            setTimeout(() => {
                heart.style.left = x + 'px';
            }, delay * 1000);
        });
    });
}

// Smooth scrolling untuk navigasi
function setupSmoothScrolling() {
    // Jika ada link navigasi internal di masa depan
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
}

// Music control (opsional - bisa ditambahkan background music)
function setupMusicControl() {
    // Placeholder untuk kontrol musik romantis
    // Bisa ditambahkan kemudian jika diinginkan
    console.log('Music control ready to be implemented');
}

// Enhanced Parallax effect untuk dudu-bubu gif - Fixed version
function setupParallax() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        // Hero section parallax - lebih halus
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translate3d(0, ${scrolled * 0.3}px, 0)`;
        }
        
        // Parallax section dengan multiple layers - diperbaiki
        const parallaxSection = document.querySelector('.parallax-section');
        if (parallaxSection) {
            const rect = parallaxSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                const parallaxLayers = document.querySelectorAll('.parallax-layer');
                const sectionTop = parallaxSection.getBoundingClientRect().top + window.pageYOffset;
                const relativePos = scrolled - sectionTop + window.innerHeight;
                
                parallaxLayers.forEach((layer, index) => {
                    const speed = parseFloat(layer.dataset.speed) || 0.5;
                    const yPos = relativePos * (speed - 1);
                    
                    // Rotasi yang lebih halus
                    const rotation = relativePos * 0.05;
                    const scale = 1 + (Math.sin(relativePos * 0.002) * 0.05);
                    
                    // Gunakan transform3d untuk hardware acceleration
                    layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
                    
                    // Aplikasikan animasi individual pada gif
                    const gif = layer.querySelector('.parallax-gif');
                    if (gif) {
                        gif.style.transform = `translate3d(0, 0, 0) rotate(${rotation}deg) scale(${scale})`;
                    }
                });
            }
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Mouse movement parallax effect - diperbaiki
    let mouseX = 0;
    let mouseY = 0;
    let mouseTicking = false;
    
    function updateMouseParallax() {
        const parallaxGifs = document.querySelectorAll('.parallax-gif');
        
        parallaxGifs.forEach((gif, index) => {
            const speed = (index + 1) * 5; // Kurangi intensitas
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            // Gabungkan dengan transform yang sudah ada
            const currentTransform = gif.style.transform || '';
            const baseTransform = currentTransform.replace(/translate\([^)]*\)/g, '');
            gif.style.transform = `translate(${x}px, ${y}px) ${baseTransform}`;
        });
        
        mouseTicking = false;
    }
    
    function requestMouseTick() {
        if (!mouseTicking) {
            requestAnimationFrame(updateMouseParallax);
            mouseTicking = true;
        }
    }
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        requestMouseTick();
    }, { passive: true });
}

// Dynamic greeting berdasarkan waktu
function setupDynamicGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let greeting = '';
    
    if (hour < 12) {
        greeting = 'Selamat Pagi';
    } else if (hour < 17) {
        greeting = 'Selamat Siang';
    } else if (hour < 21) {
        greeting = 'Selamat Sore';
    } else {
        greeting = 'Selamat Malam';
    }
    
    // Bisa ditambahkan ke subtitle atau elemen lain
    console.log(`${greeting}, Bubu & Dudu! 💕`);
}

// Loading animation
function setupLoadingAnimation() {
    window.addEventListener('load', () => {
        // Fade in effect untuk seluruh halaman
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
        
        // Typewriter effect untuk title (opsional)
        typewriterEffect();
    });
}

// Typewriter effect untuk judul
function typewriterEffect() {
    const title = document.querySelector('.main-title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid #ff6b9d';
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                title.style.borderRight = 'none';
            }
        }, 100);
    }
}

// Emoji Flying Effect - Telegram Style
function setupEmojiClick() {
    console.log('🎯 Setting up emoji click listeners...');
    
    // Buat click listener untuk semua emoji
    document.addEventListener('click', function(e) {
        const target = e.target;
        const text = target.textContent || target.innerText;
        
        console.log('Click detected on:', target, 'Text:', text);
        
        // Cek apakah yang diklik adalah emoji murni (hanya 1-3 karakter dan adalah emoji)
        const emojiRegex = /^[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]{1,3}$/u;
        
        // Cek apakah element adalah tombol modal atau UI element yang tidak boleh jadi emoji
        const isModalButton = target.closest('.modal') || 
                              target.classList.contains('btn') ||
                              target.classList.contains('modal-close-btn') ||
                              target.closest('.btn') ||
                              target.closest('.modal-close-btn') ||
                              target.closest('form') ||
                              target.closest('button');
        
        // Skip jika ini adalah modal button atau UI element
        if (isModalButton) {
            return;
        }
        
        // Atau cek apakah element memiliki class khusus untuk emoji
        const isEmojiElement = target.classList.contains('celebration-emoji') || 
                              target.classList.contains('heart-mini') || 
                              target.classList.contains('floating-element') || 
                              target.classList.contains('signature-emoji') ||
                              target.classList.contains('emoji-hint') ||
                              target.classList.contains('clickable-emoji') ||
                              (target.parentElement && target.parentElement.classList.contains('celebration-hearts'));
        
        // Hanya trigger jika teks sangat pendek dan hanya emoji, atau element khusus emoji
        if ((text.length <= 3 && emojiRegex.test(text)) || isEmojiElement) {
            console.log('✅ Emoji click detected! Text:', text, 'isEmojiElement:', isEmojiElement);
            
            // Ambil emoji pertama dari teks
            const emojiMatch = text.match(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]/u);
            if (emojiMatch) {
                console.log('🚀 Creating flying emoji:', emojiMatch[0]);
                createFlyingEmoji(emojiMatch[0], e.clientX, e.clientY);
                e.preventDefault(); // Prevent default untuk element khusus
                e.stopPropagation();
            }
        }
    });
}

function createFlyingEmoji(emoji, startX, startY) {
    const flyingContainer = document.createElement('div');
    flyingContainer.className = 'flying-emoji-container';
    document.body.appendChild(flyingContainer);
    
    // Buat beberapa emoji yang terbang dengan arah random
    const emojiCount = Math.random() * 6 + 4; // 4-10 emoji
    
    for (let i = 0; i < emojiCount; i++) {
        const flyingEmoji = document.createElement('div');
        flyingEmoji.className = 'flying-emoji';
        flyingEmoji.textContent = emoji;
        
        // Set posisi awal
        flyingEmoji.style.left = startX + 'px';
        flyingEmoji.style.top = startY + 'px';
        
        // Random direction dan properties
        const angle = (Math.random() * 2 * Math.PI);
        const distance = Math.random() * 200 + 100;
        const duration = Math.random() * 1000 + 1500;
        const delay = Math.random() * 200;
        
        const endX = startX + Math.cos(angle) * distance;
        const endY = startY + Math.sin(angle) * distance - 100; // Bias ke atas
        
        // Set CSS custom properties untuk animasi
        flyingEmoji.style.setProperty('--end-x', endX + 'px');
        flyingEmoji.style.setProperty('--end-y', endY + 'px');
        flyingEmoji.style.setProperty('--duration', duration + 'ms');
        flyingEmoji.style.setProperty('--delay', delay + 'ms');
        
        flyingContainer.appendChild(flyingEmoji);
        
        // Set animation dengan delay
        flyingEmoji.style.animationDelay = delay + 'ms';
        
        // Hapus emoji setelah animasi selesai
        setTimeout(() => {
            if (flyingEmoji.parentNode) {
                flyingEmoji.parentNode.removeChild(flyingEmoji);
            }
        }, duration + delay + 500);
    }
    
    // Hapus container setelah semua animasi selesai
    setTimeout(() => {
        if (flyingContainer.parentNode) {
            flyingContainer.parentNode.removeChild(flyingContainer);
        }
    }, 3000);
    
    // Tambahkan efek suara klik (opsional)
    playEmojiClickSound();
    
    // Visual feedback - create a small pulse at click point
    createClickPulse(startX, startY);
}

function createClickPulse(x, y) {
    const pulse = document.createElement('div');
    pulse.style.cssText = `
        position: fixed;
        left: ${x - 15}px;
        top: ${y - 15}px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(244, 114, 182, 0.8), rgba(168, 85, 247, 0.4), transparent);
        pointer-events: none;
        z-index: 10000;
        animation: pulse-click-effect 0.6s ease-out forwards;
        transform: scale(0);
    `;
    
    document.body.appendChild(pulse);
    
    setTimeout(() => {
        if (pulse.parentNode) {
            pulse.parentNode.removeChild(pulse);
        }
    }, 600);
}

function playEmojiClickSound() {
    // Buat efek suara sederhana menggunakan Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Fallback jika Web Audio API tidak didukung
        console.log('Audio context not supported');
    }
}

// Enhanced Emoji Interactions
function setupSpecialEmojiEffects() {
    // Efek khusus untuk emoji tertentu
    const specialEmojis = {
        '💕': () => createHeartExplosion(),
        '🎉': () => createConfettiExplosion(),
        '✨': () => createSparkleEffect(),
        '🌟': () => createStarEffect(),
        '💖': () => createLoveParticles(),
        '🎊': () => createPartyEffect()
    };
    
    document.addEventListener('click', function(e) {
        const target = e.target;
        const text = target.textContent || target.innerText;
        
        // Cek apakah element adalah tombol modal atau UI element yang tidak boleh jadi emoji
        const isModalButton = target.closest('.modal') || 
                              target.classList.contains('btn') ||
                              target.classList.contains('modal-close-btn') ||
                              target.closest('.btn') ||
                              target.closest('.modal-close-btn') ||
                              target.closest('form') ||
                              target.closest('button');
        
        // Skip jika ini adalah modal button atau UI element
        if (isModalButton) {
            return;
        }
        
        // Hanya untuk emoji murni atau element dengan class emoji
        const emojiRegex = /^[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]{1,3}$/u;
        const isEmojiElement = target.classList.contains('celebration-emoji') || 
                              target.classList.contains('heart-mini') || 
                              target.classList.contains('floating-element') || 
                              target.classList.contains('signature-emoji') ||
                              target.classList.contains('emoji-hint') ||
                              target.classList.contains('clickable-emoji') ||
                              (target.parentElement && target.parentElement.classList.contains('celebration-hearts'));
        
        if ((text.length <= 3 && emojiRegex.test(text)) || isEmojiElement) {
            // Ambil emoji pertama dari teks
            const emojiMatch = text.match(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}]/u);
            if (emojiMatch && specialEmojis[emojiMatch[0]]) {
                specialEmojis[emojiMatch[0]]();
            }
        }
    });
}

function createHeartExplosion() {
    const hearts = ['💕', '💖', '💗', '💘', '💝', '💞'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'explosion-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = Math.random() * window.innerHeight + 'px';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 2000);
        }, i * 100);
    }
}

function createConfettiExplosion() {
    const colors = ['#ff6b9d', '#4ecdc4', '#ffd700', '#ff9a9e', '#fecfef'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'explosion-confetti';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3000);
    }
}

function createSparkleEffect() {
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'explosion-sparkle';
        sparkle.textContent = '✨';
        
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

function createStarEffect() {
    const stars = ['🌟', '⭐', '✨', '💫'];
    
    for (let i = 0; i < 12; i++) {
        const star = document.createElement('div');
        star.className = 'explosion-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        
        star.style.left = Math.random() * window.innerWidth + 'px';
        star.style.top = Math.random() * window.innerHeight + 'px';
        
        document.body.appendChild(star);
        
        setTimeout(() => {
            if (star.parentNode) {
                star.parentNode.removeChild(star);
            }
        }, 2500);
    }
}

function createLoveParticles() {
    const loveEmojis = ['💖', '💝', '💗', '💘', '💞'];
    
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'love-particle';
        particle.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 4000);
    }
}

function createPartyEffect() {
    // Kombinasi confetti dan emoji party
    createConfettiExplosion();
    
    const partyEmojis = ['🎊', '🎉', '🥳', '🎈', '🎂'];
    
    for (let i = 0; i < 10; i++) {
        const party = document.createElement('div');
        party.className = 'party-emoji';
        party.textContent = partyEmojis[Math.floor(Math.random() * partyEmojis.length)];
        
        party.style.left = Math.random() * window.innerWidth + 'px';
        party.style.top = Math.random() * window.innerHeight + 'px';
        
        document.body.appendChild(party);
        
        setTimeout(() => {
            if (party.parentNode) {
                party.parentNode.removeChild(party);
            }
        }, 3000);
    }
}

// Initialize semua fungsi saat DOM ready
document.addEventListener('DOMContentLoaded', function() {
    initAnniversaryCelebration();
    animateOnScroll();
    setupGallery();
    setupInteractiveHearts();
    setupSmoothScrolling();
    setupMusicControl();
    setupParallax();
    setupDynamicGreeting();
    setupLoadingAnimation();
    setupEmojiClick(); // Tambahkan emoji click effect
    setupSpecialEmojiEffects(); // Tambahkan efek khusus emoji
    
    console.log('🎉 Happy 2nd Anniversary Bubu Dudu! Website Loaded Successfully! 💕');
});

// Easter egg - konami code untuk surprise
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg surprise!
        createConfetti();
        alert('💕 Easter Egg! Extra love untuk Bubu & Dudu! 💕');
        konamiCode = [];
    }
});
