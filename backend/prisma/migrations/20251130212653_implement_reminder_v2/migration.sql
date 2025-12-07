/*
  Warnings:

  - You are about to drop the `reminder` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "ReminderType" AS ENUM ('Distance', 'Time', 'Both');

-- CreateEnum
CREATE TYPE "ReminderTimeType" AS ENUM ('FixedDate', 'RelativeDays');

-- CreateEnum
CREATE TYPE "ReminderFrequency" AS ENUM ('OneTime', 'Recurring');

-- DropForeignKey
ALTER TABLE "reminder" DROP CONSTRAINT "reminder_vehicleId_fkey";

-- DropTable
DROP TABLE "reminder";

-- DropEnum
DROP TYPE "TimeType";

-- CreateTable
CREATE TABLE "reminder_v2" (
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

    CONSTRAINT "reminder_v2_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reminder_v2" ADD CONSTRAINT "reminder_v2_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
