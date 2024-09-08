-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyExpenseId_fkey";

-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyFuelId_fkey";

-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_historyServiceId_fkey";

-- DropForeignKey
ALTER TABLE "history" DROP CONSTRAINT "history_vehicleId_fkey";

-- DropForeignKey
ALTER TABLE "vehicle" DROP CONSTRAINT "vehicle_userId_fkey";

-- AddForeignKey
ALTER TABLE "vehicle" ADD CONSTRAINT "vehicle_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyFuelId_fkey" FOREIGN KEY ("historyFuelId") REFERENCES "history_fuel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyServiceId_fkey" FOREIGN KEY ("historyServiceId") REFERENCES "history_service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_historyExpenseId_fkey" FOREIGN KEY ("historyExpenseId") REFERENCES "history_expense"("id") ON DELETE CASCADE ON UPDATE CASCADE;
