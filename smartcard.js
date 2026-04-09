document.addEventListener('DOMContentLoaded', () => {
    const subscriptionForm = document.getElementById('subscription-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    subscriptionForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission
        confirmationMessage.classList.remove('hidden'); // Show confirmation message
        subscriptionForm.classList.add('hidden'); // Hide the form

        // Optional: Reset form fields
        subscriptionForm.reset();
    });

    window.scrollToSubscription = () => {
        document.getElementById('subscribe').scrollIntoView({ behavior: 'smooth' });
    };
});
