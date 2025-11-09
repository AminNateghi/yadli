/*
  Warnings:

  - You are about to drop the column `description` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `vehicle` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "history_expense" DROP COLUMN "description",
ADD COLUMN     "note" TEXT;

-- AlterTable
ALTER TABLE "history_fuel" DROP COLUMN "description",
ADD COLUMN     "note" TEXT;

-- AlterTable
ALTER TABLE "history_service" DROP COLUMN "description",
ADD COLUMN     "note" TEXT;

-- AlterTable
ALTER TABLE "vehicle" DROP COLUMN "description",
ADD COLUMN     "note" TEXT;
