<?php

class Pizza
{
    public function get_all_pizzas()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_pizza");
    }

    public function get_user_pizzas($user_id, $type = 'customise')
    {
        $db = new Database();

        $query = "SELECT * FROM pizzacat_pizza
                  WHERE pizza_creator_id = :user_id AND type = :type";

        return $db->read($query, [
            'user_id' => $user_id,
            'type' => $type
        ]);
    }

    public function get_all_standart_pizzas()
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_pizza WHERE type = :type";

        return $db->read($query, ['type' => 'standard']);
    }

    public function search_pizza($search)
    {
        $db = new Database();

        $query = "
            SELECT * FROM pizzacat_pizza
            WHERE pizza_name LIKE :search
            OR pizza_id LIKE :search
        ";

        return $db->read($query, ['search' => '%' . $search . '%']);
    }

    public function get_pizza_with_ingredients($pizza_id)
    {
        $db = new Database();

        $pizza_query = "SELECT * FROM pizzacat_pizza WHERE pizza_id = :id";
        $params = ['id' => $pizza_id];
        $pizza = $db->read($pizza_query, $params);

        if (!$pizza) {
            return null;
        }

        $pizza = $pizza[0];

        $ingredients_query = "
            SELECT i.*, phi.amount
            FROM pizzacat_ingredients i
            INNER JOIN pizzacat_pizza_has_ingredient phi
                ON i.ingredient_id = phi.ingredient_id
            WHERE phi.pizza_id = :id
        ";

        $ingredients = $db->read($ingredients_query, $params);
        $pizza['ingredients'] = $ingredients ?: [];

        return $pizza;
    }

    public function delete_pizza($pizza_id)
    {
        $db = new Database();
        $query = "DELETE FROM pizzacat_pizza WHERE pizza_id = :id";

        return $db->save($query, ['id' => $pizza_id]);
    }

    public function add_pizza($data)
    {
        $db = new Database();
        $pdo = $db->connect();

        $query = "
            INSERT INTO pizzacat_pizza
            (pizza_name, pizza_creator_id, size_id, sauce_id, pizza_image,
             pizza_info, type, price, category)
            VALUES
            (:pizza_name, :pizza_creator_id, :size_id, :sauce_id, :pizza_image,
             :pizza_info, :type, :price, :category)
        ";

        $stmt = $pdo->prepare($query);

        $success = $stmt->execute([
            ':pizza_name' => $data['pizza_name'],
            ':pizza_creator_id' => $data['pizza_creator_id'],
            ':size_id' => $data['pizza_size'],
            ':sauce_id' => $data['pizza_sauce'],
            ':pizza_image' => $data['pizza_image'],
            ':pizza_info' => $data['pizza_info'] ?? '',
            ':type' => $data['type'] ?? 'standard',
            ':price' => $data['pizza_price'],
            ':category' => $data['category'] ?? 'standard'
        ]);

        return $success ? $pdo->lastInsertId() : false;
    }

    public function add_ingredients_to_pizza($pizzaId, $ingredients)
    {
        $db = new Database();
        $result = true;

        foreach ($ingredients as $ingredient) {
            $query = "
                INSERT INTO pizzacat_pizza_has_ingredient
                (pizza_id, ingredient_id, amount)
                VALUES (:pizza_id, :ingredient_id, :amount)
            ";

            $params = [
                ':pizza_id' => $pizzaId,
                ':ingredient_id' => $ingredient['ingredient_id'],
                ':amount' => $ingredient['amount']
            ];

            if (!$db->save($query, $params)) {
                $result = false;
                break;
            }
        }

        return $result ? true : null;
    }

    public function get_all_discont_pizzas()
    {
        $db = new Database();

        $query = "
            SELECT p.*, d.discount_name, d.discount
            FROM pizzacat_discount d
            INNER JOIN pizzacat_pizza p ON d.pizza_id = p.pizza_id
        ";

        $result = $db->read($query);
        return $result ?: [];
    }

    public function edit_pizza($data)
    {
        $db = new Database();

        $query = "
            UPDATE pizzacat_pizza
            SET pizza_name = :pizza_name,
                pizza_info = :pizza_info,
                price = :price
            WHERE pizza_id = :pizza_id
        ";

        $params = [
            ':pizza_name' => $data['pizza_name'],
            ':pizza_info' => $data['pizza_info'],
            ':price' => $data['price'],
            ':pizza_id' => $data['pizza_id']
        ];

        return $db->save($query, $params);
    }

    public function edit_pizza_image($pizzaId, $newFileName)
    {
        $db = new Database();

        $query = "
            UPDATE pizzacat_pizza
            SET pizza_image = :pizza_image
            WHERE pizza_id = :pizza_id
        ";

        return $db->save($query, [
            ':pizza_image' => $newFileName,
            ':pizza_id' => $pizzaId
        ]);
    }

    public function edit_pizza_discount($pizza_id, $discount, $discount_name)
    {
        $db = new Database();

        $checkquery = "SELECT * FROM pizzacat_discount WHERE pizza_id = :pizza_id";
        $params = ['pizza_id' => $pizza_id];
        $existingDiscount = $db->read($checkquery, $params);

        if (!empty($existingDiscount)) {
            $query = "
                UPDATE pizzacat_discount
                SET discount_name = :discount_name, discount = :discount
                WHERE pizza_id = :pizza_id
            ";
        } else {
            $query = "
                INSERT INTO pizzacat_discount
                (discount_name, discount, pizza_id)
                VALUES (:discount_name, :discount, :pizza_id)
            ";
        }

        return $db->save($query, [
            'discount_name' => $discount_name,
            'discount' => $discount,
            'pizza_id' => $pizza_id
        ]);
    }
}
