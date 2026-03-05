// Gestion de la page d'accueil

class HomePage {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeComponents();
        this.setupAnimations();
        this.setupNewsletter();
    }
    
    setupEventListeners() {
        // Scroll vers le contenu
        document.querySelector('.hero-scroll')?.addEventListener('click', () => {
            document.querySelector('.features-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        
        // Navigation du slider spécialités
        this.setupSpecialtiesSlider();
        
        // Navigation du slider témoignages
        this.setupTestimonialsSlider();
        
        // Animation au scroll
        this.setupScrollAnimations();
    }
    
    initializeComponents() {
        // Initialiser les compteurs animés
        this.setupCounterAnimations();
        
        // Initialiser le système de newsletter
        this.setupNewsletter();
    }
    
    setupSpecialtiesSlider() {
        const slider = document.getElementById('specialtiesSlider');
        const dots = document.querySelectorAll('.slider-dots .dot');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        
        if (!slider || !dots.length) return;
        
        let currentSlide = 0;
        const totalSlides = dots.length;
        
        // Mettre à jour le slider
        const updateSlider = () => {
            // Déplacer le slider
            const translateX = -currentSlide * 100;
            slider.style.transform = `translateX(${translateX}%)`;
            
            // Mettre à jour les dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        };
        
        // Événements pour les dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
            });
        });
        
        // Événements pour les boutons
        prevBtn?.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        });
        
        nextBtn?.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        });
        
        // Auto-slide toutes les 5 secondes
        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }, 5000);
    }
    
    setupTestimonialsSlider() {
        const slider = document.getElementById('testimonialsSlider');
        if (!slider) return;
        
        // Animation simple de fondu pour les témoignages
        const testimonials = slider.querySelectorAll('.testimonial-card');
        let currentTestimonial = 0;
        
        const showTestimonial = (index) => {
            testimonials.forEach((testimonial, i) => {
                testimonial.style.opacity = i === index ? '1' : '0';
                testimonial.style.transform = i === index ? 'translateY(0)' : 'translateY(20px)';
                testimonial.style.transition = 'all 0.5s ease';
                testimonial.style.position = i === index ? 'relative' : 'absolute';
            });
        };
        
        // Rotation automatique des témoignages
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 8000);
        
        // Initialiser
        showTestimonial(0);
    }
    
    setupCounterAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
    
    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000; // 2 secondes
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }
    
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.feature-card, .specialty-card, .testimonial-card, .event-card'
        );
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(element => {
            element.classList.add('pre-animate');
            observer.observe(element);
        });
    }
    
    setupNewsletter() {
        const newsletterForm = document.getElementById('newsletterForm');
        if (!newsletterForm) return;
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!this.validateEmail(email)) {
                this.showNotification('Veuillez entrer une adresse email valide', 'error');
                return;
            }
            
            // Simulation d'envoi
            this.subscribeNewsletter(email)
                .then(() => {
                    this.showNotification('Inscription réussie ! Merci de vous être abonné.', 'success');
                    newsletterForm.reset();
                })
                .catch(error => {
                    console.error('Erreur newsletter:', error);
                    this.showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
                });
        });
    }
    
    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    async subscribeNewsletter(email) {
        // Simulation d'envoi
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.1; // 90% de chance de succès
                
                if (success) {
                    console.log('Email enregistré:', email);
                    resolve();
                } else {
                    reject(new Error('Échec de l\'inscription'));
                }
            }, 1000);
        });
    }
    
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Styles pour la notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '1000',
            padding: '15px 25px',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            fontSize: '1rem',
            fontWeight: '600',
            maxWidth: '400px',
            transform: 'translateX(120%)',
            transition: 'transform 0.5s ease'
        });
        
        if (type === 'success') {
            notification.style.background = 'var(--success-color)';
            notification.style.color = 'white';
        } else {
            notification.style.background = 'var(--error-color)';
            notification.style.color = 'white';
        }
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Supprimer après 5 secondes
        setTimeout(() => {
            notification.style.transform = 'translateX(120%)';
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
    }
    
    setupAnimations() {
        // Animation de fondu pour les éléments au chargement
        const fadeInElements = document.querySelectorAll('.fade-in');
        
        fadeInElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 100 * index);
        });
        
        // Animation de flottement pour certains éléments
        const floatingElements = document.querySelectorAll('.floating');
        floatingElements.forEach(element => {
            element.style.animationDelay = `${Math.random() * 2}s`;
        });
    }
}

// Initialiser la page d'accueil
document.addEventListener('DOMContentLoaded', () => {
    new HomePage();
});

// Animation CSS supplémentaire
const style = document.createElement('style');
style.textContent = `
    .pre-animate {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .pre-animate.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .fade-in {
        opacity: 0;
        animation: fadeIn 0.8s ease forwards;
    }
    
    @keyframes fadeIn {
        to {
            opacity: 1;
        }
    }
    
    #specialtiesSlider {
        display: flex;
        transition: transform 0.5s ease;
    }
    
    #testimonialsSlider .testimonial-card {
        transition: all 0.5s ease;
    }
    
    .notification {
        font-family: inherit;
    }
    
    .notification i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(style);