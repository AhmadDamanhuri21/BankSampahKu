-- CreateTable
CREATE TABLE `hadiah` (
    `id` CHAR(36) NOT NULL,
    `nama_hadiah` VARCHAR(100) NOT NULL,
    `deskripsi` TEXT NULL,
    `poin_dibutuhkan` INTEGER NOT NULL,
    `stok` INTEGER NOT NULL DEFAULT 0,
    `aktif` BOOLEAN NOT NULL DEFAULT true,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `penukaran` (
    `id` CHAR(36) NOT NULL,
    `nasabah_id` CHAR(36) NOT NULL,
    `hadiah_id` CHAR(36) NOT NULL,
    `jumlah` INTEGER NOT NULL DEFAULT 1,
    `poin_per_item_snapshot` INTEGER NOT NULL,
    `total_poin` INTEGER NOT NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED', 'COMPLETED') NOT NULL DEFAULT 'PENDING',
    `tanggal_penukaran` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `penukaran` ADD CONSTRAINT `penukaran_hadiah_id_fkey` FOREIGN KEY (`hadiah_id`) REFERENCES `hadiah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
