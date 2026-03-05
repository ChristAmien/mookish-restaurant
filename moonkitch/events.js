// Gestion de la page événements

class EventsPage {
    constructor() {
        this.events = this.getEventsData();
        this.currentDate = new Date();
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeCalendar();
        this.renderEventsList();
        this.renderUpcomingEvents();
        this.setupFAQ();
    }
    
    setupEventListeners() {
        // Scroll vers les sections
        document.querySelector('.hero-scroll')?.addEventListener('click', () => {
            document.querySelector('.event-categories').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        
        // Filtrage des événements
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilterClick(e));
        });
        
        // Recherche d'événements
        document.getElementById('event-search')?.addEventListener('input', (e) => {
            this.filterEvents(e.target.value);
        });
        
        // Réservation d'événements
        document.querySelectorAll('.book-event').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleBookEvent(e));
        });
        
        // Réservation d'ateliers
        document.querySelectorAll('.book-workshop').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleBookWorkshop(e));
        });
        
        // Navigation du calendrier
        document.getElementById('prev-month')?.addEventListener('click', () => {
            this.navigateCalendar(-1);
        });
        
        document.getElementById('next-month')?.addEventListener('click', () => {
            this.navigateCalendar(1);
        });
        
        // Formulaire événements privés
        document.getElementById('privateEventForm')?.addEventListener('submit', (e) => {
            this.handlePrivateEventForm(e);
        });
        
        // Modal
        document.querySelector('.modal-close')?.addEventListener('click', () => {
            this.closeModal();
        });
        
        document.querySelector('.modal')?.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });
    }
    
    getEventsData() {
        return [
            {
                id: 1,
                title: "Voyage Culinaire en Afrique de l'Ouest",
                description: "Une soirée immersive dédiée aux saveurs du Ghana, de la Côte d'Ivoire et du Sénégal.",
                date: "2024-12-15",
                time: "19:00",
                duration: "4h",
                price: 75000,
                capacity: 30,
                category: "gastronomie",
                type: "public",
                features: ["Menu dégustation", "Boissons incluses", "Option végétarienne"],
                image: "event-west-africa.jpg"
            },
            {
                id: 2,
                title: "Soirée Jazz & Saveurs",
                description: "Concert live du 'African Jazz Trio' avec menu spécial créé par notre chef.",
                date: "2024-12-22",
                time: "20:00",
                duration: "4h",
                price: 65000,
                capacity: 50,
                category: "musique",
                type: "public",
                features: ["Concert live", "Menu spécial", "Cocktail de bienvenue"],
                image: "event-jazz.jpg"
            },
            {
                id: 3,
                title: "Atelier Sauces Africaines",
                description: "Apprenez à préparer 3 sauces traditionnelles avec notre chef expert.",
                date: "2025-01-10",
                time: "10:00",
                duration: "3h",
                price: 120000,
                capacity: 12,
                category: "atelier",
                type: "workshop",
                features: ["Matériel fourni", "Recettes détaillées", "Dégustation"],
                image: "workshop-sauces.jpg"
            },
            {
                id: 4,
                title: "Atelier Pâtisserie Africaine",
                description: "Découvrez les desserts africains traditionnels.",
                date: "2025-01-24",
                time: "14:00",
                duration: "2.5h",
                price: 95000,
                capacity: 10,
                category: "atelier",
                type: "workshop",
                features: ["Matériel fourni", "Boîte à emporter", "Assistance"],
                image: "workshop-patisserie.jpg"
            },
            {
                id: 5,
                title: "Atelier Cocktails Africains",
                description: "Créez des cocktails à base de jus traditionnels africains.",
                date: "2025-02-07",
                time: "18:00",
                duration: "2h",
                price: 85000,
                capacity: 8,
                category: "atelier",
                type: "workshop",
                features: ["Équipement complet", "Ingrédients premium", "Guide"],
                image: "workshop-cocktails.jpg"
            },
            {
                id: 6,
                title: "Soirée Réveillon",
                description: "Célébrez le réveillon du Nouvel An au MoonKitch.",
                date: "2024-12-31",
                time: "20:00",
                duration: "6h",
                price: 150000,
                capacity: 80,
                category: "fete",
                type: "public",
                features: ["Menu de fête", "Animation", "Cadeau surprise"],
                image: "event-newyear.jpg"
            },
            {
                id: 7,
                title: "Brunch du Dimanche",
                description: "Brunch africain avec musique live tous les dimanches.",
                date: "2024-12-08",
                time: "11:30",
                duration: "3h",
                price: 35000,
                capacity: 40,
                category: "gastronomie",
                type: "public",
                features: ["Buffet à volonté", "Musique live", "Jus frais"],
                image: "event-brunch.jpg"
            },
            {
                id: 8,
                title: "Dégustation de Vins d'Afrique du Sud",
                description: "Découverte des meilleurs vins sud-africains.",
                date: "2025-01-18",
                time: "19:30",
                duration: "3h",
                price: 60000,
                capacity: 25,
                category: "gastronomie",
                type: "public",
                features: ["6 vins à déguster", "Accords mets-vins", "Expert présent"],
                image: "event-wine.jpg"
            }
        ];
    }
    
    handleFilterClick(e) {
        const button = e.currentTarget;
        const filter = button.dataset.filter;
        
        // Mettre à jour les boutons actifs
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');
        
        // Filtrer les événements
        this.filterEventsByCategory(filter);
    }
    
    filterEventsByCategory(category) {
        const eventsList = document.getElementById('eventsList');
        if (!eventsList) return;
        
        eventsList.innerHTML = '';
        
        const filteredEvents = category === 'all' 
            ? this.events 
            : this.events.filter(event => event.category === category);
        
        filteredEvents.forEach(event => {
            const eventElement = this.createEventListItem(event);
            eventsList.appendChild(eventElement);
        });
    }
    
    filterEvents(searchTerm) {
        const eventsList = document.getElementById('eventsList');
        if (!eventsList) return;
        
        const filteredEvents = this.events.filter(event => 
            event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        eventsList.innerHTML = '';
        
        filteredEvents.forEach(event => {
            const eventElement = this.createEventListItem(event);
            eventsList.appendChild(eventElement);
        });
    }
    
    createEventListItem(event) {
        const div = document.createElement('div');
        div.className = 'event-list-item';
        div.dataset.id = event.id;
        
        const date = new Date(event.date);
        const formattedDate = date.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });
        
        div.innerHTML = `
            <div class="event-list-header">
                <div class="event-list-date">${formattedDate} • ${event.time}</div>
                <div class="event-list-category">${event.category}</div>
            </div>
            <h4>${event.title}</h4>
            <p class="event-list-description">${event.description}</p>
            <div class="event-list-footer">
                <div class="event-list-price">${event.price}FCFA</div>
                <button class="btn btn-outline book-event" data-id="${event.id}">
                    <i class="fas fa-ticket-alt"></i> Réserver
                </button>
            </div>
        `;
        
        div.querySelector('.book-event').addEventListener('click', (e) => {
            e.stopPropagation();
            this.handleBookEvent(e);
        });
        
        return div;
    }
    
    handleBookEvent(e) {
        const button = e.currentTarget;
        const eventId = button.dataset.id || button.dataset.event;
        const event = this.events.find(e => e.id == eventId || e.type === eventId);
        
        if (!event) {
            this.showNotification('Événement non trouvé', 'error');
            return;
        }
        
        this.openBookingModal(event);
    }
    
    handleBookWorkshop(e) {
        const button = e.currentTarget;
        const workshopId = button.dataset.workshop;
        const workshop = this.events.find(w => w.type === 'workshop' && w.category.includes(workshopId));
        
        if (!workshop) {
            this.showNotification('Atelier non trouvé', 'error');
            return;
        }
        
        this.openBookingModal(workshop);
    }
    
    openBookingModal(event) {
        const modal = document.getElementById('bookingModal');
        const form = document.getElementById('bookingForm');
        
        if (!modal || !form) return;
        
        // Remplir le titre
        document.getElementById('modalTitle').textContent = `Réserver : ${event.title}`;
        
        // Remplir le formulaire
        form.innerHTML = `
            <div class="form-group">
                <label for="booking-name">Nom complet *</label>
                <input type="text" id="booking-name" required>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="booking-email">Email *</label>
                    <input type="email" id="booking-email" required>
                </div>
                <div class="form-group">
                    <label for="booking-phone">Téléphone *</label>
                    <input type="tel" id="booking-phone" required>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="booking-date">Date *</label>
                    <input type="date" id="booking-date" value="${event.date}" required>
                </div>
                <div class="form-group">
                    <label for="booking-guests">Nombre de personnes *</label>
                    <input type="number" id="booking-guests" min="1" max="${event.capacity}" value="1" required>
                </div>
            </div>
            
            <div class="form-group">
                <label for="booking-notes">Notes supplémentaires</label>
                <textarea id="booking-notes" rows="3" placeholder="Allergies, préférences alimentaires..."></textarea>
            </div>
            
            <div class="booking-summary">
                <div class="summary-item">
                    <span>Événement :</span>
                    <span>${event.title}</span>
                </div>
                <div class="summary-item">
                    <span>Prix unitaire :</span>
                    <span>${event.price}€</span>
                </div>
                <div class="summary-item total">
                    <span>Total estimé :</span>
                    <span id="total-price">${event.price}€</span>
                </div>
            </div>
            
            <div class="form-checkbox">
                <input type="checkbox" id="booking-terms" required>
                <label for="booking-terms">J'accepte les conditions générales de vente</label>
            </div>
            
            <button type="submit" class="btn btn-primary btn-block">
                <i class="fas fa-credit-card"></i> Payer et réserver
            </button>
        `;
        
        // Mettre à jour le prix total
        const guestsInput = form.querySelector('#booking-guests');
        const totalPrice = form.querySelector('#total-price');
        
        guestsInput.addEventListener('input', () => {
            const guests = parseInt(guestsInput.value) || 1;
            totalPrice.textContent = `${event.price * guests}€`;
        });
        
        // Gérer la soumission du formulaire
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleBookingSubmit(event);
        });
        
        // Afficher le modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    handleBookingSubmit(event) {
        const form = document.getElementById('bookingForm');
        const formData = {
            event: event.title,
            name: form.querySelector('#booking-name').value,
            email: form.querySelector('#booking-email').value,
            phone: form.querySelector('#booking-phone').value,
            date: form.querySelector('#booking-date').value,
            guests: form.querySelector('#booking-guests').value,
            notes: form.querySelector('#booking-notes').value,
            total: event.price * parseInt(form.querySelector('#booking-guests').value)
        };
        
        // Simulation d'envoi
        this.submitBooking(formData)
            .then(() => {
                this.showNotification('Réservation confirmée ! Un email de confirmation vous a été envoyé.', 'success');
                this.closeModal();
            })
            .catch(error => {
                console.error('Erreur:', error);
                this.showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
            });
    }
    
    async submitBooking(data) {
        // Simulation d'envoi
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.1;
                
                if (success) {
                    console.log('Réservation envoyée:', data);
                    resolve();
                } else {
                    reject(new Error('Échec de la réservation'));
                }
            }, 1500);
        });
    }
    
    closeModal() {
        const modal = document.getElementById('bookingModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    initializeCalendar() {
        this.renderCalendar(this.currentDate);
    }
    
    renderCalendar(date) {
        const calendarDays = document.getElementById('calendar-days');
        const currentMonth = document.getElementById('current-month');
        
        if (!calendarDays || !currentMonth) return;
        
        // Mettre à jour le titre du mois
        const monthNames = [
            'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
        ];
        
        currentMonth.textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
        
        // Calculer le premier jour du mois
        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        // Nettoyer le calendrier
        calendarDays.innerHTML = '';
        
        // Ajouter les jours vides avant le premier jour
        const firstDayIndex = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarDays.appendChild(emptyDay);
        }
        
        // Ajouter les jours du mois
        const daysInMonth = lastDay.getDate();
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.innerHTML = `<span class="day-number">${day}</span>`;
            
            // Vérifier s'il y a des événements ce jour-là
            const currentDate = new Date(date.getFullYear(), date.getMonth(), day);
            const eventsOnDay = this.getEventsOnDate(currentDate);
            
            if (eventsOnDay.length > 0) {
                const eventType = eventsOnDay[0].type;
                dayElement.classList.add('has-event', `event-${eventType}`);
                
                // Ajouter un tooltip
                const tooltip = document.createElement('div');
                tooltip.className = 'event-tooltip';
                tooltip.textContent = eventsOnDay.map(e => e.title).join(', ');
                dayElement.appendChild(tooltip);
                
                // Cliquer sur le jour pour voir les événements
                dayElement.addEventListener('click', () => {
                    this.showEventsOnDate(currentDate, eventsOnDay);
                });
            }
            
            calendarDays.appendChild(dayElement);
        }
    }
    
    getEventsOnDate(date) {
        const dateStr = date.toISOString().split('T')[0];
        return this.events.filter(event => event.date === dateStr);
    }
    
    showEventsOnDate(date, events) {
        const dateStr = date.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        
        const message = `Le ${dateStr} :\n\n` + 
            events.map(e => `• ${e.title} (${e.time})`).join('\n');
        
        alert(message);
    }
    
    navigateCalendar(direction) {
        this.currentDate.setMonth(this.currentDate.getMonth() + direction);
        this.renderCalendar(this.currentDate);
    }
    
    renderEventsList() {
        const eventsList = document.getElementById('eventsList');
        if (!eventsList) return;
        
        eventsList.innerHTML = '';
        
        // Trier par date
        const sortedEvents = [...this.events].sort((a, b) => 
            new Date(a.date) - new Date(b.date)
        );
        
        sortedEvents.forEach(event => {
            const eventElement = this.createEventListItem(event);
            eventsList.appendChild(eventElement);
        });
    }
    
    renderUpcomingEvents() {
        const timeline = document.getElementById('events-timeline');
        if (!timeline) return;
        
        timeline.innerHTML = '';
        
        // Événements à venir (dans les 30 prochains jours)
        const today = new Date();
        const nextMonth = new Date();
        nextMonth.setDate(today.getDate() + 30);
        
        const upcomingEvents = this.events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= nextMonth;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));
        
        upcomingEvents.forEach(event => {
            const timelineItem = this.createTimelineItem(event);
            timeline.appendChild(timelineItem);
        });
    }
    
    createTimelineItem(event) {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        
        const date = new Date(event.date);
        const formattedDate = date.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });
        
        div.innerHTML = `
            <div class="timeline-date">${formattedDate} • ${event.time}</div>
            <h4>${event.title}</h4>
            <p class="timeline-desc">${event.description}</p>
            <button class="btn btn-outline book-event" data-id="${event.id}">
                <i class="fas fa-ticket-alt"></i> Réserver
            </button>
        `;
        
        div.querySelector('.book-event').addEventListener('click', (e) => {
            this.handleBookEvent(e);
        });
        
        return div;
    }
    
    setupFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const faqCard = question.parentElement;
                faqCard.classList.toggle('active');
            });
        });
    }
    
    handlePrivateEventForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Validation
        if (!this.validatePrivateEventForm(data)) {
            return;
        }
        
        // Simulation d'envoi
        this.submitPrivateEventRequest(data)
            .then(() => {
                this.showNotification('Demande envoyée ! Notre équipe vous contactera dans les 24h.', 'success');
                form.reset();
            })
            .catch(error => {
                console.error('Erreur:', error);
                this.showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
            });
    }
    
    validatePrivateEventForm(data) {
        // Validation simple
        const requiredFields = ['event-type', 'event-date', 'event-guests', 'contact-name', 'contact-email', 'contact-phone'];
        
        for (const field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                this.showNotification(`Le champ "${field}" est obligatoire`, 'error');
                return false;
            }
        }
        
        if (!this.validateEmail(data['contact-email'])) {
            this.showNotification('Veuillez entrer une adresse email valide', 'error');
            return false;
        }
        
        if (!this.validatePhone(data['contact-phone'])) {
            this.showNotification('Veuillez entrer un numéro de téléphone valide', 'error');
            return false;
        }
        
        return true;
    }
    
    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    validatePhone(phone) {
        const digits = phone.replace(/\D/g, '');
        return digits.length >= 8;
    }
    
    async submitPrivateEventRequest(data) {
        // Simulation d'envoi
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.1;
                
                if (success) {
                    console.log('Demande événement privé:', data);
                    resolve();
                } else {
                    reject(new Error('Échec de l\'envoi'));
                }
            }, 1500);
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
}

// Initialiser la page événements
document.addEventListener('DOMContentLoaded', () => {
    new EventsPage();
    
    // Animation au scroll
    const animatedElements = document.querySelectorAll(
        '.category-card, .event-card, .workshop-card, .faq-card'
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
    
    .booking-summary {
        background: var(--light-color);
        border-radius: 15px;
        padding: 20px;
        margin: 25px 0;
    }
    
    .summary-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--gray-light);
    }
    
    .summary-item:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    
    .summary-item.total {
        font-weight: 700;
        color: var(--primary-color);
        font-size: 1.2rem;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 2px solid var(--primary-color);
    }
    
    .form-checkbox {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 20px 0;
    }
    
    .form-checkbox input[type="checkbox"] {
        margin: 0;
    }
    
    .form-checkbox label {
        font-size: 0.95rem;
        color: var(--gray-medium);
        cursor: pointer;
        line-height: 1.4;
    }
    
    #bookingForm .btn-block {
        margin-top: 20px;
    }
`;
document.head.appendChild(style);