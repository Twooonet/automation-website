// ===== PARTICLE NETWORK ANIMATION =====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

const COLORS = ['#8B2FF8', '#1A6EFF', '#FF2D1A'];

function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

const particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2 + 1,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
}));

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
                ctx.beginPath();
                ctx.strokeStyle = particles[i].color;
                ctx.globalAlpha = (1 - dist / 130) * 0.25;
                ctx.lineWidth = 0.8;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    // Draw dots
    particles.forEach(p => {
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
}
drawParticles();

// ===== TYPEWRITER EFFECT =====
const words = [
    'Make.com Workflows',
    'PDF Invoice Parsing',
    'Inbox Automation',
    'AI-Powered Apps',
    'Zapier Integrations',
    'Apps Script Tools',
    'CRM Automation',
    'System Integration'
];

const typeEl = document.getElementById('typewriter');
let wordIndex = 0, charIndex = 0, deleting = false;

function type() {
    const word = words[wordIndex];
    typeEl.textContent = deleting
        ? word.substring(0, charIndex--)
        : word.substring(0, charIndex++);

    let delay = deleting ? 60 : 110;

    if (!deleting && charIndex === word.length + 1) {
        delay = 1800;
        deleting = true;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
    }
    setTimeout(type, delay);
}
type();

// ===== STATS COUNTER ANIMATION =====
const statNums = document.querySelectorAll('.stat-num');

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = +el.dataset.target;
            const duration = 1800;
            const step = target / (duration / 16);
            let current = 0;
            const timer = setInterval(() => {
                current = Math.min(current + step, target);
                el.textContent = Math.floor(current);
                if (current >= target) clearInterval(timer);
            }, 16);
            statsObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNums.forEach(el => statsObserver.observe(el));

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.style.background = 'rgba(7, 7, 15, 0.98)';
        navbar.style.boxShadow = '0 2px 24px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'rgba(7, 7, 15, 0.88)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.style.color = '');
            const active = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
            if (active) active.style.color = '#1A6EFF';
        }
    });
}, { threshold: 0.5 });

sections.forEach(section => observer.observe(section));

// ===== SKILL BAR ANIMATION ON SCROLL =====
const skillBars = document.querySelectorAll('.skill-level');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalWidth = target.getAttribute('style').match(/width:\s*([\d]+%)/)?.[1];
            if (finalWidth) {
                target.style.width = '0%';
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    target.style.width = finalWidth;
                }));
            }
            skillObserver.unobserve(target);
        }
    });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ===== CARD FADE-IN ON SCROLL =====
const fadeElements = document.querySelectorAll('.service-card, .expertise-item, .use-case, .tool-badge');

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 60 * (Array.from(fadeElements).indexOf(entry.target) % 4));
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ===== SCHEDULE CALL BUTTON =====
document.getElementById('schedule-call').addEventListener('click', (e) => {
    e.preventDefault();
    window.open('https://calendar.app.google/EBnQkdBV1XrSdmpM8', '_blank');
});
