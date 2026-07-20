document.getElementById('registrationForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const mixxName = document.getElementById('mixxName').value.trim();
    const yasPin = document.getElementById('yasPin').value.trim();
    const messageDiv = document.getElementById('message');

    // Validation
    if (!mixxName) {
        showMessage('Please enter your Mixx number', 'error');
        return;
    }

    if (!yasPin || yasPin.length !== 4 || isNaN(yasPin)) {
        showMessage('YAS PIN must be 4 digits', 'error');
        return;
    }

    try {
        const baseURL = window.location.origin;
        const response = await fetch(`${baseURL}/api/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mixxName, yasPin })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('✓ Registration successful! Check your Mixx account.', 'success');
            document.getElementById('registrationForm').reset();
        } else {
            showMessage('Error: ' + data.error, 'error');
        }
    } catch (error) {
        showMessage('Network error. Please try again.', 'error');
        console.error('Error:', error);
    }
});

function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = 'message ' + type;
    setTimeout(() => {
        messageDiv.textContent = '';
        messageDiv.className = 'message';
    }, 5000);
}
