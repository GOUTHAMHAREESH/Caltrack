-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 24, 2025 at 12:41 PM
-- Server version: 8.0.42
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `reactdb`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int NOT NULL,
  `username` varchar(25) COLLATE utf8mb4_general_ci NOT NULL,
  `cabId` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `date` date NOT NULL,
  `time` time NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `destination` varchar(100) COLLATE utf8mb4_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `username`, `cabId`, `date`, `time`, `phone`, `destination`) VALUES
(14, 'Goutham123', '4', '2025-05-24', '15:33:00', '9381144722', 'trivandrum');

-- --------------------------------------------------------

--
-- Table structure for table `cabs`
--

CREATE TABLE `cabs` (
  `cabId` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `model` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `vehicleType` enum('Sedan','SUV','Luxury','Hatchback') COLLATE utf8mb4_general_ci NOT NULL,
  `fuelType` enum('Petrol','Diesel','Electric') COLLATE utf8mb4_general_ci NOT NULL,
  `seatingCapacity` int NOT NULL,
  `pricePerKm` decimal(10,2) NOT NULL,
  `isAvailable` tinyint(1) DEFAULT '1',
  `image_url` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cabs`
--

INSERT INTO `cabs` (`cabId`, `model`, `vehicleType`, `fuelType`, `seatingCapacity`, `pricePerKm`, `isAvailable`, `image_url`) VALUES
('1', 'Toyota Camry', 'Sedan', 'Petrol', 4, 15.50, 1, 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Camry/11344/1733916451269/front-left-side-47.jpg'),
('11', 'Toyota Fortuner', 'SUV', 'Petrol', 7, 22.00, 1, 'https://auto.hindustantimes.com/cms-images/toyota_fortuner/images/exterior_toyota-fortuner_front-left-view_1200x617.jpg'),
('12', 'Ford Endeavour', 'SUV', 'Diesel', 7, 24.50, 1, 'https://www.financialexpress.com/wp-content/uploads/2024/03/ford-endeavour-1.jpg'),
('13', 'Kia EV6', 'SUV', 'Electric', 5, 28.00, 1, 'https://www.kia.com/content/dam/kia/us/en/vehicles/ev6/2025/mep/in-page-gallery/my26-ev6-in-page-gallery_asset-carousel-1.jpg'),
('14', 'BMW 5 Series', 'Luxury', 'Petrol', 5, 35.00, 1, 'https://www.topgear.com/sites/default/files/cars-car/carousel/2020/10/p90404907_highres_bmw-m550i_0.jpg'),
('15', 'Mercedes E-Class', 'Luxury', 'Diesel', 5, 36.50, 1, 'https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1702373405/autoexpress/2023/12/Mercedes%20E-Class%20UK%202023-16.jpg'),
('16', 'Audi e-tron', 'Luxury', 'Electric', 5, 40.00, 1, 'https://www.topgear.com/sites/default/files/images/news-article/carousel/2021/02/0bd76274c21f9b78c2c3040c8c7de216/a210286_large.jpg'),
('17', 'Maruti Swift', 'Hatchback', 'Petrol', 4, 12.00, 1, 'https://www.autovista.in/assets/product_images/gallery/new-all-new-swift-front.jpg'),
('18', 'Hyundai i20', 'Hatchback', 'Diesel', 4, 13.00, 1, 'https://www.hyundai.com/content/dam/hyundai/in/en/data/find-a-car/i20-n-line/Highlights/pc/i20-n-line2pc.jpg'),
('19', 'MG Comet EV', 'Hatchback', 'Electric', 4, 14.00, 1, 'https://www.financialexpress.com/wp-content/uploads/2024/09/MG-Comet-EV.jpg'),
('2', 'Defender', 'SUV', 'Diesel', 6, 25.00, 1, 'https://wallpapercat.com/w/full/7/4/d/1646431-1920x1280-desktop-hd-land-rover-defender-background.jpg'),
('3', 'Nano', 'Hatchback', 'Petrol', 5, 10.00, 1, 'https://images.drivespark.com/ph-big/2018/06/tata-nano-exterior-9.jpg'),
('4', 'Ford Figo', 'Sedan', 'Petrol', 1, 19.98, 1, 'https://stimg.cardekho.com/images/carexteriorimages/930x620/Ford/Figo/7594/1627023729889/front-left-side-47.jpg'),
('5', 'Tesla Model 3', 'Sedan', 'Electric', 5, 20.00, 1, 'https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1698926827/autoexpress/2023/11/New%20Tesla%20Model%203%20-21.jpg'),
('6', 'Honda CR-V', 'SUV', 'Diesel', 7, 18.75, 1, 'https://upload.wikimedia.org/wikipedia/commons/c/c3/2018_Honda_CR-V_%28RW_MY18%29_%2BSport_2WD_wagon_%282018-10-22%29_01.jpg'),
('7', 'Toyota Innova', 'SUV', 'Diesel', 7, 22.00, 1, 'https://static3.toyotabharat.com/images/showroom/innova-mmc/unmatched-unrivaled-banner1600x850.jpg'),
('8', 'Toyota Corolla', 'Sedan', 'Petrol', 4, 14.50, 1, 'https://www.shutterstock.com/image-vector/icon-logo-sign-art-sedan-260nw-2484157269.jpg'),
('9', 'Hyundai Elantra', 'Sedan', 'Diesel', 4, 15.00, 1, 'https://www.hyundainews.com/assets/images/hero/56894-2024hyundaielantra01.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `complaints`
--

CREATE TABLE `complaints` (
  `id` int NOT NULL,
  `username` varchar(25) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `cabId` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `complaint` text COLLATE utf8mb4_general_ci
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pending_bookings`
--

CREATE TABLE `pending_bookings` (
  `id` int NOT NULL,
  `username` varchar(25) COLLATE utf8mb4_general_ci NOT NULL,
  `cabId` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `date` date NOT NULL,
  `time` time NOT NULL,
  `destination` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `status` varchar(20) COLLATE utf8mb4_general_ci DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `username` varchar(25) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(25) COLLATE utf8mb4_general_ci NOT NULL,
  `status` enum('pending','approved','rejected') COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'approved',
  `role` enum('user','admin') COLLATE utf8mb4_general_ci DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`username`, `password`, `status`, `role`) VALUES
('Goutham123', 'goutham1234', 'approved', 'user');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `username` (`username`),
  ADD KEY `cabId` (`cabId`);

--
-- Indexes for table `cabs`
--
ALTER TABLE `cabs`
  ADD PRIMARY KEY (`cabId`);

--
-- Indexes for table `complaints`
--
ALTER TABLE `complaints`
  ADD PRIMARY KEY (`id`),
  ADD KEY `username` (`username`),
  ADD KEY `cabId` (`cabId`);

--
-- Indexes for table `pending_bookings`
--
ALTER TABLE `pending_bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `username` (`username`),
  ADD KEY `cabId` (`cabId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `complaints`
--
ALTER TABLE `complaints`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `pending_bookings`
--
ALTER TABLE `pending_bookings`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`username`) REFERENCES `users` (`username`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`cabId`) REFERENCES `cabs` (`cabId`);

--
-- Constraints for table `complaints`
--
ALTER TABLE `complaints`
  ADD CONSTRAINT `complaints_ibfk_1` FOREIGN KEY (`username`) REFERENCES `users` (`username`),
  ADD CONSTRAINT `complaints_ibfk_2` FOREIGN KEY (`cabId`) REFERENCES `cabs` (`cabId`);

--
-- Constraints for table `pending_bookings`
--
ALTER TABLE `pending_bookings`
  ADD CONSTRAINT `pending_bookings_ibfk_1` FOREIGN KEY (`username`) REFERENCES `users` (`username`),
  ADD CONSTRAINT `pending_bookings_ibfk_2` FOREIGN KEY (`cabId`) REFERENCES `cabs` (`cabId`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
