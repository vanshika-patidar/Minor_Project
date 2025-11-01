// User Profile Management

let searchHistory = [];

// Initialize user profile when page loads
document.addEventListener('DOMContentLoaded', initializeUserProfile);

async function initializeUserProfile() {
    try {
        const response = await fetch('/api/user');
        
        if (response.ok) {
            const userData = await response.json();
            createUserProfileButton(userData);
            loadSearchHistory();
        } else {
            // User not authenticated, don't show profile button
            console.log('User not authenticated');
        }
    } catch (error) {
        console.error('Error checking authentication:', error);
    }
}

// Create the user profile button in the header
function createUserProfileButton(userData) {
    const nav = document.querySelector('nav ul');
    
    if (!nav) return;
    
    // Check if profile button already exists
    if (document.getElementById('user-profile-container')) return;
    
    // Create profile container
    const profileContainer = document.createElement('li');
    profileContainer.id = 'user-profile-container';
    profileContainer.className = 'user-profile-container';
    
    // Create profile button
    const profileButton = document.createElement('button');
    profileButton.id = 'user-profile-btn';
    profileButton.className = 'user-profile-btn';
    profileButton.textContent = userData.username;
    
    // Create dropdown menu
    const dropdownMenu = document.createElement('div');
    dropdownMenu.className = 'profile-dropdown';
    dropdownMenu.innerHTML = `
        <ul>
            <li><a href="#" id="search-history-btn">Search History</a></li>
            <li><a href="#" id="diet-plan-btn">Diet Plan</a></li>
            <li><a href="#" id="logout-btn">Logout</a></li>
        </ul>
    `;
    
    // Append elements
    profileContainer.appendChild(profileButton);
    profileContainer.appendChild(dropdownMenu);
    nav.appendChild(profileContainer);
    
    // Add event listeners
    profileButton.addEventListener('click', toggleDropdown);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    document.getElementById('search-history-btn').addEventListener('click', showSearchHistory);
    document.getElementById('diet-plan-btn').addEventListener('click', showDietPlan);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        if (!profileContainer.contains(event.target)) {
            dropdownMenu.classList.remove('show');
        }
    });
}

// Toggle dropdown menu
function toggleDropdown(event) {
    event.stopPropagation();
    const dropdown = document.querySelector('.profile-dropdown');
    dropdown.classList.toggle('show');
}

// Handle logout
async function handleLogout(event) {
    event.preventDefault();
    
    try {
        const response = await fetch('/api/logout');
        
        if (response.ok) {
            // Redirect to login page
            window.location.href = 'login.html';
        } else {
            console.error('Logout failed');
        }
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// Save search to history
async function saveSearch(query) {
    try {
        // Save to server if authenticated
        const response = await fetch('/api/search-history', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ query })
        });
        
        if (response.ok) {
            console.log('Search saved to server');
        } else {
            // If server save fails, save to localStorage as fallback
            saveToLocalStorage(query);
        }
    } catch (error) {
        console.error('Error saving search:', error);
        // Fallback to localStorage if server request fails
        saveToLocalStorage(query);
    }
}

// Save to localStorage as fallback
function saveToLocalStorage(query) {
    // Get existing history from localStorage
    loadSearchHistory();
    
    // Add new search with timestamp
    const searchItem = {
        query: query,
        timestamp: new Date().toLocaleString()
    };
    
    // Add to beginning of array
    searchHistory.unshift(searchItem);
    
    // Keep only the last 20 searches
    if (searchHistory.length > 20) {
        searchHistory = searchHistory.slice(0, 20);
    }
    
    // Save to localStorage
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
}

// Load search history from server or localStorage
async function loadSearchHistory() {
    try {
        // Try to get from server first
        const response = await fetch('/api/search-history');
        
        if (response.ok) {
            const serverHistory = await response.json();
            searchHistory = serverHistory.map(item => ({
                query: item.query,
                timestamp: new Date(item.timestamp).toLocaleString()
            }));
        } else {
            // Fallback to localStorage
            loadFromLocalStorage();
        }
    } catch (error) {
        console.error('Error loading search history:', error);
        // Fallback to localStorage
        loadFromLocalStorage();
    }
}

// Load from localStorage as fallback
function loadFromLocalStorage() {
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
        searchHistory = JSON.parse(savedHistory);
    }
}

// Show search history popup
async function showSearchHistory(event) {
    event.preventDefault();
    
    // Close dropdown
    document.querySelector('.profile-dropdown').classList.remove('show');
    
    // Create popup container if it doesn't exist
    let popup = document.getElementById('search-history-popup');
    
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'search-history-popup';
        popup.className = 'popup';
        document.body.appendChild(popup);
    }
    
    // Show loading indicator
    popup.innerHTML = `
        <div class="popup-content">
            <div class="popup-header">
                <h3>Search History</h3>
                <span class="close-popup">&times;</span>
            </div>
            <div class="popup-body">
                <p>Loading search history...</p>
            </div>
        </div>
    `;
    popup.style.display = 'block';
    
    // Add close event
    document.querySelector('.close-popup').addEventListener('click', () => {
        popup.style.display = 'none';
    });
    
    // Load latest history
    await loadSearchHistory();
    
    // Generate popup content
    let popupContent = `
        <div class="popup-content">
            <div class="popup-header">
                <h3>Search History</h3>
                <span class="close-popup">&times;</span>
            </div>
            <div class="popup-body">
    `;
    
    if (searchHistory.length === 0) {
        popupContent += '<p>No search history found.</p>';
    } else {
        popupContent += '<ul class="search-history-list">';
        searchHistory.forEach(item => {
            popupContent += `
                <li>
                    <span class="search-query">${item.query}</span>
                    <span class="search-timestamp">${item.timestamp}</span>
                </li>
            `;
        });
        popupContent += '</ul>';
    }
    
    popupContent += `
            </div>
        </div>
    `;
    
    popup.innerHTML = popupContent;
    popup.style.display = 'block';
    
    // Add close event
    document.querySelector('.close-popup').addEventListener('click', () => {
        popup.style.display = 'none';
    });
    
    // Close when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.style.display = 'none';
        }
    });
}

// Show diet plan placeholder
function showDietPlan(event) {
    event.preventDefault();
    
    // Close dropdown
    document.querySelector('.profile-dropdown').classList.remove('show');
    
    alert('Diet Plan feature coming soon!');
}

// Export functions to be used in search.js
window.userProfile = {
    saveSearch: saveSearch
};