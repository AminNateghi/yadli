/*
  Warnings:

  - You are about to drop the `history` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_vehicleId_fkey";

-- DropForeignKey
ALTER TABLE "history_expense" DROP CONSTRAINT "history_expense_historyId_fkey";

-- DropForeignKey
ALTER TABLE "history_fuel" DROP CONSTRAINT "history_fuel_historyId_fkey";

-- DropForeignKey
ALTER TABLE "history_service" DROP CONSTRAINT "history_service_historyId_fkey";

-- DropTable
DROP TABLE "history";

-- CreateTable
CREATE TABLE "history_vehicle" (
    "id" TEXT NOT NULL,
    "historyType" "HistoryType" NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "odometer" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "place" TEXT,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "vehicleId" TEXT,

    CONSTRAINT "history_vehicle_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "history_vehicle" ADD CONSTRAINT "history_vehicle_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_fuel" ADD CONSTRAINT "history_fuel_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history_vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_service" ADD CONSTRAINT "history_service_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history_vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_expense" ADD CONSTRAINT "history_expense_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history_vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
