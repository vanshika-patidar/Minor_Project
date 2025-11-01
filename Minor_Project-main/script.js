// Background Image Changer
const backgroundContainer = document.querySelector('.background-container');
const backgroundImages = [
    'https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80', // Fruits and vegetables
    'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80', // Healthy food
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80', // Colorful salad
    'https://images.unsplash.com/photo-1494390248081-4e521a5940db?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80', // Healthy breakfast
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80'  // Nuts and seeds
];

// Rotating Slogans
const slogans = [
    "Let Food Be Your Medicine – Natural Cures for Vitamin Deficiencies!", 
    "Discover the Power of Food to Heal Your Body!", 
    "Say Goodbye to Medicines, and Hello to Balanced Diets!", 
    "Boost Your Health Naturally – No Pills Needed!", 
    "Nourish Your Body, Elevate Your Life!", 
    "Unlock the Secrets of Optimal Nutrition!"
];

// Set initial background and slogan
let currentBgIndex = 0;
let currentSloganIndex = 0;
const sloganElement = document.querySelector('.slogan');
const sloganContainer = document.getElementById('slogan-container');

backgroundContainer.style.backgroundImage = `url(${backgroundImages[currentBgIndex]})`;

// Change background every 10 seconds
function changeBackground() {
    currentBgIndex = (currentBgIndex + 1) % backgroundImages.length;
    backgroundContainer.style.backgroundImage = `url(${backgroundImages[currentBgIndex]})`;
}

// Change slogan every 5 seconds
function changeSlogan() {
    // Fade out
    sloganElement.style.opacity = 0;
    
    setTimeout(() => {
        // Change text
        currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
        sloganElement.textContent = slogans[currentSloganIndex];
        
        // Fade in
        sloganElement.style.opacity = 1;
    }, 500); // Wait for fade out to complete
}

setInterval(changeBackground, 10000);
setInterval(changeSlogan, 5000);

// Category Cards Click Event
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const categoryId = card.id;
        // Redirect to the corresponding HTML page for each nutrient category
        window.location.href = `${categoryId}.html`;
    });
});


// Search Functionality is handled by search.js
// This ensures there's no conflict between multiple search implementations
// The search.js file provides more comprehensive search functionality
// that can search for both vitamin names and symptoms

// AI Feature Buttons
const featureButtons = document.querySelectorAll('.feature-btn');

featureButtons.forEach(button => {
    button.addEventListener('click', () => {
        const featureTitle = button.previousElementSibling.previousElementSibling.textContent;
        // For now, just alert the feature name. In a real implementation, this would open the feature
        alert(`You clicked on ${featureTitle}. This feature would be implemented with AI integration.`);
    });
});

// Create folders for images and other pages
document.addEventListener('DOMContentLoaded', () => {
    console.log('NutriGuide website loaded successfully!');
    
    // This is where we would initialize any additional functionality
    // For a real implementation, we would create separate JS files for:
    // 1. AI symptom analysis
    // 2. Report scanner
    // 3. Diet plan generator
    // 4. User authentication
    // 5. Database interactions
});