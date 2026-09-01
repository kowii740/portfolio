// ====== MENU MOBILE (HAMBURGER) ======

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Toggle du menu à la clique sur le hamburger
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Ferme le menu quand on clique sur un lien
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ====== ANIMATIONS AU SCROLL ======
// Ajoute des animations sur les éléments quand ils deviennent visibles au scroll

// Observer pour détecter quand les éléments entrent dans la vue
const observerOptions = {
    threshold: 0.1,  // Déclenche quand 10% de l'élément est visible
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Ajoute la classe 'animate' quand l'élément devient visible
            entry.target.classList.add('animate');
            // Optionnel: arrête d'observer après l'animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe tous les éléments avec la classe 'scroll-animation'
document.querySelectorAll('.project-card, .skill-category, .contact-item').forEach(element => {
    element.classList.add('scroll-animation');
    observer.observe(element);
});

// ====== NAVBAR - EFFET AU SCROLL ======
// Change l'apparence de la navbar en scrollant

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.9)';
        navbar.style.boxShadow = '0 2px 8px rgba(139, 95, 191, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.7)';
        navbar.style.boxShadow = 'none';
    }
});

// ====== FORMULAIRE DE CONTACT ======
// Gère la soumission du formulaire de contact

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Récupère les données du formulaire
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation simple
    if (!name || !email || !subject || !message) {
        showMessage('Veuillez remplir tous les champs', 'error');
        return;
    }
    
    // Validation email (regex simple)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Veuillez entrer une adresse email valide', 'error');
        return;
    }
    
    // Ici, normalement, on enverrait les données à un serveur
    // Pour le moment, on simule juste un succès
    
    // Affiche un message de succès
    showMessage('Message envoyé avec succès ! Je vous répondrai bientôt.', 'success');
    
    // Réinitialise le formulaire
    contactForm.reset();
    
    // Garde le message visible pendant 5 secondes puis le cache
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});

/**
 * Affiche un message de succès ou d'erreur
 * @param {string} message - Le message à afficher
 * @param {string} type - 'success' ou 'error'
 */
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// ====== SMOOTH SCROLL PERSONNALISÉ ======
// Pour une expérience de scroll plus fluide

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Vérifie que le href commence par # et pointe vers un élément
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                // Scroll smooth jusqu'à l'élément avec un petit offset pour la navbar fixe
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ====== ACTIVE NAV LINK ======
// Surligne le lien de navigation actuel selon la section visible

window.addEventListener('scroll', () => {
    let current = '';
    
    // Récupère toutes les sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Si le scroll est dans cette section
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    // Retire la classe active de tous les liens
    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.color = 'var(--color-text-secondary)';
    });
    
    // Ajoute la classe active au lien correspondant
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = 'var(--color-primary-light)';
        }
    });
});

// ====== INERTIE AU DÉFILEMENT ======
// Ajoute des micros-animations pour une meilleure expérience utilisateur

// Cette partie améliore l'expérience utilisateur avec des micros-animations

// ====== UTILITAIRES ======

/**
 * Détecte si un élément est visible dans la viewport
 * @param {Element} element - L'élément à vérifier
 * @returns {boolean}
 */
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

/**
 * Formate une date au format français
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

// ====== ÉVÉNEMENT PAGE CHARGÉE ======
// Déclenche des animations au chargement de la page

document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ Portfolio chargé avec succès');
    
    // Optionnel: Anime le titre hero au chargement
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'fadeInUp 0.8s ease-out';
    }
});

// ====== GESTION DES ERREURS ======
// Affiche les erreurs de console de manière propre

window.addEventListener('error', (e) => {
    console.error('Erreur:', e.message);
});

// Affiche un message de bienvenue en console
console.log(
    '%cBienvenue sur mon Portfolio !', 
    'font-size: 20px; color: #8b5fbf; font-weight: bold;'
);
console.log(
    '%cCode développé en HTML, CSS et JavaScript vanilla', 
    'font-size: 14px; color: #a975db;'
);
