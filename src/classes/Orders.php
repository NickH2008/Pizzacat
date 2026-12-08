<?php

class Orders
{
    public function get_all_orders_with_pizzas()
    {
        $db = new Database();

        $order_info_query = "
            SELECT o.*, u.user_id, u.user_name
            FROM pizzacat_orders o
            INNER JOIN pizzacat_user_has_orders uho
                ON o.order_id = uho.order_id
            INNER JOIN pizzacat_user u
                ON uho.user_id = u.user_id
            ORDER BY o.order_id
        ";

        $orders = $db->read($order_info_query);

        if (!$orders || !is_array($orders)) {
            return [];
        }

        $order_pizzas_query = "
            SELECT
                ohp.pizza_id,
                p.pizza_name,
                p.pizza_image,
                p.pizza_info,
                p.price AS pizza_price,
                ohp.amount,
                (p.price * ohp.amount) AS line_total_price,
                p.size_id,
                p.sauce_id
            FROM pizzacat_orders_has_pizza ohp
            INNER JOIN pizzacat_pizza p ON ohp.pizza_id = p.pizza_id
            WHERE ohp.order_id = ?
        ";

        foreach ($orders as &$order) {
            $pizzas = $db->read($order_pizzas_query, [$order['order_id']]);
            $order['pizzas'] = $pizzas ?: [];
        }

        return $orders;
    }

    public function get_all_orders()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_orders");
    }

    public function get_user_orders_with_pizzas($user_id)
    {
        $db = new Database();

        $order_info_query = "
            SELECT o.*, u.user_id, u.user_name
            FROM pizzacat_orders o
            INNER JOIN pizzacat_user_has_orders uho
                ON o.order_id = uho.order_id
            INNER JOIN pizzacat_user u
                ON uho.user_id = u.user_id
            WHERE u.user_id = :user_id
            ORDER BY o.order_id
        ";

        $orders = $db->read($order_info_query, ['user_id' => $user_id]);

        if (!$orders || !is_array($orders)) {
            return [];
        }

        $order_pizzas_query = "
            SELECT
                ohp.pizza_id,
                p.pizza_name,
                p.pizza_image,
                p.pizza_info,
                p.price AS pizza_price,
                ohp.amount,
                (p.price * ohp.amount) AS line_total_price,
                p.size_id,
                p.sauce_id
            FROM pizzacat_orders_has_pizza ohp
            INNER JOIN pizzacat_pizza p ON ohp.pizza_id = p.pizza_id
            WHERE ohp.order_id = ?
        ";

        foreach ($orders as &$order) {
            $pizzas = $db->read($order_pizzas_query, [$order['order_id']]);
            $order['pizzas'] = $pizzas ?: [];
        }

        return $orders;
    }

    public function search_orders_with_pizzas($search)
    {
        $db = new Database();
        $search = "%$search%";

        $order_info_query = "
            SELECT o.*, u.user_id, u.user_name
            FROM pizzacat_orders o
            INNER JOIN pizzacat_user_has_orders uho
                ON o.order_id = uho.order_id
            INNER JOIN pizzacat_user u
                ON uho.user_id = u.user_id
            WHERE u.user_name LIKE :search
                OR o.owner_name LIKE :search
                OR u.user_id LIKE :search
                OR o.order_id LIKE :search
            ORDER BY o.order_id
        ";

        $orders = $db->read($order_info_query, ['search' => $search]);

        if (!$orders || !is_array($orders)) {
            return [];
        }

        $order_pizzas_query = "
            SELECT
                ohp.pizza_id,
                p.pizza_name,
                p.pizza_image,
                p.pizza_info,
                p.price AS pizza_price,
                ohp.amount,
                (p.price * ohp.amount) AS line_total_price,
                p.size_id,
                p.sauce_id
            FROM pizzacat_orders_has_pizza ohp
            INNER JOIN pizzacat_pizza p ON ohp.pizza_id = p.pizza_id
            WHERE ohp.order_id = ?
        ";

        foreach ($orders as &$order) {
            $pizzas = $db->read($order_pizzas_query, [$order['order_id']]);
            $order['pizzas'] = $pizzas ?: [];
        }

        return $orders;
    }

    public function add_order($data)
    {
        $db = new Database();
        $pdo = $db->connect();

        $query = "
            INSERT INTO pizzacat_orders
            (restaurant_id, total_price, status, owner_name, owner_address,
             owner_postcode, owner_email, dealType)
            VALUES
            (:restaurant_id, :total_price, :status, :owner_name, :owner_address,
             :owner_postcode, :owner_email, :dealType)
        ";

        $stmt = $pdo->prepare($query);

        $success = $stmt->execute([
            ':restaurant_id' => $data['restaurant_id'],
            ':total_price' => $data['total_price'],
            ':status' => $data['status'],
            ':owner_name' => $data['owner_name'],
            ':owner_address' => $data['owner_address'],
            ':owner_postcode' => $data['owner_postcode'],
            ':owner_email' => $data['owner_email'],
            ':dealType' => $data['dealType']
        ]);

        return $success ? $pdo->lastInsertId() : false;
    }

    public function add_order_pizza($order_id, $pizza_id, $amount)
    {
        $db = new Database();

        $query = "
            INSERT INTO pizzacat_orders_has_pizza
            (order_id, pizza_id, amount)
            VALUES (:order_id, :pizza_id, :amount)
        ";

        return $db->save($query, [
            ':order_id' => $order_id,
            ':pizza_id' => $pizza_id,
            ':amount' => $amount
        ]);
    }

    public function user_order($user_id, $order_id)
    {
        $db = new Database();

        $query = "
            INSERT INTO pizzacat_user_has_orders
            (user_id, order_id)
            VALUES (:user_id, :order_id)
        ";

        return $db->save($query, [
            ':user_id' => $user_id,
            ':order_id' => $order_id
        ]);
    }

    public function get_all_discount()
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_discount";

        $discounts = $db->read($query);
        return $discounts ?: [];
    }
}
