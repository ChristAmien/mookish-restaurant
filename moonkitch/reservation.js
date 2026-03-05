// Gestion de la page de réservation

class ReservationSystem {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeForm();
    }
    
    setupEventListeners() {
        // Navigation entre les étapes
        document.querySelectorAll('.next-step').forEach(button => {
            button.addEventListener('click', (e) => this.handleNextStep(e));
        });
        
        document.querySelectorAll('.prev-step').forEach(button => {
            button.addEventListener('click', (e) => this.handlePrevStep(e));
        });
        
        // Sélection des créneaux horaires
        document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
            slot.addEventListener('click', (e) => this.handleTimeSlotSelection(e));
        });
        
        // Soumission du formulaire
        document.getElementById('reservationForm').addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Nouvelle réservation
        document.getElementById('new-reservation').addEventListener('click', () => this.resetForm());
        
        // Mise à jour des créneaux selon la date
        document.getElementById('date').addEventListener('change', () => this.updateTimeSlots());
        
        // Formatage du numéro de téléphone
        document.getElementById('phone').addEventListener('input', (e) => this.formatPhoneNumber(e));
        
        // Mise à jour du résumé en temps réel
        document.querySelectorAll('#name, #email, #phone, #date, #guests, #occasion').forEach(input => {
            input.addEventListener('change', () => this.updateSummary());
        });
    }
    
    initializeForm() {
        // Initialiser la date d'aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('date');
        dateInput.min = today;
        dateInput.value = today;
        
        // Initialiser les créneaux
        this.updateTimeSlots();
    }
    
    handleNextStep(event) {
        const button = event.currentTarget;
        const currentStep = document.querySelector('.form-step.active');
        const nextStepId = button.dataset.next;
        
        // Valider l'étape actuelle
        if (!this.validateStep(currentStep.id)) {
            return;
        }
        
        // Mettre à jour le résumé
        this.updateSummary();
        
        // Passer à l'étape suivante
        this.switchStep(currentStep.id, `step${nextStepId}`);
        
        // Mettre à jour l'indicateur
        this.updateStepIndicator(nextStepId);
    }
    
    handlePrevStep(event) {
        const button = event.currentTarget;
        const currentStep = document.querySelector('.form-step.active');
        const prevStepId = button.dataset.prev;
        
        // Revenir à l'étape précédente
        this.switchStep(currentStep.id, `step${prevStepId}`);
        
        // Mettre à jour l'indicateur
        this.updateStepIndicator(prevStepId);
    }
    
    switchStep(currentStepId, nextStepId) {
        const currentStep = document.getElementById(currentStepId);
        const nextStep = document.getElementById(nextStepId);
        
        // Animation de transition
        currentStep.classList.remove('active');
        nextStep.classList.add('active');
    }
    
    validateStep(stepId) {
        const step = document.getElementById(stepId);
        const inputs = step.querySelectorAll('[required]');
        
        for (let input of inputs) {
            if (!input.value.trim()) {
                this.showError(input, 'Ce champ est obligatoire');
                return false;
            }
            
            // Validation spécifique pour l'email
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    this.showError(input, 'Veuillez entrer une adresse email valide');
                    return false;
                }
            }
            
            // Validation spécifique pour le téléphone
            if (input.id === 'phone') {
                const phoneRegex = /^[0-9\s\-\(\)\.]+$/;
                if (!phoneRegex.test(input.value) || input.value.replace(/\D/g, '').length < 8) {
                    this.showError(input, 'Veuillez entrer un numéro de téléphone valide');
                    return false;
                }
            }
        }
        
        // Validation spécifique pour l'étape 2 (créneau horaire)
        if (stepId === 'step2') {
            const timeInput = document.getElementById('time');
            if (!timeInput.value) {
                alert('Veuillez sélectionner un créneau horaire');
                return false;
            }
        }
        
        return true;
    }
    
    showError(input, message) {
        // Créer un message d'erreur
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = 'var(--error-color)';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '5px';
        
        // Supprimer les anciens messages d'erreur
        const existingError = input.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Ajouter le message d'erreur
        input.parentNode.appendChild(errorDiv);
        
        // Mettre en évidence le champ
        input.style.borderColor = 'var(--error-color)';
        input.focus();
        
        // Supprimer la mise en évidence après 3 secondes
        setTimeout(() => {
            input.style.borderColor = '';
            errorDiv.remove();
        }, 3000);
    }
    
    updateStepIndicator(stepNumber) {
        const steps = document.querySelectorAll('.step');
        
        steps.forEach(step => {
            step.classList.remove('active', 'completed');
            
            const stepNum = parseInt(step.dataset.step);
            
            if (stepNum < stepNumber) {
                step.classList.add('completed');
            }
            
            if (stepNum == stepNumber) {
                step.classList.add('active');
            }
        });
    }
    
    handleTimeSlotSelection(event) {
        const slot = event.currentTarget;
        
        // Vérifier si le créneau est disponible
        if (slot.classList.contains('unavailable')) {
            return;
        }
        
        // Retirer la sélection précédente
        document.querySelectorAll('.time-slot').forEach(s => {
            s.classList.remove('selected');
        });
        
        // Ajouter la nouvelle sélection
        slot.classList.add('selected');
        
        // Mettre à jour l'input caché
        document.getElementById('time').value = slot.dataset.time;
    }
    
    updateTimeSlots() {
        const dateInput = document.getElementById('date');
        const date = new Date(dateInput.value);
        const day = date.getDay(); // 0 = dimanche, 1 = lundi, etc.
        
        const timeSlots = document.querySelectorAll('.time-slot');
        
        timeSlots.forEach(slot => {
            const time = slot.dataset.time;
            
            // Le dimanche, pas de service le soir après 21h
            if (day === 0 && parseInt(time) >= 21) {
                slot.classList.add('unavailable');
            } else {
                slot.classList.remove('unavailable');
            }
            
            // Le lundi midi, ouvert seulement à partir de 12h
            if (day === 1 && parseInt(time) < 12) {
                slot.classList.add('unavailable');
            }
            
            // Le mardi, le restaurant est fermé
            if (day === 2) {
                slot.classList.add('unavailable');
            }
            
            // Vérifier si c'est aujourd'hui et l'heure est passée
            const now = new Date();
            if (date.toDateString() === now.toDateString()) {
                const [hours, minutes] = time.split(':').map(Number);
                const slotTime = new Date();
                slotTime.setHours(hours, minutes, 0, 0);
                
                if (slotTime < now) {
                    slot.classList.add('unavailable');
                }
            }
        });
    }
    
    formatPhoneNumber(event) {
        let value = event.target.value.replace(/\D/g, '');
        
        if (value.length > 2) {
            value = value.substring(0, 2) + ' ' + value.substring(2);
        }
        if (value.length > 5) {
            value = value.substring(0, 5) + ' ' + value.substring(5);
        }
        if (value.length > 8) {
            value = value.substring(0, 8) + ' ' + value.substring(8);
        }
        
        event.target.value = value.substring(0, 14);
    }
    
    updateSummary() {
        // Récupérer les valeurs
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const occasionSelect = document.getElementById('occasion');
        const occasionText = occasionSelect.options[occasionSelect.selectedIndex].text;
        
        // Mettre à jour le résumé
        document.getElementById('summary-name').textContent = name || '-';
        document.getElementById('summary-email').textContent = email || '-';
        document.getElementById('summary-phone').textContent = phone || '-';
        document.getElementById('summary-date').textContent = this.formatDateForDisplay(date);
        document.getElementById('summary-time').textContent = time || '-';
        document.getElementById('summary-guests').textContent = guests || '-';
        document.getElementById('summary-occasion').textContent = occasionText || 'Aucune';
    }
    
    formatDateForDisplay(dateString) {
        if (!dateString) return '-';
        
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    handleSubmit(event) {
        event.preventDefault();
        
        // Valider la dernière étape
        if (!this.validateStep('step3')) {
            return;
        }
        
        // Générer un numéro de réservation
        const reservationNumber = this.generateReservationNumber();
        
        // Afficher le numéro de réservation
        document.getElementById('reservation-number').textContent = reservationNumber;
        
        // Simuler l'envoi des données (remplacer par un appel API réel)
        this.sendReservationData()
            .then(() => {
                // Afficher le message de confirmation
                this.showConfirmation();
            })
            .catch(error => {
                console.error('Erreur lors de la réservation:', error);
                alert('Une erreur est survenue. Veuillez réessayer ou nous appeler directement.');
            });
    }
    
    generateReservationNumber() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        
        return `MK-${year}${month}${day}-${random}`;
    }
    
    async sendReservationData() {
        // Récupérer les données du formulaire
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            guests: document.getElementById('guests').value,
            occasion: document.getElementById('occasion').value,
            specialRequests: document.getElementById('special-requests').value,
            newsletter: document.getElementById('newsletter').checked
        };
        
        // Simulation d'envoi (remplacer par un appel fetch réel)
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simuler un succès
                console.log('Réservation envoyée:', formData);
                resolve();
            }, 1000);
        });
    }
    
    showConfirmation() {
        // Cacher le formulaire
        document.querySelector('.form-step.active').style.display = 'none';
        
        // Afficher le message de confirmation
        document.getElementById('confirmation-message').style.display = 'block';
        
        // Faire défiler vers le haut
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    resetForm() {
        // Réinitialiser les champs du formulaire
        document.getElementById('reservationForm').reset();
        
        // Réinitialiser la date
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
        
        // Réinitialiser les créneaux
        document.getElementById('time').value = '';
        document.querySelectorAll('.time-slot.selected').forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Mettre à jour les créneaux
        this.updateTimeSlots();
        
        // Cacher le message de confirmation
        document.getElementById('confirmation-message').style.display = 'none';
        
        // Réinitialiser les étapes
        document.querySelectorAll('.form-step').forEach(step => {
            step.style.display = '';
        });
        
        // Revenir à la première étape
        document.querySelector('.form-step.active')?.classList.remove('active');
        document.getElementById('step1').classList.add('active');
        
        // Réinitialiser l'indicateur
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active', 'completed');
        });
        document.querySelector('.step[data-step="1"]').classList.add('active');
        
        // Faire défiler vers le formulaire
        document.getElementById('reservation-form').scrollIntoView({ behavior: 'smooth' });
        
        // Réinitialiser le résumé
        this.updateSummary();
    }
}

// Initialiser le système de réservation lorsque la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    new ReservationSystem();
});