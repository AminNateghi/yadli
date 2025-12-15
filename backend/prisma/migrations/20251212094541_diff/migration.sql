/*
  Warnings:

  - You are about to drop the `reminder` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "reminder" DROP CONSTRAINT "reminder_vehicleId_fkey";

-- DropTable
DROP TABLE "reminder";

-- DropEnum
DROP TYPE "ReminderFrequency";

-- DropEnum
DROP TYPE "ReminderTimeType";

-- DropEnum
DROP TYPE "ReminderType";
