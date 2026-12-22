/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-12.0.2-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: db_setoran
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
('c8c176df-8804-4314-848d-70c445034434','fcee43768dd6dd1d1c12300a20f79f4729e3d91bc0e0f7e76acf825ffc16619e','2026-12-14 03:30:34.623','20261214033034_init_setoran',NULL,NULL,'2026-12-14 03:30:34.539',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `detail_setoran`
--

DROP TABLE IF EXISTS `detail_setoran`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `detail_setoran` (
  `id` char(36) NOT NULL,
  `setoran_id` char(36) NOT NULL,
  `jenis_sampah_id` char(36) NOT NULL,
  `berat_kg` decimal(10,3) NOT NULL,
  `poin_per_kg_snapshot` int(11) NOT NULL,
  `total_poin` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `detail_setoran_setoran_id_fkey` (`setoran_id`),
  KEY `detail_setoran_jenis_sampah_id_fkey` (`jenis_sampah_id`),
  CONSTRAINT `detail_setoran_jenis_sampah_id_fkey` FOREIGN KEY (`jenis_sampah_id`) REFERENCES `jenis_sampah` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `detail_setoran_setoran_id_fkey` FOREIGN KEY (`setoran_id`) REFERENCES `setoran` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detail_setoran`
--

LOCK TABLES `detail_setoran` WRITE;
/*!40000 ALTER TABLE `detail_setoran` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `detail_setoran` VALUES
('4967ad48-69a4-4055-8906-38bbea8da8a4','1e167e31-247d-4a6f-a67a-51466e44a95e','aecc501f-a606-4494-b8a8-5a7ba2c677da',2.000,120,240),
('69f10c00-76e1-459f-9a31-ccfb011183af','4514a582-1d0c-4b7a-8f7e-577ad1a70615','aecc501f-a606-4494-b8a8-5a7ba2c677da',1.000,120,120),
('893c7a2b-07a7-4c51-be5e-289d250e0fe8','2a8d4021-c5b6-4423-a503-ea10f672607d','aecc501f-a606-4494-b8a8-5a7ba2c677da',1.000,120,120),
('bd62f23a-6843-4391-b109-0fac174b3158','d6986133-b89a-403f-a848-42b78b579954','aecc501f-a606-4494-b8a8-5a7ba2c677da',1.000,120,120),
('fbfe295e-b5eb-4c5e-bc2c-978b56515288','efd49106-da8c-4214-a665-c75ba01ac56e','aecc501f-a606-4494-b8a8-5a7ba2c677da',2.000,120,240);
/*!40000 ALTER TABLE `detail_setoran` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `jenis_sampah`
--

DROP TABLE IF EXISTS `jenis_sampah`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `jenis_sampah` (
  `id` char(36) NOT NULL,
  `nama_sampah` varchar(100) NOT NULL,
  `poin_per_kg` int(11) NOT NULL,
  `aktif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jenis_sampah`
--

LOCK TABLES `jenis_sampah` WRITE;
/*!40000 ALTER TABLE `jenis_sampah` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `jenis_sampah` VALUES
('aecc501f-a606-4494-b8a8-5a7ba2c677da','Plastik',120,1,'2026-12-14 14:18:35.420'),
('c313f38d-e597-431f-bc60-e7a3ca4bacea','Kardus',110,0,'2026-12-19 07:49:52.425'),
('c4a4c47e-ee36-4657-b10a-b3fe82863d28','Logam',160,0,'2026-12-19 09:24:14.745');
/*!40000 ALTER TABLE `jenis_sampah` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Table structure for table `setoran`
--

DROP TABLE IF EXISTS `setoran`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `setoran` (
  `id` char(36) NOT NULL,
  `nasabah_id` char(36) NOT NULL,
  `petugas_id` char(36) NOT NULL,
  `tanggal_setoran` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `total_poin` int(11) NOT NULL DEFAULT 0,
  `status` enum('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `setoran`
--

LOCK TABLES `setoran` WRITE;
/*!40000 ALTER TABLE `setoran` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `setoran` VALUES
('1e167e31-247d-4a6f-a67a-51466e44a95e','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','2026-12-19 08:16:47.964',240,'APPROVED','2026-12-19 08:16:47.964'),
('2a8d4021-c5b6-4423-a503-ea10f672607d','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','2026-12-15 06:48:46.925',120,'APPROVED','2026-12-15 06:48:46.925'),
('4514a582-1d0c-4b7a-8f7e-577ad1a70615','27877e02-bbe4-49ab-b02e-dd279554f343','79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','2026-12-15 03:26:46.739',120,'APPROVED','2026-12-15 03:26:46.739'),
('d6986133-b89a-403f-a848-42b78b579954','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','2026-12-15 01:09:05.206',120,'APPROVED','2026-12-15 01:09:05.206'),
('efd49106-da8c-4214-a665-c75ba01ac56e','f94a5c52-8dcd-4234-a4e8-d41a9756e3d0','79c97a0f-f7c3-11f1-92ff-482ae3f2acb3','2026-12-14 15:40:28.721',240,'PENDING','2026-12-14 15:40:28.721');
/*!40000 ALTER TABLE `setoran` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping routines for database 'db_setoran'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-12-19 18:12:33
