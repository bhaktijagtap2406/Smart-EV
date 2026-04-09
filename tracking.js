let map;
let vehicleMarker;
let vehiclePosition = { lat: 40.7128, lng: -74.0060 };  // Start position (e.g., New York City)
let vehicleSpeed = 0.001;  // Speed of vehicle (lat/lng change per interval)
let statusElement = document.getElementById('status');
let etaElement = document.getElementById('eta');

// Initialize the map and vehicle tracking
function initMap() {
    const initialCenter = { lat: 40.7128, lng: -74.0060 };  // Initial map center (New York City)

    // Create the map
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: initialCenter
    });

    // Initialize the vehicle marker
    vehicleMarker = new google.maps.Marker({
        position: vehiclePosition,
        map: map,
        title: 'Vehicle Location'
    });

    // Start tracking the vehicle
    updateVehiclePosition();
}

// Function to simulate vehicle movement and update map
function updateVehiclePosition() {
    // Update vehicle position
    vehiclePosition.lat += vehicleSpeed;
    vehiclePosition.lng += vehicleSpeed;

    // Move the marker to the new position
    vehicleMarker.setPosition(vehiclePosition);

    // Update the status and ETA
    statusElement.textContent = "Vehicle is on the way!";
    const eta = calculateETA(vehiclePosition);
    etaElement.textContent = eta;

    // Simulate real-time movement every 2 seconds
    setTimeout(updateVehiclePosition, 2000);
}

// Function to calculate estimated time of arrival (ETA)
function calculateETA(position) {
    // Simulate ETA calculation
    const etaMinutes = Math.floor(Math.random() * (30 - 5 + 1) + 5);  // Random ETA between 5 and 30 minutes
    return `${etaMinutes} minutes`;
}
