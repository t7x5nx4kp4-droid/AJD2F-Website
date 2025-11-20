// Navigation mobile
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
        
        // Fermer le menu mobile après clic
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// Gestion des formulaires
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Fonctionnalité de connexion à implémenter avec un backend');
});

document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('confirmationModal').style.display = 'flex';
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous répondrons dès que possible.');
    this.reset();
});

// Gestion de la modal
document.querySelector('.close-modal').addEventListener('click', function() {
    document.getElementById('confirmationModal').style.display = 'none';
});

document.getElementById('closeModalBtn').addEventListener('click', function() {
    document.getElementById('confirmationModal').style.display = 'none';
});

// Fermer la modal en cliquant à l'extérieur
window.addEventListener('click', function(e) {
    const modal = document.getElementById('confirmationModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Changement de couleur de la navbar au scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
        nav.style.backgroundColor = 'white';
    }
});
