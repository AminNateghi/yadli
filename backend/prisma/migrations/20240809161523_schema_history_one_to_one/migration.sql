/*
  Warnings:

  - You are about to drop the column `historyId` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `historyId` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `historyId` on the `history_service` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "history_expense" DROP CONSTRAINT "history_expense_historyId_fkey";

-- DropForeignKey
ALTER TABLE "history_fuel" DROP CONSTRAINT "history_fuel_historyId_fkey";

-- DropForeignKey
ALTER TABLE "history_service" DROP CONSTRAINT "history_service_historyId_fkey";

-- AlterTable
ALTER TABLE "history" ADD COLUMN     "historyExpenseId" TEXT,
ADD COLUMN     "historyFuelId" TEXT,
ADD COLUMN     "historyServiceId" TEXT;

-- AlterTable
ALTER TABLE "history_expense" DROP COLUMN "historyId";

-- AlterTable
ALTER TABLE "history_fuel" DROP COLUMN "historyId";

-- AlterTable
ALTER TABLE "history_service" DROP COLUMN "historyId";

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyFuelId_fkey" FOREIGN KEY ("historyFuelId") REFERENCES "history_fuel"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyServiceId_fkey" FOREIGN KEY ("historyServiceId") REFERENCES "history_service"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyExpenseId_fkey" FOREIGN KEY ("historyExpenseId") REFERENCES "history_expense"("id") ON DELETE SET NULL ON UPDATE CASCADE;
