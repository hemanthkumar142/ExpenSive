// Property page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!isUserLoggedIn()) {
        window.location.href = 'index.html?from_url=' + encodeURIComponent(window.location.href);
    }

    // Get property name from URL or use default
    const urlParams = new URLSearchParams(window.location.search);
    const propertyName = urlParams.get('property') || 'canyon';
    
    loadPropertyData(propertyName);

    // Handle gallery thumbnail clicks
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            document.getElementById('mainImage').src = this.src;
        });
    });

    // Handle contact button
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            alert('Contact agent feature would be implemented here');
        });
    }
});

function loadPropertyData(propertyName) {
    // Sample property data
    const properties = {
        canyon: {
            name: 'Canyon Vista',
            type: 'Luxury Estate',
            price: '$5,000,000',
            bedrooms: 5,
            bathrooms: 4,
            squareFeet: '8,500 sq ft',
            description: 'Discover the epitome of luxury living in this stunning Canyon Vista estate. Perched on a hillside with breathtaking views, this architectural masterpiece combines modern design with timeless elegance. Every room has been meticulously designed to offer panoramic views of the valley below.',
            amenities: ['Infinity Pool', 'Home Theater', 'Wine Cellar', 'Spa', 'Gym', 'Smart Home System', 'Guest House', 'Tennis Court']
        },
        beachfront: {
            name: 'Beachfront Paradise',
            type: 'Waterfront Property',
            price: '$8,500,000',
            bedrooms: 6,
            bathrooms: 5,
            squareFeet: '10,200 sq ft',
            description: 'Experience oceanfront living at its finest with direct beach access. This stunning beachfront property offers pristine views of the Pacific Ocean and is perfect for those seeking a luxury coastal lifestyle.',
            amenities: ['Private Beach Access', 'Infinity Pool', 'Spa', 'Cinema', 'Wine Cellar', 'Gym', 'Sauna', 'Boat Dock']
        },
        penthouse: {
            name: 'Downtown Penthouse',
            type: 'Urban Luxury',
            price: '$3,500,000',
            bedrooms: 3,
            bathrooms: 3,
            squareFeet: '5,500 sq ft',
            description: 'Located in the heart of the city, this penthouse offers stunning skyline views and modern urban living. With floor-to-ceiling windows and an open layout, this is the perfect residence for the urban professional.',
            amenities: ['Rooftop Terrace', 'Concierge', 'Smart Home System', 'Wine Cellar', 'Gym', 'Valet Parking', 'Movie Theater']
        }
    };

    // Get property data or use default
    const property = properties[propertyName.toLowerCase()] || properties.canyon;

    // Update page content
    document.getElementById('propertyName').textContent = property.name;
    document.getElementById('propertyType').textContent = property.type;
    document.getElementById('propertyPrice').textContent = property.price;
    document.getElementById('bedrooms').textContent = property.bedrooms;
    document.getElementById('bathrooms').textContent = property.bathrooms;
    document.getElementById('squareFeet').textContent = property.squareFeet;
    document.getElementById('propertyDescription').textContent = property.description;

    // Update amenities list
    const amenitiesList = document.getElementById('amenities');
    amenitiesList.innerHTML = '';
    property.amenities.forEach(amenity => {
        const li = document.createElement('li');
        li.textContent = amenity;
        amenitiesList.appendChild(li);
    });
}

// Auth functions from auth.js
function isUserLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
