// Registration handler
document.getElementById('SignForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.querySelector('input[name="email"]').value.trim();
    const password = document.querySelector('input[name="password"]').value;
    const verifyPassword = document.querySelector('input[name="verifyPassword"]').value;

    // Basic input validation
    if (!email || !password || !verifyPassword) {
        return alert('Please fill out all fields.');
    }
    if (password !== verifyPassword) {
        return alert('Passwords do not match.');
    }

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    formData.append('verifyPassword', verifyPassword);

    try {
        const response = await
            fetch('/pizzacat/api/public/register_user.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            window.location.href = '/pizzacat/index';
        } else {
            alert('Registration failed: ' + (data.message || 'Unknown error'));
        }
    } catch (error) {
        console.error(error);
        alert('An error occurred while registering. Please try again.');
    }
});

// Login handler
document.getElementById('LogForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.querySelector('input[name="LogEmail"]').value.trim();
    const password = document.querySelector('input[name="LogPassword"]').value;

    if (!email || !password) {
        return alert('Please enter your email and password.');
    }

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    try {
        const response = await fetch('/pizzacat/api/public/login_user.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            window.location.href = '/pizzacat/index';
        } else {
            alert('Login failed: ' + (data.message || 'Invalid credentials'));
        }
    } catch (error) {
        console.error(error);
        alert('An error occurred during login. Please try again.');
    }
});

function alert(message) {
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();


    const alertDiv = document.createElement('div');
    alertDiv.className = 'custom-alert';
    alertDiv.textContent = message;


    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '50px';
    alertDiv.style.left = '50%';
    alertDiv.style.transform = 'translateX(-50%)';
    alertDiv.style.backgroundColor = 'var(--main-red)';
    alertDiv.style.color = '#fff';
    alertDiv.style.padding = '15px 30px';
    alertDiv.style.borderRadius = '5px';
    alertDiv.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.fontSize = '16px';
    alertDiv.style.fontFamily = 'var(--logo-font)';


    document.body.appendChild(alertDiv);


    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
