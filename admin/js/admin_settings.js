
document.getElementById('changeInfoForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('input[name="name"]').value.trim();
    const address = document.querySelector('input[name="address"]').value.trim();
    const postcode = document.querySelector('input[name="postcode"]').value.trim();

    // Optional: simple validation
    if (!name || !address || !postcode) {
        alert('Please fill in all fields.');
        return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('address', address);
    formData.append('postcode', postcode);

    fetch('/pizzacat/api/public/update_user_info.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message || 'Update complete');
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                location.reload();
            }
        })
        .catch(err => {
            console.error('Error updating user info:', err);
            alert('An error occurred while updating your information.');
        });
});

document.getElementById('changePasswordForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get values
    const oldPassword = document.querySelector('input[name="old_password"]').value;
    const newPassword = document.querySelector('input[name="new_password"]').value;
    const confirmNewPassword = document.querySelector('input[name="confirm_new_password"]').value;

    // Basic validation
    if (newPassword !== confirmNewPassword) {
        alert("New passwords do not match.");
        return;
    }

    // Build FormData manually
    const formData = new FormData();
    formData.append('old_password', oldPassword);
    formData.append('new_password', newPassword);
    formData.append('confirm_new_password', confirmNewPassword);

    fetch('/pizzacat/api/public/change_password.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message || 'Password changed successfully.');
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                // Optional: reset form
                document.getElementById('changePasswordForm').reset();
            }else {
                console.error('Error:', data);
            }
        })
        .catch(err => {
            console.error('Error changing password:', err);
            alert('An error occurred while changing your password.');
        });
});
document.getElementById('changeEmailForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const oldEmail = document.querySelector('input[name="old_email"]').value.trim();
    const newEmail = document.querySelector('input[name="new_email"]').value.trim();

    if (!oldEmail || !newEmail) {
        alert('Please fill in both old and new email.');
        return;
    }

    // Basic email format validation (optional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(oldEmail) || !emailRegex.test(newEmail)) {
        alert('Please enter valid email addresses.');
        return;
    }

    const formData = new FormData();
    formData.append('old_email', oldEmail);
    formData.append('new_email', newEmail);

    fetch('/pizzacat/api/public/change_email.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            if (data.success) {
                document.getElementById('infoModal').style.display = 'none';
                document.getElementById('changeEmailForm').reset();
            }else {
                console.error('Error:', data);
            }
        })
        .catch(err => {
            console.error('Error changing email:', err);
            alert('An error occurred while changing your email.');
        });
});

