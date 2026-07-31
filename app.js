/**
 * World Girlfriend Day - Interactive Client Script
 * Contains: Custom Cursor, CSS Particles Generator, Elapsed Time Counter,
 * Autoplay-compliant Audio Controls, and Scroll Reveals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Web App Components
    initCustomCursor();
    initFloatingParticles();
    initCountdownTimer();
    initAudioController();
    initScrollObserver();
});

/* ==========================================================================
   1. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;     // Target coordinates
    let ringX = 0, ringY = 0;       // Smooth lagged coordinates
    let isMoving = false;
    let isTouch = false;

    // Helper to hide and disable custom cursor on touch interaction
    function disableCustomCursor() {
        isTouch = true;
        dot.style.display = 'none';
        ring.style.display = 'none';
        document.body.classList.remove('cursor-hovered', 'cursor-clicked');
    }

    // Touch check: if touchscreen is primary, disable cursor
    if (window.matchMedia('(pointer: coarse)').matches) {
        disableCustomCursor();
    }

    // Hybrid/mobile event failover: disable cursor on first touchstart
    window.addEventListener('touchstart', disableCustomCursor, { once: true });

    // Detect mouse moves
    document.addEventListener('mousemove', (e) => {
        if (isTouch) return;
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor elements once moved
        if (!isMoving) {
            dot.style.opacity = '1';
            ring.style.opacity = '1';
            isMoving = true;
        }

        // Direct position for the inner dot
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });

    // Linear Interpolation (lerp) for smooth ring lag
    function animateCursorRing() {
        if (isTouch) return;
        // Calculate 15% distance step for lagging effect
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursorRing);
    }
    animateCursorRing();

    // Hide cursor when leaving the screen
    document.addEventListener('mouseleave', () => {
        if (isTouch) return;
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        isMoving = false;
    });

    // Active click interaction animations
    document.addEventListener('mousedown', () => {
        if (!isTouch) {
            document.body.classList.add('cursor-clicked');
        }
    });

    document.addEventListener('mouseup', () => {
        if (!isTouch) {
            document.body.classList.remove('cursor-clicked');
        }
    });

    // Hover states for interactive items
    const interactiveSelectors = 'a, button, .reason-card, .polaroid-card, .letter-paper, #love-timer';
    document.body.addEventListener('mouseover', (e) => {
        if (isTouch) return;
        if (e.target.closest(interactiveSelectors)) {
            document.body.classList.add('cursor-hovered');
        }
    });

    document.body.addEventListener('mouseout', (e) => {
        if (isTouch) return;
        if (e.target.closest(interactiveSelectors)) {
            document.body.classList.remove('cursor-hovered');
        }
    });
}

/* ==========================================================================
   2. FLOATING BACKGROUND PARTICLES (PETALS)
   ========================================================================== */
function initFloatingParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const petalCount = 20;
    const colors = [
        'rgba(212, 175, 122, 0.45)', // Gold
        'rgba(243, 217, 217, 0.5)',  // Blush
        'rgba(212, 175, 122, 0.25)', // Faded Gold
        'rgba(243, 217, 217, 0.3)'   // Faded Blush
    ];

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        // Randomized dimensions
        const size = Math.random() * 15 + 8; // 8px to 23px
        petal.style.width = `${size}px`;
        petal.style.height = `${size * (Math.random() * 0.4 + 0.8)}px`; // Slightly organic proportions

        // Randomized positions and animation delays
        petal.style.left = `${Math.random() * 100}%`;
        
        // Negative delays ensure particles are pre-distributed instantly upon loading
        const delay = Math.random() * -30;
        const duration = Math.random() * 20 + 15; // 15s to 35s
        
        petal.style.animationDelay = `${delay}s`;
        petal.style.animationDuration = `${duration}s`;

        // Alternate drifting patterns (Left drift vs Right drift)
        const animationName = Math.random() > 0.5 ? 'floatUpLeft' : 'floatUpRight';
        petal.style.animationName = animationName;
        petal.style.animationIterationCount = 'infinite';
        petal.style.animationTimingFunction = 'linear';

        // Styling visuals
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random slight rotation offsets
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;

        container.appendChild(petal);
    }
}

/* ==========================================================================
   3. ELAPSED TIME COUNTER (MILESTONE TIMER)
   ========================================================================== */
function initCountdownTimer() {
    const timerElement = document.getElementById('love-timer');
    if (!timerElement) return;

    const startDateStr = timerElement.getAttribute('data-start-date');
    if (!startDateStr) return;

    const startDate = new Date(startDateStr);

    function updateCounter() {
        const now = new Date();
        const difference = now.getTime() - startDate.getTime();

        // Check if milestone date is in the future
        if (difference < 0) {
            document.getElementById('days').innerText = '00';
            document.getElementById('hours').innerText = '00';
            document.getElementById('minutes').innerText = '00';
            document.getElementById('seconds').innerText = '00';
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Format leading zeros
        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    // Call immediately and then update every second
    updateCounter();
    setInterval(updateCounter, 1000);
}

/* ==========================================================================
   4. AUDIO CONTROLLER & AUTOPLAY POLICY WRAPPER
   ========================================================================== */
function initAudioController() {
    const audio = document.getElementById('bg-music');
    const button = document.getElementById('audio-toggle-btn');
    const toast = document.getElementById('music-toast');

    if (!audio || !button) return;

    // Start audio unmuted so it plays sound once interacted
    audio.muted = false; 

    let interactionInitiated = false;

    // Show music hint toast after a brief entry delay
    setTimeout(() => {
        if (!interactionInitiated && audio.paused) {
            toast.classList.add('toast-visible');
        }
    }, 2500);

    // Unmute/play function triggered on first page interaction
    function startMusicOnInteraction() {
        if (interactionInitiated) return;
        interactionInitiated = true;

        // Try to play audio, catching any loading/missing errors silently
        audio.play().catch((err) => {
            console.log("Audio playback failed (usually missing placeholder music.mp3):", err);
        });

        // IMMEDIATELY transition visual UI since interaction is registered
        button.classList.add('playing-state');
        toast.classList.remove('toast-visible');
        removeInteractionListeners();
    }

    function removeInteractionListeners() {
        document.removeEventListener('click', startMusicOnInteraction);
        document.removeEventListener('scroll', startMusicOnInteraction);
        document.removeEventListener('touchstart', startMusicOnInteraction);
    }

    // Setup global interaction hooks to trigger background music
    document.addEventListener('click', startMusicOnInteraction);
    document.addEventListener('scroll', startMusicOnInteraction);
    document.addEventListener('touchstart', startMusicOnInteraction);

    // Support direct tap/click on the toast itself, just in case pointer-events is blocked
    if (toast) {
        toast.addEventListener('click', (e) => {
            e.stopPropagation();
            startMusicOnInteraction();
        });
        toast.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            startMusicOnInteraction();
        });
    }

    // Explicit manual button toggle
    button.addEventListener('click', (e) => {
        // Prevent click from bubbling up to general document listeners
        e.stopPropagation(); 
        
        interactionInitiated = true;
        toast.classList.remove('toast-visible');
        removeInteractionListeners();

        if (audio.paused) {
            audio.play().catch((err) => {
                console.log("Audio play failed on toggle:", err);
            });
            button.classList.add('playing-state');
        } else {
            audio.pause();
            button.classList.remove('playing-state');
        }
    });

    // Also support touchstart on the button for instant mobile toggle response
    button.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        
        interactionInitiated = true;
        toast.classList.remove('toast-visible');
        removeInteractionListeners();

        if (audio.paused) {
            audio.play().catch((err) => {
                console.log("Audio play failed on touchstart:", err);
            });
            button.classList.add('playing-state');
        } else {
            audio.pause();
            button.classList.remove('playing-state');
        }
    });
}


/* ==========================================================================
   5. SCROLL-TRIGGERED REVEALS (INTERSECTIONOBSERVER)
   ========================================================================== */
function initScrollObserver() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // Trigger hero element animation on page-load immediately
    const heroElements = document.querySelectorAll('#hero .scroll-reveal');
    setTimeout(() => {
        heroElements.forEach((el, index) => {
            el.classList.add(`reveal-delay-${index + 1}`);
            el.classList.add('reveal-visible');
        });
    }, 150);

    // Setup IntersectionObserver for sections lower on the page
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px 0px -60px 0px', // Trigger slightly before fully visible
        threshold: 0.1 // 10% of target element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If it's a hero element, it's already handled, skip
                if (entry.target.closest('#hero')) {
                    observer.unobserve(entry.target);
                    return;
                }

                entry.target.classList.add('reveal-visible');
                
                // Add staggered delays dynamically to child cards if inside grid/gallery
                if (entry.target.classList.contains('reasons-grid') || entry.target.classList.contains('polaroid-gallery')) {
                    const children = entry.target.querySelectorAll('.scroll-reveal');
                    children.forEach((child, index) => {
                        child.style.transitionDelay = `${index * 0.1}s`;
                        child.classList.add('reveal-visible');
                    });
                }

                // Stop tracking once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });
}
