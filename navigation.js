document.addEventListener('DOMContentLoaded', () => {
    // Simulated CO2 Tracker
    let co2Counter = document.getElementById('co2-counter');
    let savedCO2 = 12345; // Starting number
    setInterval(() => {
        savedCO2 += Math.floor(Math.random() * 10);
        co2Counter.textContent = savedCO2.toLocaleString();
    }, 1000);

    // Search Button Alert
    document.getElementById('search-btn').addEventListener('click', () => {
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;
        const date = document.getElementById('date').value;
        if (from && to && date) {
            alert(`Searching for buses from ${from} to ${to} on ${date}.`);
        } else {
            alert('Please fill out all fields.');
        }
    });
});
