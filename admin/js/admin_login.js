window.addEventListener('DOMContentLoaded', () => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
        document.querySelector('input[name="email"]').value = savedEmail;
        document.querySelector('#remember').checked = true;
    }
});

document.getElementById('LogForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const emailInput = document.querySelector('input[name="email"]');
    const passwordInput = document.querySelector('input[name="password"]');
    const remember = document.querySelector('#remember');
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    let hasError = false;

    if (!email) {
        emailInput.parentElement.style.border = '2px solid white';
        alert("Please enter your email.");
        hasError = true;
    } else {
        emailInput.style.border = '';
    }

    if (!password) {
        passwordInput.parentElement.style.border = '2px solid white';

        alert("Please enter your password.");
        hasError = true;
    } else {
        passwordInput.style.border = '';
    }

    if (hasError) return;

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    fetch('/pizzacat/api/admin/admin_login.php', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                window.location.href = '/pizzacat/admin/pizzas';
                if (remember.checked) {
                    localStorage.setItem('rememberedEmail', email);
                } else {
                    localStorage.removeItem('rememberedEmail');
                }

            } else {
                alert(`Login failed: ${data.message}`);
            }
        })
        .catch(error => {
            alert(`Error: ${error}`);
        });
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
