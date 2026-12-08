CREATE TABLE `pizzacat_discount`
(
    `discount_id`   int(11) NOT NULL AUTO_INCREMENT,
    `discount_name` varchar(45) NOT NULL,
    `discount`      float       NOT NULL,
    `pizza_id`      int(11) NOT NULL,
    PRIMARY KEY (`discount_id`),
    KEY             `fk_discount_pizza1_idx` (`pizza_id`),
    CONSTRAINT `fk_discount_pizza1` FOREIGN KEY (`pizza_id`) REFERENCES `pizzacat_pizza` (`pizza_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_ingredients`
(
    `ingredient_id`   int(11) NOT NULL AUTO_INCREMENT,
    `ingredient_name` varchar(45) NOT NULL,
    `price`           float       NOT NULL,
    PRIMARY KEY (`ingredient_id`),
    UNIQUE KEY `ingredient_UNIQUE` (`ingredient_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_orders`
(
    `order_id`       int(11) NOT NULL AUTO_INCREMENT,
    `restaurant_id`  int(11) NOT NULL,
    `owner_name`     varchar(45)   NOT NULL,
    `owner_address`  varchar(100)  NOT NULL,
    `owner_postcode` varchar(45)   NOT NULL,
    `owner_email`    varchar(45)   NOT NULL,
    `date`           timestamp     NOT NULL DEFAULT current_timestamp(),
    `total_price`    decimal(8, 2) NOT NULL,
    `dealType`       varchar(45)   NOT NULL,
    `status`         tinyint(4) NOT NULL,
    PRIMARY KEY (`order_id`),
    KEY              `fk_orders_restaurant1_idx` (`restaurant_id`),
    CONSTRAINT `fk_orders_restaurant1` FOREIGN KEY (`restaurant_id`) REFERENCES `pizzacat_restaurant` (`restaurant_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_orders_has_pizza`
(
    `order_id` int(11) NOT NULL,
    `pizza_id` int(11) NOT NULL,
    `amount`   int(11) NOT NULL DEFAULT 1,
    PRIMARY KEY (`order_id`, `pizza_id`),
    KEY        `fk_orders_has_pizza_pizza1_idx` (`pizza_id`),
    CONSTRAINT `fk_orders_has_pizza_orders1` FOREIGN KEY (`order_id`) REFERENCES `pizzacat_orders` (`order_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_orders_has_pizza_pizza1` FOREIGN KEY (`pizza_id`) REFERENCES `pizzacat_pizza` (`pizza_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_pizza`
(
    `pizza_id`         int(11) NOT NULL AUTO_INCREMENT,
    `pizza_name`       varchar(45)   NOT NULL,
    `pizza_creator_id` int(11) NOT NULL,
    `size_id`          int(11) NOT NULL,
    `sauce_id`         int(11) NOT NULL,
    `pizza_image`      varchar(255)  NOT NULL,
    `pizza_info`       varchar(255) DEFAULT NULL,
    `type`             enum('standard','customise') NOT NULL DEFAULT 'standard',
    `price`            decimal(6, 2) NOT NULL,
    `category`         varchar(45)   NOT NULL,
    PRIMARY KEY (`pizza_id`),
    KEY                `fk_pizza_size1_idx` (`size_id`),
    KEY                `fk_pizza_sauce1_idx` (`sauce_id`),
    KEY                `fk_pizza_user1_idx` (`pizza_creator_id`),
    CONSTRAINT `fk_pizza_sauce1` FOREIGN KEY (`sauce_id`) REFERENCES `pizzacat_sauces` (`sauce_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_pizza_size1` FOREIGN KEY (`size_id`) REFERENCES `pizzacat_size` (`size_id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_pizza_user1` FOREIGN KEY (`pizza_creator_id`) REFERENCES `pizzacat_user` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_pizza_has_ingredient`
(
    `pizza_id`      int(11) NOT NULL,
    `ingredient_id` int(11) NOT NULL,
    `amount`        int(11) NOT NULL,
    PRIMARY KEY (`pizza_id`, `ingredient_id`),
    KEY             `fk_pizza_ingredient_idx` (`ingredient_id`),
    CONSTRAINT `fk_ingredient_pizza` FOREIGN KEY (`pizza_id`) REFERENCES `pizzacat_pizza` (`pizza_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_pizza_ingredient` FOREIGN KEY (`ingredient_id`) REFERENCES `pizzacat_ingredients` (`ingredient_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_restaurant`
(
    `restaurant_id`       int(11) NOT NULL AUTO_INCREMENT,
    `restaurant_name`     varchar(45)  NOT NULL,
    `restaurant_address`  varchar(100) NOT NULL,
    `restaurant_postcode` varchar(45)  NOT NULL,
    `restaurant_map`      varchar(500) NOT NULL,
    PRIMARY KEY (`restaurant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_sauces`
(
    `sauce_id`   int(11) NOT NULL AUTO_INCREMENT,
    `sauce_name` varchar(45) NOT NULL,
    `price`      float       NOT NULL,
    PRIMARY KEY (`sauce_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_size`
(
    `size_id` int(11) NOT NULL AUTO_INCREMENT,
    `size`    varchar(45) NOT NULL,
    `price`   float       NOT NULL,
    PRIMARY KEY (`size_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_user`
(
    `user_id`       int(11) NOT NULL AUTO_INCREMENT,
    `user_name`     varchar(45)  NOT NULL DEFAULT 'no body',
    `email`         varchar(45)  NOT NULL,
    `password_hash` varchar(255) NOT NULL,
    `address`       varchar(100)          DEFAULT NULL,
    `postcode`      varchar(45)           DEFAULT NULL,
    `created_at`    datetime              DEFAULT current_timestamp(),
    `role`          enum('user','admin') DEFAULT 'user',
    PRIMARY KEY (`user_id`),
    UNIQUE KEY `email_UNIQUE` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

CREATE TABLE `pizzacat_user_has_orders`
(
    `user_id`  int(11) NOT NULL,
    `order_id` int(11) NOT NULL,
    PRIMARY KEY (`user_id`, `order_id`),
    KEY        `fk_user_has_orders_orders1_idx` (`order_id`),
    CONSTRAINT `fk_user_has_orders_orders1` FOREIGN KEY (`order_id`) REFERENCES `pizzacat_orders` (`order_id`) ON DELETE CASCADE,
    CONSTRAINT `fk_user_has_orders_user1` FOREIGN KEY (`user_id`) REFERENCES `pizzacat_user` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;