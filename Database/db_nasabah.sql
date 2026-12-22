/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-12.0.2-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: db_nasabah
-- ------------------------------------------------------
-- Server version	12.0.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `_prisma_migrations` VALUES
('03209cf7-f6a7-48a3-bf14-681e8a1a6c95','2ba75d5edbabc90e0e7ff32bfb36733db704ea0b682b8717f9ca6b11d93fc37f','2026-12-14 06:45:39.917','20261214064539_add_soft_delete_nasabah',NULL,NULL,'2026-12-14 06:45:39.874',1),
('57c1685a-ed26-4162-b077-4289e0f25429','08a488e53b249a4a8890702526f095629a708dd557975d9d7df82fab68184fb1','2026-12-14 03:28:50.677','20261214032850_init_nasabah',NULL,NULL,'2026-12-14 03:28:50.550',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `nasabah`
--

DROP TABLE IF EXISTS `nasabah`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `nasabah` (
  `id` char(36) NOT NULL,
  `user_id` char(36) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `alamat` text NOT NULL,
  `no_hp` varchar(20) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `deleted_at` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nasabah_user_id_key` (`user_id`),
  KEY `nasabah_deleted_at_idx` (`deleted_at`),
  CONSTRAINT `nasabah_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nasabah`
--

LOCK TABLES `nasabah` WRITE;
/*!40000 ALTER TABLE `nasabah` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `nasabah` VALUES
('27877e02-bbe4-49ab-b02e-dd279554f343','983cf835-f38d-48c4-91ce-580a427e235e','Andi Saputra Updated','Praya Barat, Lombok Tengah','081234567899','2026-12-14 04:18:46.352',NULL),
('c2bf0fcd-0ea3-41fd-a1a7-ec1cda3e74a7','3b3a1709-6063-4f76-a1cb-be8c3e38dc33','Asna','Praya, Lombok Tengah','081786789675','2026-12-14 13:11:56.130',NULL),
('f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','3f176546-6513-4e96-bd6b-494175fbad86','Daman','Praya, Lombok Tengah','081234567890','2026-12-14 13:08:53.127',NULL);
/*!40000 ALTER TABLE `nasabah` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `point_transactions`
--

DROP TABLE IF EXISTS `point_transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `point_transactions` (
  `id` char(36) NOT NULL,
  `nasabah_id` char(36) NOT NULL,
  `jenis_transaksi` enum('MASUK','KELUAR') NOT NULL,
  `jumlah_poin` int(11) NOT NULL,
  `reference_type` enum('SETORAN','PENUKARAN') NOT NULL,
  `reference_id` char(36) NOT NULL,
  `keterangan` text DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `point_transactions_reference_type_reference_id_key` (`reference_type`,`reference_id`),
  KEY `point_transactions_nasabah_id_fkey` (`nasabah_id`),
  CONSTRAINT `point_transactions_nasabah_id_fkey` FOREIGN KEY (`nasabah_id`) REFERENCES `nasabah` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `point_transactions`
--

LOCK TABLES `point_transactions` WRITE;
/*!40000 ALTER TABLE `point_transactions` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `point_transactions` VALUES
('03cadcbe-3d54-4293-9dfe-30cfb620df31','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','MASUK',120,'SETORAN','2a8d4021-c5b6-4423-a503-ea10f672607d','Kredit poin dari setoran 2a8d4021-c5b6-4423-a503-ea10f672607d','2026-12-15 06:50:30.714'),
('0903008d-ad3b-45cc-bd8b-4f13348b2bb9','27877e02-bbe4-49ab-b02e-dd279554f343','KELUAR',100,'PENUKARAN','61b10cb7-8cb3-4532-ad3b-cc9054bf155d','Penukaran hadiah Buku Tulis','2026-12-19 09:47:18.022'),
('5c0b1aad-ea1f-4ce1-a928-8e3e2a698ace','27877e02-bbe4-49ab-b02e-dd279554f343','MASUK',120,'SETORAN','4514a582-1d0c-4b7a-8f7e-577ad1a70615','Kredit poin dari setoran 4514a582-1d0c-4b7a-8f7e-577ad1a70615','2026-12-19 09:27:59.537'),
('770818cd-ba93-4caa-8d00-2ea64b94b3ec','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','KELUAR',100,'PENUKARAN','0e2fb776-ca0f-47c5-a131-7bdc0e2732f7','Penukaran hadiah Buku Tulis','2026-12-15 01:10:50.239'),
('b10891fe-3183-440b-abba-531944466027','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','KELUAR',100,'PENUKARAN','166742e6-3a1b-4e12-8f04-7251c743f2c0','Penukaran hadiah Buku Tulis','2026-12-15 06:54:39.795'),
('b2334405-ee50-4f14-a140-80c2caebb2ba','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','KELUAR',100,'PENUKARAN','1f8d4caa-d293-4a15-9d32-168955355739','Penukaran hadiah Buku Tulis','2026-12-19 08:25:15.590'),
('d1b5a1f1-a61f-4f5d-9fd3-89c222acd7e0','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','MASUK',120,'SETORAN','d6986133-b89a-403f-a848-42b78b579954','Kredit poin dari setoran d6986133-b89a-403f-a848-42b78b579954','2026-12-15 01:09:37.191'),
('db8e9f1d-adc7-4e6f-9310-7c2309f3e36e','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','MASUK',240,'SETORAN','1e167e31-247d-4a6f-a67a-51466e44a95e','Kredit poin dari setoran 1e167e31-247d-4a6f-a67a-51466e44a95e','2026-12-19 08:17:24.057');
/*!40000 ALTER TABLE `point_transactions` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `point_wallet`
--

DROP TABLE IF EXISTS `point_wallet`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `point_wallet` (
  `id` char(36) NOT NULL,
  `nasabah_id` char(36) NOT NULL,
  `saldo_poin` int(11) NOT NULL DEFAULT 0,
  `updated_at` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `point_wallet_nasabah_id_key` (`nasabah_id`),
  CONSTRAINT `point_wallet_nasabah_id_fkey` FOREIGN KEY (`nasabah_id`) REFERENCES `nasabah` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `point_wallet`
--

LOCK TABLES `point_wallet` WRITE;
/*!40000 ALTER TABLE `point_wallet` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `point_wallet` VALUES
('2b98b2e7-d0ec-4bca-876b-a31a73dd31c8','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0',180,'2026-12-19 08:25:15.601'),
('d3a38d3f-8fb1-4503-9c82-6e7283b4fc6f','27877e02-bbe4-49ab-b02e-dd279554f343',20,'2026-12-19 09:47:18.042'),
('d4c80c7c-87cc-4cb5-bd46-a2d3fed71df7','c2bf0fcd-0ea3-41fd-a1a7-ec1cda3e74a7',0,'2026-12-14 13:11:56.134');
/*!40000 ALTER TABLE `point_wallet` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` char(36) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('ADMIN_PETUGAS','NASABAH') NOT NULL DEFAULT 'NASABAH',
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `users` VALUES
('3b3a1709-6063-4f76-a1cb-be8c3e38dc33','asna@gmail.com','$2b$12$werOHAL/mzD.JvFsr0ibGe7o4pW/k80lRW3Dcv8sQ9SRVobKXCDJ6','NASABAH','2026-12-14 13:11:56.126'),
('3f176546-6513-4e96-bd6b-494175fbad86','daman@gmail.com','$2b$12$iDi0FegnRyQGDLhmwVI4V.hOPbkRyyovc1omBzcrvMR8qzvBiGYg2','NASABAH','2026-12-14 13:08:53.103'),
('79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','admin@banksampahku.local','$2b$12$rftEcNgidNaK3Pui2P6sp.zTbM9.HURjv6w7YIloyho9uH99JAQ16','ADMIN_PETUGAS','2026-12-14 21:37:15.912'),
('983cf835-f38d-48c4-91ce-580a427e235e','andi.updated@gmail.com','$2b$12$971bibILelgTdHv9bcrbte8/a1SEMSxZS1OxLYSRjoSrmV2HQ60cC','NASABAH','2026-12-14 04:18:46.331');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping routines for database 'db_nasabah'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-12-19 18:11:51
