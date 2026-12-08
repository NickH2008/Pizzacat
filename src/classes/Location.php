<?php

class Location
{
    public function get_all_locations()
    {
        $db = new Database();
        $query = "SELECT * FROM pizzacat_restaurant";

        return $db->read($query);
    }
}
