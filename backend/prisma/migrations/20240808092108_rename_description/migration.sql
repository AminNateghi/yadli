/*
  Warnings:

  - You are about to drop the column `notes` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `fillTank` on the `history_fuel` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "history_expense" DROP COLUMN "notes",
ADD COLUMN     "description" TEXT,
ALTER COLUMN "place" DROP NOT NULL;

-- AlterTable
ALTER TABLE "history_fuel" DROP COLUMN "fillTank",
ADD COLUMN     "fullTank" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "place" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AlterTable
ALTER TABLE "history_service" ALTER COLUMN "place" DROP NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;
