// Gestion de la page À Propos

class AboutPage {
    constructor() {
        this.galleryImages = this.getGalleryImages();
        this.currentImageIndex = 0;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeGallery();
        this.setupAnimations();
        this.setupTeamHover();
    }
    
    setupEventListeners() {
        // Scroll vers le contenu
        document.querySelector('.hero-scroll')?.addEventListener('click', () => {
            document.querySelector('.mission-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        
        // Navigation de la galerie
        document.querySelectorAll('.gallery-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleGalleryNav(e));
        });
        
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToGallerySlide(index));
        });
        
        // Clic sur les images de la galerie
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.addEventListener('click', () => this.openLightbox(index));
        });
        
        // Navigation lightbox
        document.querySelector('.lightbox-close')?.addEventListener('click', () => {
            this.closeLightbox();
        });
        
        document.querySelectorAll('.lightbox-nav').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleLightboxNav(e));
        });
        
        // Fermer lightbox avec ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeLightbox();
            }
        });
        
        // Animation des statistiques
        this.setupCounterAnimations();
    }
    
    getGalleryImages() {
        return [
            {
                src: 'images/restaurant-1.jpg',
                title: 'La Salle Principale',
                description: 'Ambiance chaleureuse avec décoration africaine moderne'
            },
            {
                src: 'images/restaurant-2.jpg',
                title: 'Notre Terrasse',
                description: 'Idéale pour les déjeuners ensoleillés'
            },
            {
                src: 'images/restaurant-3.jpg',
                title: 'Cuisine Ouverte',
                description: 'Voyez nos chefs préparer vos plats avec passion'
            },
            {
                src: 'images/restaurant-4.jpg',
                title: 'Le Bar Africain',
                description: 'Découvrez nos cocktails et jus traditionnels'
            },
            {
                src: 'images/restaurant-5.jpg',
                title: 'Salon Privé',
                description: 'Parfait pour les événements et célébrations'
            },
            {
                src: 'images/restaurant-6.jpg',
                title: 'Art Africain',
                description: 'Œuvres d\'artistes contemporains africains'
            }
        ];
    }
    
    initializeGallery() {
        // Auto-slide toutes les 5 secondes
        setInterval(() => {
            this.nextGallerySlide();
        }, 5000);
    }
    
    handleGalleryNav(e) {
        const button = e.currentTarget;
        
        if (button.classList.contains('prev-btn')) {
            this.prevGallerySlide();
        } else if (button.classList.contains('next-btn')) {
            this.nextGallerySlide();
        }
    }
    
    nextGallerySlide() {
        const dots = document.querySelectorAll('.dot');
        let nextIndex = this.currentImageIndex + 1;
        
        if (nextIndex >= this.galleryImages.length) {
            nextIndex = 0;
        }
        
        this.goToGallerySlide(nextIndex);
    }
    
    prevGallerySlide() {
        const dots = document.querySelectorAll('.dot');
        let prevIndex = this.currentImageIndex - 1;
        
        if (prevIndex < 0) {
            prevIndex = this.galleryImages.length - 1;
        }
        
        this.goToGallerySlide(prevIndex);
    }
    
    goToGallerySlide(index) {
        const dots = document.querySelectorAll('.dot');
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        // Mettre à jour l'index actuel
        this.currentImageIndex = index;
        
        // Mettre à jour les dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Animation de transition
        galleryItems.forEach((item, i) => {
            if (i === index) {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            } else {
                item.style.opacity = '0.5';
                item.style.transform = 'scale(0.95)';
            }
        });
    }
    
    openLightbox(index) {
        const lightbox = document.getElementById('galleryLightbox');
        const image = this.galleryImages[index];
        
        if (!lightbox || !image) return;
        
        // Mettre à jour l'index
        this.currentImageIndex = index;
        
        // Remplir la lightbox
        document.getElementById('lightbox-image').src = image.src;
        document.getElementById('lightbox-title').textContent = image.title;
        document.getElementById('lightbox-description').textContent = image.description;
        
        // Afficher la lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeLightbox() {
        const lightbox = document.getElementById('galleryLightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    handleLightboxNav(e) {
        const button = e.currentTarget;
        let newIndex;
        
        if (button.classList.contains('prev')) {
            newIndex = this.currentImageIndex - 1;
            if (newIndex < 0) {
                newIndex = this.galleryImages.length - 1;
            }
        } else {
            newIndex = this.currentImageIndex + 1;
            if (newIndex >= this.galleryImages.length) {
                newIndex = 0;
            }
        }
        
        this.openLightbox(newIndex);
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
        let target;
        
        if (element.textContent === '2023') {
            target = 2023;
            element.textContent = '0';
        } else if (element.textContent.includes('+')) {
            target = parseInt(element.textContent);
            element.textContent = '0+';
        } else {
            return;
        }
        
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('+')) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    setupAnimations() {
        // Animation au scroll
        const animatedElements = document.querySelectorAll(
            '.mission-content, .timeline-item, .value-card, .team-card, .recognition-card'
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
        
        // Animation de la timeline
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.2}s`;
        });
    }
    
    setupTeamHover() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const image = card.querySelector('.team-image img');
                if (image) {
                    image.style.transform = 'scale(1.05)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const image = card.querySelector('.team-image img');
                if (image) {
                    image.style.transform = 'scale(1)';
                }
            });
        });
    }
}

// Initialiser la page À Propos
document.addEventListener('DOMContentLoaded', () => {
    new AboutPage();
    
    // Animation des citations
    const quotes = document.querySelectorAll('.team-quote p');
    quotes.forEach((quote, index) => {
        quote.style.opacity = '0';
        quote.style.transform = 'translateX(-20px)';
        quote.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            quote.style.opacity = '1';
            quote.style.transform = 'translateX(0)';
        }, 300 * index);
    });
});

// Styles d'animation supplémentaires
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
    
    .gallery-item {
        transition: all 0.5s ease;
    }
    
    .lightbox {
        font-family: inherit;
    }
    
    .team-card {
        position: relative;
        overflow: hidden;
    }
    
    .team-card::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(to bottom, transparent 70%, rgba(0,0,0,0.1));
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    }
    
    .team-card:hover::after {
        opacity: 1;
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
    
    .floating {
        animation: float 3s ease-in-out infinite;
    }
    
    .mission-image {
        position: relative;
    }
    
    .mission-image::before {
        content: '';
        position: absolute;
        top: 20px;
        left: 20px;
        right: 20px;
        bottom: 20px;
        border: 2px solid var(--primary-color);
        border-radius: 10px;
        opacity: 0;
        transition: all 0.3s ease;
        pointer-events: none;
    }
    
    .mission-image:hover::before {
        opacity: 0.3;
        top: 10px;
        left: 10px;
        right: 10px;
        bottom: 10px;
    }
`;
document.head.appendChild(style);