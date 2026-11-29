
/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `cars`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cars` (
  `item_id` int NOT NULL,
  `body_type` varchar(30) DEFAULT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `consumption` decimal(5,2) DEFAULT NULL,
  `engine_displacement` int DEFAULT NULL,
  `fuel_type` varchar(30) DEFAULT NULL,
  `horsepower` smallint DEFAULT NULL,
  `km` int DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `transmission` varchar(30) DEFAULT NULL,
  `year` smallint DEFAULT NULL,
  PRIMARY KEY (`item_id`),
  CONSTRAINT `FK6k61x72qglt8rnojtu4rh4o5q` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `slug` varchar(50) NOT NULL,
  `parent_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKoul14ho7bctbefv8jywp5v3i2` (`slug`),
  KEY `FKsaok720gsu4u2wrgbk10b5n8d` (`parent_id`),
  CONSTRAINT `FKsaok720gsu4u2wrgbk10b5n8d` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `condition` varchar(20) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `notes` text,
  `price` decimal(10,2) DEFAULT NULL,
  `source_url` varchar(2048) DEFAULT NULL,
  `updated_at` datetime(6) NOT NULL,
  `category_id` int NOT NULL,
  `user_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKjcdcde7htb3tyjgouo4g9xbmr` (`category_id`),
  KEY `FKft8pmhndq1kntvyfaqcybhxvx` (`user_id`),
  CONSTRAINT `FKft8pmhndq1kntvyfaqcybhxvx` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKjcdcde7htb3tyjgouo4g9xbmr` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `moto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `moto` (
  `item_id` int NOT NULL,
  `bike_type` varchar(30) DEFAULT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `consumption` decimal(5,2) DEFAULT NULL,
  `engine_displacement` int DEFAULT NULL,
  `fuel_type` varchar(30) DEFAULT NULL,
  `horsepower` smallint DEFAULT NULL,
  `km` int DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `transmission` varchar(30) DEFAULT NULL,
  `year` smallint DEFAULT NULL,
  PRIMARY KEY (`item_id`),
  CONSTRAINT `FKj0t2h25ln6irybug6gmjqcnii` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `pc`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pc` (
  `item_id` int NOT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `cpu` varchar(150) DEFAULT NULL,
  `gpu` varchar(150) DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `operating_system` varchar(100) DEFAULT NULL,
  `pc_type` varchar(20) DEFAULT NULL,
  `psu` varchar(100) DEFAULT NULL,
  `ram` int DEFAULT NULL,
  `screen_size` decimal(4,1) DEFAULT NULL,
  `storage` int DEFAULT NULL,
  `storage_type` varchar(20) DEFAULT NULL,
  `resolution` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`item_id`),
  CONSTRAINT `FKbbajlphby3mryvdukmc852u50` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `smartphones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `smartphones` (
  `item_id` int NOT NULL,
  `battery_capacity` int DEFAULT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `front_camera` varchar(100) DEFAULT NULL,
  `main_camera` varchar(100) DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `network` varchar(20) DEFAULT NULL,
  `operating_system` varchar(100) DEFAULT NULL,
  `ram` int DEFAULT NULL,
  `screen_size` decimal(4,1) DEFAULT NULL,
  `storage` int DEFAULT NULL,
  `resolution` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`item_id`),
  CONSTRAINT `FK31o07rh4kjdtwqkbnl94hekw` FOREIGN KEY (`item_id`) REFERENCES `items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) NOT NULL,
  `deleted_at` datetime(6) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  `username` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`),
  UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

