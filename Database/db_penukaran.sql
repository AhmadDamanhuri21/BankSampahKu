/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-12.0.2-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: db_penukaran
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
('a1768c06-80e7-4ba0-8fe3-4d5faf2cc468','d13b7938355e92e6ef83ffda02d79874c90e396b29c3d973727a779865f06107','2026-12-14 03:31:58.841','20261214033158_init_penukaran',NULL,NULL,'2026-12-14 03:31:58.795',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `hadiah`
--

DROP TABLE IF EXISTS `hadiah`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `hadiah` (
  `id` char(36) NOT NULL,
  `nama_hadiah` varchar(100) NOT NULL,
  `deskripsi` text DEFAULT NULL,
  `poin_dibutuhkan` int(11) NOT NULL,
  `stok` int(11) NOT NULL DEFAULT 0,
  `aktif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hadiah`
--

LOCK TABLES `hadiah` WRITE;
/*!40000 ALTER TABLE `hadiah` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `hadiah` VALUES
('79927ea2-1215-4e4f-a6d7-beb2d3156a1f','Buku Tulis','Hadiah pengujian BankSampahKu',100,6,1,'2026-12-15 01:02:21.168');
/*!40000 ALTER TABLE `hadiah` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `penukaran`
--

DROP TABLE IF EXISTS `penukaran`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `penukaran` (
  `id` char(36) NOT NULL,
  `nasabah_id` char(36) NOT NULL,
  `hadiah_id` char(36) NOT NULL,
  `jumlah` int(11) NOT NULL DEFAULT 1,
  `poin_per_item_snapshot` int(11) NOT NULL,
  `total_poin` int(11) NOT NULL,
  `status` enum('PENDING','APPROVED','REJECTED','COMPLETED') NOT NULL DEFAULT 'PENDING',
  `tanggal_penukaran` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `penukaran_hadiah_id_fkey` (`hadiah_id`),
  CONSTRAINT `penukaran_hadiah_id_fkey` FOREIGN KEY (`hadiah_id`) REFERENCES `hadiah` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `penukaran`
--

LOCK TABLES `penukaran` WRITE;
/*!40000 ALTER TABLE `penukaran` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `penukaran` VALUES
('0e2fb776-ca0f-47c5-a131-7bdc0e2732f7','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79927ea2-1215-4e4f-a6d7-beb2d3156a1f',1,100,100,'APPROVED','2026-12-15 01:10:23.761','2026-12-15 01:10:50.223'),
('166742e6-3a1b-4e12-8f04-7251c743f2c0','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79927ea2-1215-4e4f-a6d7-beb2d3156a1f',1,100,100,'APPROVED','2026-12-15 01:12:05.884','2026-12-15 06:54:39.783'),
('1f8d4caa-d293-4a15-9d32-168955355739','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79927ea2-1215-4e4f-a6d7-beb2d3156a1f',1,100,100,'COMPLETED','2026-12-19 08:23:25.952','2026-12-19 08:28:09.287'),
('2b87322c-ebc7-40d5-9381-5d2c25df8199','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79927ea2-1215-4e4f-a6d7-beb2d3156a1f',1,100,100,'REJECTED','2026-12-15 06:55:34.428','2026-12-19 09:48:48.632'),
('61b10cb7-8cb3-4532-ad3b-cc9054bf155d','27877e02-bbe4-49ab-b02e-dd279554f343','79927ea2-1215-4e4f-a6d7-beb2d3156a1f',1,100,100,'COMPLETED','2026-12-15 03:42:09.357','2026-12-19 09:48:21.119');
/*!40000 ALTER TABLE `penukaran` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping routines for database 'db_penukaran'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-12-19 18:12:47
