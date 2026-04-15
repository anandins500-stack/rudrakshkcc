// DOM Elements
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const skillsGrid = document.getElementById('skillsGrid');
const achievementsGrid = document.getElementById('achievementsGrid');

// Data
const skillsData = [
    {
        icon: 'fas fa-database',
        title: 'SQL & DBMS',
        desc: 'Basic knowledge of SQL and Database Management System'
    },
    {
        icon: 'fas fa-sitemap',
        title: 'Data Structures',
        desc: 'Understanding of Data Structures concepts'
    },
    {
        icon: 'fas fa-code',
        title: 'C Programming',
        desc: 'Basic knowledge of C programming'
    },
    {
        icon: 'fas fa-file-excel',
        title: 'Microsoft Excel',
        desc: 'Making expense sheets and data records'
    },
    {
        icon: 'fas fa-brain',
        title: 'Problem Solving',
        desc: 'Logical thinking and analytical skills'
    },
    {
        icon: 'fas fa-laptop-code',
        title: 'Basic Computer Ops',
        desc: 'MS Word, PowerPoint, Internet'
    },
    {
        icon: 'fas fa-rocket',
        title: 'Quick Learner',
        desc: 'Self-motivated and fast learner'
    }
];

const achievementsData = [
    {
        icon: 'fas fa-graduation-cap',
        title: 'Academic Assignments',
        desc: 'Completed assignments related to DBMS and Data Structures'
    },
    {
        icon: 'fas fa-database',
        title: 'SQL Mastery',
        desc: 'Learned basics of SQL and database queries'
    },
    {
        icon: 'fas fa-file-excel',
        title: 'Excel Projects',
        desc: 'Created Excel sheets for expense tracking'
    },
    {
        icon: 'fas fa-clipboard-check',
        title: 'Exam Performance',
        desc: 'Regular participation in exams and practicals'
    },
    {
        icon: 'fas fa-chart-up',
        title: 'Skill Development',
        desc: 'Continuously improving technical skills'
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);

    // Populate skills and achievements
    populateSkills();
    populateAchievements();

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.95)';
            navbar.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);

    // Navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggleMobileMenu();
        });
    });

    // Smooth scrolling for anchor links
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

    // Intersection Observer for animations
    initScrollAnimations();

    // Typing effect
    initTypingEffect();

    // Counter animation
    initCounters();

    // Form submission
    contactForm.addEventListener('submit', handleContactForm);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
});

// Mobile menu toggle
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Populate skills
function populateSkills() {
    skillsData.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card fade-in';
        skillCard.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <h3>${skill.title}</h3>
            <p>${skill.desc}</p>
        `;
        skillsGrid.appendChild(skillCard);
    });
}

// Populate achievements
function populateAchievements() {
    achievementsData.forEach(achievement => {
        const achievementCard = document.createElement('div');
        achievementCard.className = 'achievement-card fade-in';
        achievementCard.innerHTML = `
            <i class="${achievement.icon}"></i>
            <h3>${achievement.title}</h3>
            <p>${achievement.desc}</p>
        `;
        achievementsGrid.appendChild(achievementCard);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Typing effect
function initTypingEffect() {
    const roles = ['IT Enthusiast', 'Web Developer', 'SQL Expert', 'Future Coder'];
    let roleIndex = 0;
    let charIndex = 0;
    const dynamicRole = document.querySelector('.dynamic-role');

    function typeRole() {
        if (charIndex <= roles[roleIndex].length) {
            dynamicRole.textContent = roles[roleIndex].slice(0, charIndex);
            charIndex++;
            setTimeout(typeRole, 100);
        } else {
            setTimeout(() => {
                if (charIndex > 0) {
                    charIndex--;
                    dynamicRole.textContent = roles[roleIndex].slice(0, charIndex);
                    setTimeout(typeRole, 50);
                } else {
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeRole, 500);
                }
            }, 2000);
        }
    }

    typeRole();
}

// Counter animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => animateCounter(counter));
                observer.unobserve(entry.target);
            }
        });
    });

    document.querySelector('.stats-grid')?.addEventListener('mouseenter', () => {
        counters.forEach(counter => animateCounter(counter));
    });
}

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const increment = target / 50;
    let current = 0;

    const updateCounter = () => {
        if (current < target) {
            current += increment;
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };

    updateCounter();
}

// Contact form handler
function handleContactForm(e) {
    e.preventDefault();
    
    // Add loading state
    const submitBtn = contactForm.querySelector('button');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Simulate form submission (AJAX to PHP)
    const formData = new FormData(contactForm);
    
    fetch('contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert('Message sent successfully! 🎉', 'success');
            contactForm.reset();
        } else {
            showAlert('Oops! Something went wrong. Try again.', 'error');
        }
    })
    .catch(() => {
        showAlert('Network error. Please try again.', 'error');
    })
    .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

// Alert system
function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.4s ease;
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
    `;

    if (type === 'success') {
        alert.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
    } else {
        alert.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)';
    }

    alert.textContent = message;
    document.body.appendChild(alert);

    // Animate in
    setTimeout(() => {
        alert.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove
    setTimeout(() => {
        alert.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(alert);
        }, 400);
    }, 4000);
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-theme')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.querySelector('i').className = 'fas fa-sun';
}

// Particle effect on hero (Optional enhancement)
function createParticles() {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255,255,255,0.5);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${20 + Math.random() * 10}s infinite linear;
            animation-delay: ${Math.random() * 10}s;
        `;
        hero.appendChild(particle);
    }
}

// Initialize particles after load
window.addEventListener('load', createParticles);