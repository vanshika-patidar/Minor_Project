// Vitamin database with information (same as in symptoms.html)
const vitaminDatabase = {
    'A': {
        name: 'Vitamin A',
        description: 'Essential for vision, immune function, and cellular communication.',
        foodSources: ['Sweet potatoes', 'Carrots', 'Spinach', 'Liver', 'Eggs'],
        pageLink: 'vitaminA.html',
        symptoms: ['night blindness', 'dry eyes', 'dry skin', 'frequent throat infections', 'slow wound healing', 'vision problems']
    },
    'B1': {
        name: 'Vitamin B1 (Thiamine)',
        description: 'Helps convert nutrients into energy and is essential for nerve, muscle, and heart function.',
        foodSources: ['Whole grains', 'Pork', 'Beans', 'Nuts', 'Seeds'],
        pageLink: 'vitaminB1.html',
        symptoms: ['fatigue', 'irritability', 'poor memory', 'loss of appetite']
    },
    'B2': {
        name: 'Vitamin B2 (Riboflavin)',
        description: 'Important for growth, red blood cell production, and releasing energy from carbohydrates.',
        foodSources: ['Milk', 'Eggs', 'Green vegetables', 'Meat', 'Mushrooms'],
        pageLink: 'vitaminB2.html',
        symptoms: ['sore throat', 'swollen tongue', 'cracked lips', 'fatigue']
    },
    'B3': {
        name: 'Vitamin B3 (Niacin)',
        description: 'Helps convert food into energy and maintains healthy skin, nervous system, and digestive system.',
        foodSources: ['Meat', 'Fish', 'Peanuts', 'Mushrooms', 'Green peas'],
        pageLink: 'vitaminB3.html',
        symptoms: ['skin rash', 'diarrhea', 'fatigue', 'swollen tongue', 'cracked lips']
    },
    'B5': {
        name: 'Vitamin B5 (Pantothenic Acid)',
        description: 'Necessary for making blood cells and converting food into energy.',
        foodSources: ['Meat', 'Broccoli', 'Avocados', 'Whole grains', 'Yogurt'],
        pageLink: 'vitaminB5.html',
        symptoms: ['fatigue', 'headache', 'insomnia']
    },
    'B6': {
        name: 'Vitamin B6 (Pyridoxine)',
        description: 'Important for brain development and function, and helps the body make serotonin and norepinephrine.',
        foodSources: ['Poultry', 'Fish', 'Potatoes', 'Bananas', 'Chickpeas'],
        pageLink: 'vitaminB6.html',
        symptoms: ['confusion', 'depression', 'irritability', 'fatigue', 'swollen tongue', 'cracked lips', 'loss of appetite', 'headache']
    },
    'B7': {
        name: 'Vitamin B7 (Biotin)',
        description: 'Helps metabolize fats, carbohydrates, and proteins, and is important for healthy hair, skin, and nails.',
        foodSources: ['Eggs', 'Nuts', 'Seeds', 'Sweet potatoes', 'Avocados'],
        pageLink: 'vitaminB7.html',
        symptoms: ['hair loss', 'brittle nails', 'skin rash', 'dry skin']
    },
    'B9': {
        name: 'Vitamin B9 (Folate/Folic Acid)',
        description: 'Crucial for cell division and DNA synthesis, particularly important during pregnancy.',
        foodSources: ['Leafy greens', 'Citrus fruits', 'Beans', 'Peas', 'Lentils'],
        pageLink: 'vitaminB9.html',
        symptoms: ['weakness', 'shortness of breath', 'fatigue', 'swollen tongue', 'headache', 'depression']
    },
    'B12': {
        name: 'Vitamin B12 (Cobalamin)',
        description: 'Essential for nerve tissue health, brain function, and red blood cell production.',
        foodSources: ['Meat', 'Fish', 'Dairy', 'Eggs', 'Fortified cereals'],
        pageLink: 'vitaminB12.html',
        symptoms: ['numbness or tingling', 'balance problems', 'fatigue', 'weakness', 'shortness of breath', 'diarrhea', 'confusion', 'poor memory', 'depression', 'loss of appetite', 'swollen tongue']
    },
    'C': {
        name: 'Vitamin C',
        description: 'Important for immune function, collagen production, and acts as an antioxidant.',
        foodSources: ['Citrus fruits', 'Strawberries', 'Bell peppers', 'Broccoli', 'Kiwi'],
        pageLink: 'vitaminC.html',
        symptoms: ['bleeding gums', 'easy bruising', 'slow wound healing', 'fatigue', 'weakness']
    },
    'D': {
        name: 'Vitamin D',
        description: 'Helps the body absorb calcium and is essential for bone health and immune function.',
        foodSources: ['Fatty fish', 'Egg yolks', 'Fortified milk', 'Mushrooms', 'Sunlight exposure'],
        pageLink: 'vitaminD.html',
        symptoms: ['bone pain', 'muscle weakness', 'fatigue', 'hair loss', 'depression', 'insomnia', 'headache']
    },
    'E': {
        name: 'Vitamin E',
        description: 'Acts as an antioxidant, protecting cells from damage and supporting immune function.',
        foodSources: ['Nuts', 'Seeds', 'Vegetable oils', 'Spinach', 'Broccoli'],
        pageLink: 'vitaminE.html',
        symptoms: ['muscle weakness', 'vision problems']
    },
    'K': {
        name: 'Vitamin K',
        description: 'Essential for blood clotting and bone health.',
        foodSources: ['Leafy greens', 'Broccoli', 'Brussels sprouts', 'Cabbage', 'Soybeans'],
        pageLink: 'vitaminK.html',
        symptoms: ['excessive bleeding', 'blood in urine', 'easy bruising']
    }
};

// Function to handle search functionality
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (!searchInput || !searchBtn) return;
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;
        
        // Check if it's a direct vitamin search
        const directVitaminMatch = findDirectVitaminMatch(query);
        if (directVitaminMatch) {
            window.location.href = directVitaminMatch;
            return;
        }
        
        // Check if it's a symptom search
        const matchedVitamins = findVitaminsBySymptom(query);
        if (matchedVitamins.length > 0) {
            // Redirect to symptoms page with query parameter
            window.location.href = `symptoms.html?search=${encodeURIComponent(query)}`;
            return;
        }
        
        // No matches found
        alert('No vitamins or symptoms found matching your search. Please try a different term.');
    }
    
    function findDirectVitaminMatch(query) {
        // Check for direct vitamin name matches
        for (const key in vitaminDatabase) {
            const vitamin = vitaminDatabase[key];
            const vitaminName = vitamin.name.toLowerCase();
            
            if (vitaminName.includes(query)) {
                return vitamin.pageLink;
            }
        }
        return null;
    }
    
    function findVitaminsBySymptom(query) {
        const matches = [];
        
        for (const key in vitaminDatabase) {
            const vitamin = vitaminDatabase[key];
            
            // Check if any symptom contains the search query
            if (vitamin.symptoms && vitamin.symptoms.some(symptom => symptom.includes(query))) {
                matches.push({
                    key: key,
                    vitamin: vitamin
                });
            }
        }
        
        return matches;
    }
}

// Function to handle search results on the symptoms page
function handleSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    if (!searchQuery) return;
    
    // Find matching vitamins based on the search query
    const matchedVitamins = {};
    
    for (const key in vitaminDatabase) {
        const vitamin = vitaminDatabase[key];
        
        // Check if any symptom contains the search query
        if (vitamin.symptoms && vitamin.symptoms.some(symptom => symptom.includes(searchQuery.toLowerCase()))) {
            matchedVitamins[key] = vitamin;
        }
    }
    
    // Display results
    displaySearchResults(searchQuery, matchedVitamins);
}

// Function to display search results
function displaySearchResults(query, matchedVitamins) {
    const resultsContainer = document.getElementById('results');
    const vitaminResultsContainer = document.getElementById('vitamin-results');
    
    if (!resultsContainer || !vitaminResultsContainer) return;
    
    // Save search to history if user is logged in and userProfile is available
    if (window.userProfile && window.userProfile.saveSearch) {
        window.userProfile.saveSearch(query);
    }
    
    // Update header to show search query
    const symptomHeader = document.querySelector('.symptom-header h2 ');
    if (symptomHeader) {
        symptomHeader.textContent = `Search Results for: "${query}"`;
    }
    
    // Hide the symptom form
    const symptomForm = document.querySelector('.symptom-form');
    if (symptomForm) {
        symptomForm.style.display = 'none';
    }
    
    // Show results section
    resultsContainer.style.display = 'block';
    
    // Clear previous results
    vitaminResultsContainer.innerHTML = '';
    
    // Check if we have any matches
    const vitaminKeys = Object.keys(matchedVitamins);
    
    if (vitaminKeys.length === 0) {
        vitaminResultsContainer.innerHTML = `<p>No vitamin deficiencies found matching "${query}". Please try a different search term.</p>`;
        return;
    }
    
    // Display each matched vitamin
    vitaminKeys.forEach(key => {
        const vitamin = matchedVitamins[key];
        
        const resultHTML = `
            <div class="vitamin-result">
                <h4>${vitamin.name}</h4>
                <p>${vitamin.description}</p>
                <p><strong>Related Symptoms:</strong> ${vitamin.symptoms.join(', ')}</p>
                <p><strong>Food Sources:</strong></p>
                <div class="food-sources">
                    ${vitamin.foodSources.map(food => `<span class="food-item">${food}</span>`).join('')}
                </div>
                <a href="${vitamin.pageLink}" class="vitamin-link">Learn more about ${vitamin.name}</a>
            </div>
        `;
        
        vitaminResultsContainer.innerHTML += resultHTML;
    });
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    handleSearch();
    handleSearchResults();
});