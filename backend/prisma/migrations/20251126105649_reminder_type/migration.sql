/*
  Warnings:

  - Added the required column `type` to the `reminder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "reminder" ADD COLUMN     "expenseType" "ExpenseType",
ADD COLUMN     "serviceType" "ServiceType",
ADD COLUMN     "type" "HistoryType" NOT NULL;
