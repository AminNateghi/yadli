/*
  Warnings:

  - You are about to drop the column `historyExpenseId` on the `history` table. All the data in the column will be lost.
  - You are about to drop the column `historyFuelId` on the `history` table. All the data in the column will be lost.
  - You are about to drop the column `historyServiceId` on the `history` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[historyId]` on the table `history_expense` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[historyId]` on the table `history_fuel` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[historyId]` on the table `history_service` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyExpenseId_fkey";

-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyFuelId_fkey";

-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyServiceId_fkey";

-- AlterTable
ALTER TABLE "history" DROP COLUMN "historyExpenseId",
DROP COLUMN "historyFuelId",
DROP COLUMN "historyServiceId";

-- AlterTable
ALTER TABLE "history_expense" ADD COLUMN     "historyId" TEXT;

-- AlterTable
ALTER TABLE "history_fuel" ADD COLUMN     "historyId" TEXT;

-- AlterTable
ALTER TABLE "history_service" ADD COLUMN     "historyId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "history_expense_historyId_key" ON "history_expense"("historyId");

-- CreateIndex
CREATE UNIQUE INDEX "history_fuel_historyId_key" ON "history_fuel"("historyId");

-- CreateIndex
CREATE UNIQUE INDEX "history_service_historyId_key" ON "history_service"("historyId");

-- AddForeignKey
ALTER TABLE "history_fuel" ADD CONSTRAINT "history_fuel_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_service" ADD CONSTRAINT "history_service_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_expense" ADD CONSTRAINT "history_expense_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE CASCADE ON UPDATE CASCADE;
