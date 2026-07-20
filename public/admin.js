let isAuthenticated = false;

function login() {
    const password = document.getElementById('adminPassword').value;
    const errorDiv = document.getElementById('loginError');

    if (!password) {
        errorDiv.textContent = 'Please enter a password';
        return;
    }

    // Store password in session for API calls
    sessionStorage.setItem('adminPassword', password);

    // Fetch entries to verify password
    const baseURL = window.location.origin;
    fetch(`${baseURL}/api/entries?password=${encodeURIComponent(password)}`)
        .then(res => {
            if (res.ok) {
                isAuthenticated = true;
                document.getElementById('loginForm').style.display = 'none';
                document.getElementById('adminPanel').style.display = 'block';
                loadEntries();
            } else {
                errorDiv.textContent = 'Invalid password';
                sessionStorage.removeItem('adminPassword');
            }
        })
        .catch(err => {
            errorDiv.textContent = 'Error connecting to server';
            console.error(err);
        });
}

function logout() {
    isAuthenticated = false;
    sessionStorage.removeItem('adminPassword');
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminPassword').value = '';
    document.getElementById('loginError').textContent = '';
}

function loadEntries() {
    const password = sessionStorage.getItem('adminPassword');
    const baseURL = window.location.origin;

    fetch(`${baseURL}/api/entries?password=${encodeURIComponent(password)}`)
        .then(res => res.json())
        .then(entries => {
            document.getElementById('totalEntries').textContent = entries.length;

            const entriesList = document.getElementById('entriesList');
            if (entries.length === 0) {
                entriesList.innerHTML = '<p class="no-entries">No entries yet</p>';
                return;
            }

            entriesList.innerHTML = entries.map(entry => `
                <div class="entry-card">
                    <div class="entry-header">
                        <h3>${entry.mixxName}</h3>
                        <span class="entry-date">${new Date(entry.timestamp).toLocaleDateString()}</span>
                    </div>
                    <div class="entry-body">
                        <p><strong>Mixx Name:</strong> ${entry.mixxName}</p>
                        <p><strong>YAS PIN:</strong> ${entry.yasPin}</p>
                        <p><strong>Submitted:</strong> ${new Date(entry.timestamp).toLocaleString()}</p>
                    </div>
                    <div class="entry-footer">
                        <button onclick="deleteEntry(${entry.id})" class="delete-btn">Delete</button>
                    </div>
                </div>
            `).join('');
        })
        .catch(err => {
            console.error('Error loading entries:', err);
            document.getElementById('entriesList').innerHTML = '<p class="error">Error loading entries</p>';
        });
}

function deleteEntry(id) {
    if (!confirm('Are you sure you want to delete this entry?')) return;

    const password = sessionStorage.getItem('adminPassword');
    const baseURL = window.location.origin;

    fetch(`${baseURL}/api/entries?id=${id}&password=${encodeURIComponent(password)}`, {
        method: 'DELETE'
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                loadEntries();
            } else {
                alert('Error deleting entry');
            }
        })
        .catch(err => console.error('Error:', err));
}

// Allow Enter key to login
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !isAuthenticated) {
        login();
    }
});
