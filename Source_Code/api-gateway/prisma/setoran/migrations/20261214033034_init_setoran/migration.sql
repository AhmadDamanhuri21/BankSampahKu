-- CreateTable
CREATE TABLE `jenis_sampah` (
    `id` CHAR(36) NOT NULL,
    `nama_sampah` VARCHAR(100) NOT NULL,
    `poin_per_kg` INTEGER NOT NULL,
    `aktif` BOOLEAN NOT NULL DEFAULT true,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `setoran` (
    `id` CHAR(36) NOT NULL,
    `nasabah_id` CHAR(36) NOT NULL,
    `petugas_id` CHAR(36) NOT NULL,
    `tanggal_setoran` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `total_poin` INTEGER NOT NULL DEFAULT 0,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detail_setoran` (
    `id` CHAR(36) NOT NULL,
    `setoran_id` CHAR(36) NOT NULL,
    `jenis_sampah_id` CHAR(36) NOT NULL,
    `berat_kg` DECIMAL(10, 3) NOT NULL,
    `poin_per_kg_snapshot` INTEGER NOT NULL,
    `total_poin` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `detail_setoran` ADD CONSTRAINT `detail_setoran_setoran_id_fkey` FOREIGN KEY (`setoran_id`) REFERENCES `setoran`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detail_setoran` ADD CONSTRAINT `detail_setoran_jenis_sampah_id_fkey` FOREIGN KEY (`jenis_sampah_id`) REFERENCES `jenis_sampah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
