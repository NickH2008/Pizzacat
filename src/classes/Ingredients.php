<?php

class Ingredients
{
    public function get_all_sauces()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_sauces");
    }

    public function get_all_size()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_size");
    }

    public function get_all_ingredients()
    {
        $db = new Database();
        return $db->read("SELECT * FROM pizzacat_ingredients");
    }

    public function get_ingredient_by_id($ingredient_id)
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_ingredients WHERE ingredient_id = :ingredient_id";

        return $db->read($query, [":ingredient_id" => $ingredient_id]);
    }

    public function get_sauce_by_id($sauce_id)
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_sauces WHERE sauce_id = :sauce_id";

        return $db->read($query, [":sauce_id" => $sauce_id]);
    }

    public function add_size($data)
    {
        $db = new Database();
        $query = "INSERT INTO pizzacat_size (size, price) VALUES (:size_name, :size_price)";

        return $db->save($query, [
            ':size_name' => $data['size_name'],
            ':size_price' => $data['size_price']
        ]);
    }

    public function add_sauce($data)
    {
        $db = new Database();
        $query = "INSERT INTO pizzacat_sauces (sauce_name, price) VALUES (:sauce_name, :sauce_price)";

        return $db->save($query, [
            ':sauce_name' => $data['sauce_name'],
            ':sauce_price' => $data['sauce_price']
        ]);
    }

    public function add_ingredient($data)
    {
        $db = new Database();
        $query = "INSERT INTO pizzacat_ingredients (ingredient_name, price) VALUES (:ingredient_name, :ingredient_price)";

        return $db->save($query, [
            ':ingredient_name' => $data['ingredient_name'],
            ':ingredient_price' => $data['ingredient_price']
        ]);
    }

    public function get_ingredient_price($ingredient_id)
    {
        $db = new Database();
        $query = "SELECT price FROM pizzacat_ingredients WHERE ingredient_id = :ingredient_id";
        $result = $db->read($query, ['ingredient_id' => $ingredient_id]);

        return $result[0]['price'] ?? 0;
    }

    public function get_size_price($size_id)
    {
        $db = new Database();
        $query = "SELECT price FROM pizzacat_size WHERE size_id = :size_id";
        $result = $db->read($query, ['size_id' => $size_id]);

        return $result[0]['price'] ?? 0;
    }

    public function get_sauce_price($sauce_id)
    {
        $db = new Database();
        $query = "SELECT price FROM pizzacat_sauces WHERE sauce_id = :sauce_id";
        $result = $db->read($query, ['sauce_id' => $sauce_id]);

        return $result[0]['price'] ?? 0;
    }

    public function delete_size($size_id)
    {
        $db = new Database();
        $query = "DELETE FROM pizzacat_size WHERE size_id = :size_id";

        return $db->save($query, ['size_id' => $size_id]);
    }

    public function delete_sauce($sauce_id)
    {
        $db = new Database();
        $query = "DELETE FROM pizzacat_sauces WHERE sauce_id = :sauce_id";

        return $db->save($query, ['sauce_id' => $sauce_id]);
    }

    public function delete_ingredient($ingredient_id)
    {
        $db = new Database();
        $query = "DELETE FROM pizzacat_ingredients WHERE ingredient_id = :ingredient_id";

        return $db->save($query, ['ingredient_id' => $ingredient_id]);
    }

    public function edit_size($size_id, $data)
    {
        $db = new Database();
        $query = "UPDATE pizzacat_size SET size = :size, price = :price WHERE size_id = :size_id";

        return $db->save($query, [
            ':size' => $data['size'],
            ':price' => $data['price'],
            ':size_id' => $size_id
        ]);
    }

    public function edit_sauce($sauce_id, $data)
    {
        $db = new Database();
        $query = "UPDATE pizzacat_sauces SET sauce_name = :sauce_name, price = :price WHERE sauce_id = :sauce_id";

        return $db->save($query, [
            ':sauce_name' => $data['sauce_name'],
            ':price' => $data['price'],
            ':sauce_id' => $sauce_id
        ]);
    }

    public function edit_ingredient($ingredient_id, $data)
    {
        $db = new Database();
        $query = "UPDATE pizzacat_ingredients SET ingredient_name = :ingredient_name, price = :price WHERE ingredient_id = :ingredient_id";

        return $db->save($query, [
            ':ingredient_name' => $data['ingredient_name'],
            ':price' => $data['price'],
            ':ingredient_id' => $ingredient_id
        ]);
    }

    public function delete_pizza_ingredient($pizza_id, $ingredient_id)
    {
        $db = new Database();
        $query = "DELETE FROM pizzacat_pizza_has_ingredient
                  WHERE pizza_id = :pizza_id AND ingredient_id = :ingredient_id";

        return $db->save($query, [
            'pizza_id' => $pizza_id,
            'ingredient_id' => $ingredient_id
        ]);
    }

    public function edit_pizza_ingredient($pizza_id, $ingredient_id, $amount)
    {
        $db = new Database();

        $query = "
            UPDATE pizzacat_pizza_has_ingredient
            SET amount = :amount
            WHERE pizza_id = :pizza_id AND ingredient_id = :ingredient_id
        ";

        return $db->save($query, [
            'amount' => $amount,
            'pizza_id' => $pizza_id,
            'ingredient_id' => $ingredient_id
        ]);
    }
}
