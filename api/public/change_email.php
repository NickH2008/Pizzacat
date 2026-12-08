<?php

session_start();
header('Content-Type: application/json');

require __DIR__ . '/../../autoloader.php';

$user_id = $_SESSION['user_id'] ?? null;
if (!$user_id) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}


$old_email = trim($_POST['old_email'] ?? '');
$new_email = trim($_POST['new_email'] ?? '');

if ($old_email === '' || $new_email === '') {
    echo json_encode(['success' => false, 'message' => 'Both old and new email are required.']);
    exit;
}

// Optional: basic email format validation here or rely on frontend
if (!filter_var($old_email, FILTER_VALIDATE_EMAIL) || !filter_var($new_email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email format.']);
    exit;
}

try {
    $user = new User();

    // 1. Verify old email matches the user record
    $currentEmail = $user->get_email($user_id);
    if (!$currentEmail) {
        echo json_encode(['success' => false, 'message' => 'User not found.']);
        exit;
    }

    if (strtolower($old_email) !== strtolower($currentEmail)) {
        echo json_encode(['success' => false, 'message' => 'Old email does not match our records.']);
        exit;
    }

    // 2. Update to new email
    $updated = $user->update_email($user_id, $new_email);

    if ($updated) {
        echo json_encode(['success' => true, 'message' => 'Email updated successfully.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to update email.']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
