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
