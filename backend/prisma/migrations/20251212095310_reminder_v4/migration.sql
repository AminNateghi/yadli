-- CreateEnum
CREATE TYPE "ReminderType" AS ENUM ('OneTime', 'Repeating');

-- CreateTable
CREATE TABLE "reminder" (
    "id" TEXT NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "disabled" BOOLEAN NOT NULL DEFAULT false,
    "type" "ReminderType" NOT NULL,
    "targetDate" TIMESTAMP(3),
    "targetKm" INTEGER,
    "lastServiceDate" TIMESTAMP(3),
    "lastServiceKm" INTEGER,
    "intervalDays" INTEGER,
    "intervalKm" INTEGER,
    "notifyBeforeDays" INTEGER DEFAULT 7,
    "notifyBeforeKm" INTEGER DEFAULT 500,
    "historyType" "HistoryType" NOT NULL,
    "serviceType" "ServiceType",
    "expenseType" "ExpenseType",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reminder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reminder" ADD CONSTRAINT "reminder_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
