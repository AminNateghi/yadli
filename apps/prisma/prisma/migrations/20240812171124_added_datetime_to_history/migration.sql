/*
  Warnings:

  - You are about to drop the column `dateTime` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `dateTime` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `dateTime` on the `history_service` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "history" ADD COLUMN     "dateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "history_expense" DROP COLUMN "dateTime";

-- AlterTable
ALTER TABLE "history_fuel" DROP COLUMN "dateTime";

-- AlterTable
ALTER TABLE "history_service" DROP COLUMN "dateTime";
