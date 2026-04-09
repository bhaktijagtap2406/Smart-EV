let map;
let startMarker, destinationMarker;
let startLatLng, destinationLatLng;
let autocompleteStart, autocompleteDestination;

// Initialize Google Map and Autocomplete
function initMap() {
    console.log("Initializing Google Map...");

    // Set the initial center of the map
    const initialCenter = { lat: 40.7128, lng: -74.0060 };  // Coordinates of New York City (use your location)

    // Create the map
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: initialCenter
    });

    // Initialize the Autocomplete feature for start and destination inputs
    autocompleteStart = new google.maps.places.Autocomplete(document.getElementById('start-location'));
    autocompleteDestination = new google.maps.places.Autocomplete(document.getElementById('destination'));

    // Add a listener to update the map when a place is selected
    autocompleteStart.addListener('place_changed', function() {
        const place = autocompleteStart.getPlace();
        if (place.geometry) {
            startLatLng = place.geometry.location;
            map.setCenter(startLatLng);
            if (!startMarker) {
                startMarker = new google.maps.Marker({
                    position: startLatLng,
                    map: map,
                    label: "Start"
                });
            } else {
                startMarker.setPosition(startLatLng);
            }
            document.getElementById('start-location').value = place.formatted_address;
        } else {
            console.log("Place details not found for start location.");
        }
    });
    

    autocompleteDestination.addListener('place_changed', function() {
        const place = autocompleteDestination.getPlace();
        if (place.geometry) {
            destinationLatLng = place.geometry.location;
            map.setCenter(destinationLatLng);
            if (!destinationMarker) {
                destinationMarker = new google.maps.Marker({
                    position: destinationLatLng,
                    map: map,
                    label: "Destination"
                });
            } else {
                destinationMarker.setPosition(destinationLatLng);
            }
            document.getElementById('destination').value = place.formatted_address;
        } else {
            console.log("Place details not found for destination.");
        }
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const rideForm = document.getElementById('ride-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    // Display Elements
    const pickupDisplay = document.getElementById('pickup-display');
    const destinationDisplay = document.getElementById('destination-display');
    const dateDisplay = document.getElementById('date-display');
    const timeDisplay = document.getElementById('time-display');

    // Handle Form Submission
    rideForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission

        // Get Form Values
        const pickup = document.getElementById('pickup').value;
        const destination = document.getElementById('destination').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;

        // Update Confirmation Message
        pickupDisplay.textContent = pickup;
        destinationDisplay.textContent = destination;
        dateDisplay.textContent = date;
        timeDisplay.textContent = time;

        // Show Confirmation Message
        confirmationMessage.classList.remove('hidden');

        // Optional: Reset the form
        rideForm.reset();
    });
});


// Handle form submission
document.getElementById('booking-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Check if start and destination are selected
    if (!startLatLng || !destinationLatLng) {
        alert("Please select both start and destination locations.");
        return;
    }

    // Hide the booking form
    document.querySelector('.booking-form').style.display = 'none';

    // Display confirmation message
    const confirmationMessage = document.getElementById('confirmation-message');
    confirmationMessage.style.display = 'block';

    // Fill in confirmation details
    document.getElementById('confirm-start').textContent = document.getElementById('start-location').value;
    document.getElementById('confirm-destination').textContent = document.getElementById('destination').value;
    document.getElementById('confirm-date').textContent = document.getElementById('date').value;
    document.getElementById('confirm-time').textContent = document.getElementById('time').value;
});
