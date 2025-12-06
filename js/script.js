// Configuration
const PRICE_PER_GLASS = 0.60;

// Application state
let totalRaised = 0;
let selectedGlasses = 0;

// DOM elements
const donationCards = document.querySelectorAll('.donation-card');
const customGlassesInput = document.getElementById('customVasos');
const customAmountEl = document.getElementById('customAmount');
const donateButton = document.getElementById('donateButton');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalMessage = document.getElementById('modalMessage');
const closeModal = document.querySelector('.close-modal');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Load data from localStorage
    loadData();
    
    // Setup event listeners
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Donation cards
    donationCards.forEach(card => {
        card.addEventListener('click', () => {
            const glasses = parseInt(card.dataset.vasos);
            selectDonationCard(card, glasses);
        });
    });
    
    // Custom input
    customGlassesInput.addEventListener('input', (e) => {
        const glasses = parseInt(e.target.value) || 0;
        if (glasses > 0) {
            // Deselect cards
            donationCards.forEach(c => c.classList.remove('selected'));
            selectedGlasses = glasses;
            updateCustomAmount(glasses);
        }
    });
    
    // Donate button
    donateButton.addEventListener('click', handleDonation);
    
    // Close modal
    closeModalBtn.addEventListener('click', () => {
        successModal.style.display = 'none';
    });
    
    closeModal.addEventListener('click', () => {
        successModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // Smooth scroll for indicator
    document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
        document.querySelector('.about-section')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Select donation card
function selectDonationCard(card, glasses) {
    // Remove selection from all cards
    donationCards.forEach(c => c.classList.remove('selected'));
    
    // Select clicked card
    card.classList.add('selected');
    
    // Clear custom input
    customGlassesInput.value = '';
    customAmountEl.textContent = '$0.00';
    
    // Update selected glasses
    selectedGlasses = glasses;
}

// Update custom amount
function updateCustomAmount(glasses) {
    const amount = glasses * PRICE_PER_GLASS;
    customAmountEl.textContent = `$${amount.toFixed(2)}`;
}

// Handle donation
function handleDonation() {
    if (selectedGlasses === 0) {
        // If no selection, use custom input
        const glassesInput = parseInt(customGlassesInput.value) || 0;
        if (glassesInput === 0) {
            alert('Please select a number of glasses or enter a custom amount.');
            return;
        }
        selectedGlasses = glassesInput;
    }
    
    // Update total
    const donationAmount = selectedGlasses * PRICE_PER_GLASS;
    totalRaised += donationAmount;
    
    // Save to localStorage
    saveData();
    
    // Show success modal
    showSuccessModal(selectedGlasses);
    
    // Reset selection
    selectedGlasses = 0;
    donationCards.forEach(c => c.classList.remove('selected'));
    customGlassesInput.value = '';
    customAmountEl.textContent = '$0.00';
}

// Show success modal
function showSuccessModal(glasses) {
    const amount = glasses * PRICE_PER_GLASS;
    const glassText = glasses === 1 ? 'glass' : 'glasses';
    modalMessage.textContent = `You've donated ${glasses} ${glassText} for a total of $${amount.toFixed(2)}. Thank you for your generosity and for strengthening our community!`;
    successModal.style.display = 'block';
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('morirSonando_totalRaised', totalRaised.toString());
}

// Load data from localStorage
function loadData() {
    const savedRaised = localStorage.getItem('morirSonando_totalRaised');
    
    if (savedRaised) {
        totalRaised = parseFloat(savedRaised);
    }
}

// Parallax effect on hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation (excluding about-section to keep it static)
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.impact-card, .donation-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Keep about-section static - no animations
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        aboutSection.style.opacity = '1';
        aboutSection.style.transform = 'none';
    }
});
