// Gestion de la page contact

class ContactSystem {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeForm();
    }
    
    setupEventListeners() {
        // Navigation entre les étapes du formulaire
        document.querySelectorAll('.next-step').forEach(button => {
            button.addEventListener('click', (e) => this.handleNextStep(e));
        });
        
        document.querySelectorAll('.prev-step').forEach(button => {
            button.addEventListener('click', (e) => this.handlePrevStep(e));
        });
        
        // Soumission du formulaire
        document.getElementById('contactForm').addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Compteur de caractères pour le message
        const messageTextarea = document.getElementById('contact-message');
        messageTextarea.addEventListener('input', () => this.updateCharCount());
        
        // Nouveau message
        document.getElementById('new-message').addEventListener('click', () => this.resetForm());
        
        // Formatage du numéro de téléphone
        document.getElementById('contact-phone').addEventListener('input', (e) => this.formatPhoneNumber(e));
        
        // Mise à jour du résumé en temps réel
        document.querySelectorAll('#contact-name, #contact-email, #contact-phone, #contact-subject, #contact-message').forEach(input => {
            input.addEventListener('input', () => this.updateSummary());
        });
        
        // Animation pour les cartes FAQ
        this.setupFAQAnimations();
    }
    
    initializeForm() {
        // Initialiser le compteur de caractères
        this.updateCharCount();
        
        // Initialiser le résumé
        this.updateSummary();
    }
    
    handleNextStep(event) {
        const button = event.currentTarget;
        const currentStep = document.querySelector('.form-step.active');
        const nextStepId = button.dataset.next;
        
        // Valider l'étape actuelle
        if (!this.validateStep(currentStep.id)) {
            return;
        }
        
        // Passer à l'étape suivante
        this.switchStep(currentStep.id, `contact-step${nextStepId}`);
    }
    
    handlePrevStep(event) {
        const button = event.currentTarget;
        const currentStep = document.querySelector('.form-step.active');
        const prevStepId = button.dataset.prev;
        
        // Revenir à l'étape précédente
        this.switchStep(currentStep.id, `contact-step${prevStepId}`);
    }
    
    switchStep(currentStepId, nextStepId) {
        const currentStep = document.getElementById(currentStepId);
        const nextStep = document.getElementById(nextStepId);
        
        // Animation de transition
        currentStep.classList.remove('active');
        nextStep.classList.add('active');
        
        // Mettre à jour le résumé
        this.updateSummary();
    }
    
    validateStep(stepId) {
        const step = document.getElementById(stepId);
        const inputs = step.querySelectorAll('[required]');
        let isValid = true;
        
        // Supprimer les anciens messages d'erreur
        step.querySelectorAll('.error-message').forEach(error => error.remove());
        step.querySelectorAll('.form-control.error').forEach(input => input.classList.remove('error'));
        
        for (let input of inputs) {
            if (!input.value.trim()) {
                this.showError(input, 'Ce champ est obligatoire');
                isValid = false;
                continue;
            }
            
            // Validation spécifique pour l'email
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    this.showError(input, 'Veuillez entrer une adresse email valide');
                    isValid = false;
                }
            }
            
            // Validation spécifique pour le téléphone (s'il est rempli)
            if (input.id === 'contact-phone' && input.value) {
                const phoneRegex = /^[0-9\s\-\(\)\.]+$/;
                if (!phoneRegex.test(input.value) || input.value.replace(/\D/g, '').length < 8) {
                    this.showError(input, 'Veuillez entrer un numéro de téléphone valide');
                    isValid = false;
                }
            }
        }
        
        // Validation spécifique pour l'étape 2 (message)
        if (stepId === 'contact-step2') {
            const message = document.getElementById('contact-message');
            if (message.value.length < 10) {
                this.showError(message, 'Votre message doit contenir au moins 10 caractères');
                isValid = false;
            }
            
            if (message.value.length > 1000) {
                this.showError(message, 'Votre message ne doit pas dépasser 1000 caractères');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    showError(input, message) {
        // Créer un message d'erreur
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        
        // Ajouter le message d'erreur après le champ
        input.parentNode.appendChild(errorDiv);
        
        // Marquer le champ comme erroné
        input.classList.add('error');
        
        // Focus sur le champ
        input.focus();
        
        // Supprimer l'erreur après 5 secondes ou quand l'utilisateur commence à taper
        const clearError = () => {
            errorDiv.remove();
            input.classList.remove('error');
            input.removeEventListener('input', clearError);
        };
        
        input.addEventListener('input', clearError);
        setTimeout(clearError, 5000);
    }
    
    updateCharCount() {
        const message = document.getElementById('contact-message');
        const charCount = document.getElementById('char-counter');
        const count = message.value.length;
        
        charCount.textContent = count;
        
        // Changer la couleur si proche de la limite
        if (count > 900) {
            charCount.style.color = 'var(--error-color)';
            charCount.style.fontWeight = 'bold';
        } else if (count > 700) {
            charCount.style.color = 'var(--accent-color)';
            charCount.style.fontWeight = 'bold';
        } else {
            charCount.style.color = 'var(--gray-medium)';
            charCount.style.fontWeight = 'normal';
        }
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
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const phone = document.getElementById('contact-phone').value;
        const subjectSelect = document.getElementById('contact-subject');
        const subjectText = subjectSelect.options[subjectSelect.selectedIndex].text;
        const message = document.getElementById('contact-message').value;
        
        // Mettre à jour le résumé
        document.getElementById('summary-name').textContent = name || '-';
        document.getElementById('summary-email').textContent = email || '-';
        document.getElementById('summary-phone').textContent = phone || '-';
        document.getElementById('summary-subject').textContent = subjectText || '-';
        document.getElementById('summary-message').textContent = message || '-';
    }
    
    handleSubmit(event) {
        event.preventDefault();
        
        // Valider la dernière étape
        if (!this.validateStep('contact-step3')) {
            return;
        }
        
        // Générer un numéro de référence
        const messageRef = this.generateMessageRef();
        
        // Afficher le numéro de référence
        document.getElementById('message-ref').textContent = messageRef;
        
        // Récupérer les données du formulaire
        const formData = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            phone: document.getElementById('contact-phone').value,
            subject: document.getElementById('contact-subject').value,
            message: document.getElementById('contact-message').value,
            newsletter: document.getElementById('contact-newsletter').checked,
            timestamp: new Date().toISOString(),
            reference: messageRef
        };
        
        // Simuler l'envoi
        this.sendContactMessage(formData)
            .then(() => {
                // Afficher le message de confirmation
                this.showConfirmation();
                
                // Envoyer une notification (simulation)
                this.showNotification('Message envoyé avec succès !');
            })
            .catch(error => {
                console.error('Erreur lors de l\'envoi du message:', error);
                this.showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
            });
    }
    
    generateMessageRef() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        
        return `MSG-${year}${month}${day}-${random}`;
    }
    
    async sendContactMessage(formData) {
        // Simulation d'envoi (remplacer par un appel fetch réel)
        console.log('Envoi du message:', formData);
        
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simuler un succès (dans un cas réel, vérifier la réponse du serveur)
                const success = Math.random() > 0.1; // 90% de chance de succès pour la simulation
                
                if (success) {
                    resolve();
                } else {
                    reject(new Error('Échec de l\'envoi du message'));
                }
            }, 1500);
        });
    }
    
    showConfirmation() {
        // Cacher le formulaire
        document.querySelector('.form-step.active').style.display = 'none';
        
        // Afficher le message de confirmation
        document.getElementById('contact-confirmation').style.display = 'block';
        
        // Faire défiler vers le message de confirmation
        document.getElementById('contact-confirmation').scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
    }
    
    showNotification(message, type = 'success') {
        // Créer une notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Styles pour la notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '1000';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '10px';
        notification.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.gap = '10px';
        notification.style.fontSize = '0.95rem';
        notification.style.fontWeight = '600';
        
        if (type === 'success') {
            notification.style.background = 'var(--success-color)';
            notification.style.color = 'white';
        } else {
            notification.style.background = 'var(--error-color)';
            notification.style.color = 'white';
        }
        
        // Ajouter la notification au body
        document.body.appendChild(notification);
        
        // Supprimer la notification après 5 secondes
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            notification.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
    }
    
    resetForm() {
        // Réinitialiser les champs du formulaire
        document.getElementById('contactForm').reset();
        
        // Réinitialiser le compteur de caractères
        this.updateCharCount();
        
        // Cacher le message de confirmation
        document.getElementById('contact-confirmation').style.display = 'none';
        
        // Réinitialiser les étapes
        document.querySelectorAll('.form-step').forEach(step => {
            step.style.display = '';
        });
        
        // Revenir à la première étape
        document.querySelector('.form-step.active')?.classList.remove('active');
        document.getElementById('contact-step1').classList.add('active');
        
        // Faire défiler vers le formulaire
        document.querySelector('.form-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Réinitialiser le résumé
        this.updateSummary();
    }
    
    setupFAQAnimations() {
        // Animation pour les cartes FAQ
        const faqCards = document.querySelectorAll('.faq-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        faqCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            observer.observe(card);
        });
        
        // Animation pour les cartes d'information
        const infoCards = document.querySelectorAll('.info-card');
        
        infoCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 300 * index);
        });
    }
}

// Initialiser le système de contact lorsque la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    new ContactSystem();
});