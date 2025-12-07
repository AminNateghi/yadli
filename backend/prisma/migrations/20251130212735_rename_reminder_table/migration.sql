/*
  Warnings:

  - You are about to drop the `reminder_v2` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "reminder_v2" DROP CONSTRAINT "reminder_v2_vehicleId_fkey";

-- DropTable
DROP TABLE "reminder_v2";

-- CreateTable
CREATE TABLE "reminder" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "note" TEXT,
    "reminderType" "ReminderType" NOT NULL,
    "timeType" "ReminderTimeType",
    "fixedDate" TIMESTAMP(3),
    "relativeDays" INTEGER,
    "distanceKm" INTEGER,
    "frequency" "ReminderFrequency" NOT NULL,
    "disabled" BOOLEAN NOT NULL DEFAULT false,
    "lastTriggered" TIMESTAMP(3),
    "nextTriggerDate" TIMESTAMP(3),
    "nextTriggerDistance" INTEGER,
    "vehicleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reminder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reminder" ADD CONSTRAINT "reminder_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
