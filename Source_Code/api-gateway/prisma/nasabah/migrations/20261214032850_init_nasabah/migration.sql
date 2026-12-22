-- CreateTable
CREATE TABLE `users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `role` ENUM('ADMIN_PETUGAS', 'NASABAH') NOT NULL DEFAULT 'NASABAH',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `nasabah` (
    `id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `nama` VARCHAR(150) NOT NULL,
    `alamat` TEXT NOT NULL,
    `no_hp` VARCHAR(20) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `nasabah_user_id_key`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `point_wallet` (
    `id` CHAR(36) NOT NULL,
    `nasabah_id` CHAR(36) NOT NULL,
    `saldo_poin` INTEGER NOT NULL DEFAULT 0,
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `point_wallet_nasabah_id_key`(`nasabah_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `point_transactions` (
    `id` CHAR(36) NOT NULL,
    `nasabah_id` CHAR(36) NOT NULL,
    `jenis_transaksi` ENUM('MASUK', 'KELUAR') NOT NULL,
    `jumlah_poin` INTEGER NOT NULL,
    `reference_type` ENUM('SETORAN', 'PENUKARAN') NOT NULL,
    `reference_id` CHAR(36) NOT NULL,
    `keterangan` TEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `point_transactions_reference_type_reference_id_key`(`reference_type`, `reference_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `nasabah` ADD CONSTRAINT `nasabah_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `point_wallet` ADD CONSTRAINT `point_wallet_nasabah_id_fkey` FOREIGN KEY (`nasabah_id`) REFERENCES `nasabah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `point_transactions` ADD CONSTRAINT `point_transactions_nasabah_id_fkey` FOREIGN KEY (`nasabah_id`) REFERENCES `nasabah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
