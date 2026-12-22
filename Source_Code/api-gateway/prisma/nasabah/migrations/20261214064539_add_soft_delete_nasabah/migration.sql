-- AlterTable
ALTER TABLE `nasabah` ADD COLUMN `deleted_at` DATETIME(3) NULL;

-- CreateIndex
CREATE INDEX `nasabah_deleted_at_idx` ON `nasabah`(`deleted_at`);
