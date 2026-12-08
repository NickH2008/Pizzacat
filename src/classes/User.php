<?php

class User
{
    function register_user($user_name, $email, $password, $verifyPassword)
    {
        $db = new Database();

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return ["success" => false, "message" => "Invalid email address."];
        }

        if ($password !== $verifyPassword) {
            return ["success" => false, "message" => "Passwords do not match."];
        }

        $query = "SELECT * FROM pizzacat_user WHERE email = :email";
        $params = ['email' => $email];
        $existingUser = $db->read($query, $params);

        if (!empty($existingUser)) {
            return ["success" => false, "message" => "Email already exists."];
        }

        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        try {
            $query = "INSERT INTO pizzacat_user
                (user_name, email, password_hash, address, postcode, created_at, role)
                VALUES (:user_name, :email, :password_hash, :address, :postcode, NOW(), 'user')";

            $params = [
                'user_name' => $user_name,
                'email' => $email,
                'password_hash' => $hashedPassword,
                'address' => '',
                'postcode' => ''
            ];

            $db->save($query, $params);

            return ["success" => true, "message" => "User registered successfully."];
        } catch (Exception $e) {
            return ["success" => false, "message" => "Database error: " . $e->getMessage()];
        }
    }

    public function login_user($email, $password)
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_user WHERE email = :email";
        $existingUser = $db->read($query, ['email' => $email]);

        if (empty($existingUser)) {
            return ["success" => false, "message" => "Email does not exist."];
        }

        $user = $existingUser[0];
        $hashedPassword = $user['password_hash'] ?? '';

        if (!password_verify($password, $hashedPassword)) {
            return ["success" => false, "message" => "Incorrect password."];
        }

        return [
            "success" => true,
            "message" => "Login successful.",
            "user" => [
                "user_id" => $user['user_id'],
                "user_name" => $user['user_name'],
                "email" => $user['email'],
                "role" => $user['role']
            ]
        ];
    }

    public function get_all_users()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_user");
    }

    public function get_user_by_id($user_id)
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_user WHERE user_id = :user_id";
        return $db->read($query, ['user_id' => $user_id]);
    }

    public function search_users($search)
    {
        $db = new Database();

        $query = "
            SELECT *
            FROM pizzacat_user
            WHERE user_name LIKE :search_name
            OR user_id = :search_id
        ";

        $params = [
            'search_name' => '%' . $search . '%',
            'search_id' => is_numeric($search) ? intval($search) : -1
        ];

        return $db->read($query, $params);
    }

    public function update_user_info($user_id, $name, $address, $postcode)
    {
        $db = new Database();

        $sql = "UPDATE pizzacat_user
            SET user_name = :name,
                address = :address,
                postcode = :postcode
            WHERE user_id = :user_id";

        $params = [
            'name' => trim($name),
            'address' => trim($address),
            'postcode' => trim($postcode),
            'user_id' => intval($user_id)
        ];

        return $db->save($sql, $params);
    }

    public function change_password($user_id, $old_password, $new_password)
    {
        $db = new Database();

        $sql = "SELECT password_hash FROM pizzacat_user WHERE user_id = :user_id";
        $result = $db->read($sql, ['user_id' => intval($user_id)]);

        if (!$result) {
            return ['success' => false, 'message' => 'User not found'];
        }

        $currentHash = $result[0]['password_hash'];

        if (!password_verify($old_password, $currentHash)) {
            return ['success' => false, 'message' => 'Old password is incorrect'];
        }

        $newHash = password_hash($new_password, PASSWORD_DEFAULT);

        $sqlUpdate = "UPDATE pizzacat_user SET password_hash = :new_hash WHERE user_id = :user_id";

        $updated = $db->save($sqlUpdate, [
            'new_hash' => $newHash,
            'user_id' => intval($user_id)
        ]);

        if ($updated) {
            return ['success' => true, 'message' => 'Password updated successfully'];
        }

        return ['success' => false, 'message' => 'Failed to update password'];
    }

    public function get_email($user_id)
    {
        $db = new Database();
        $sql = "SELECT email FROM pizzacat_user WHERE user_id = :user_id";
        $result = $db->read($sql, ['user_id' => intval($user_id)]);

        return $result ? $result[0]['email'] : false;
    }

    public function update_email($user_id, $new_email)
    {
        $db = new Database();
        $sql = "UPDATE pizzacat_user SET email = :email WHERE user_id = :user_id";

        return $db->save($sql, [
            'email' => $new_email,
            'user_id' => intval($user_id)
        ]);
    }
}
